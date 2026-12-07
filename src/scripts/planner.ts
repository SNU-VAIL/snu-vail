/**
 * Hero animation: a small sampling-based motion planner, running for real.
 *
 * A three-lane road curves through the frame. Other vehicles drive at their own
 * speeds. Every REPLAN seconds the ego vehicle samples candidate trajectories in
 * Frenet coordinates (target lane, target speed, manoeuvre time), rejects the
 * ones that collide with the constant-velocity predictions of other vehicles,
 * scores the rest and follows the cheapest one until the next replan.
 *
 * Nothing here is pre-recorded; the picture is what the planner decides.
 */

type Agent = { s: number; d: number; v: number; len: number; wid: number }
type Candidate = {
  d0: number
  dd0: number
  dT: number
  tau: number
  v0: number
  vT: number
  ok: boolean
  cost: number
  pts: [number, number][] // (s, d) samples
}

const LANE_W = 3.6
const LANES = [-LANE_W, 0, LANE_W] // d of each lane centre, right to left
const HORIZON = 4.0 // s
const REPLAN = 0.6 // s
const N_SAMPLES = 28
const DT = 0.1

// Road centreline: two slow sines so the road never looks like a loop.
const center = (s: number) => 5.5 * Math.sin(s / 38) + 2.5 * Math.sin(s / 17 + 1.3)
const heading = (s: number) => Math.atan2(center(s + 0.5) - center(s - 0.5), 1)

/** Quintic from (d0, dd0, 0) to (dT, 0, 0) over tau; constant afterwards. */
function lateral(c: Pick<Candidate, 'd0' | 'dd0' | 'dT' | 'tau'>, t: number): number {
  if (t >= c.tau) return c.dT
  const T = c.tau
  const a0 = c.d0
  const a1 = c.dd0
  const h = c.dT - c.d0
  const a3 = (10 * h - 6 * a1 * T) / T ** 3
  const a4 = (-15 * h + 8 * a1 * T) / T ** 4
  const a5 = (6 * h - 3 * a1 * T) / T ** 5
  return a0 + a1 * t + a3 * t ** 3 + a4 * t ** 4 + a5 * t ** 5
}
function lateralRate(c: Candidate, t: number): number {
  const e = 1e-3
  return (lateral(c, t + e) - lateral(c, t - e)) / (2 * e)
}
/** Speed ramps linearly to vT over 2 s. */
const speed = (c: Pick<Candidate, 'v0' | 'vT'>, t: number) =>
  c.v0 + (c.vT - c.v0) * Math.min(1, t / 2)
const travelled = (c: Pick<Candidate, 'v0' | 'vT'>, t: number) => {
  const r = Math.min(t, 2)
  return c.v0 * r + ((c.vT - c.v0) * r * r) / 4 + (t > 2 ? c.vT * (t - 2) : 0)
}

function rand(a: number, b: number) {
  return a + Math.random() * (b - a)
}

export function startPlanner(canvas: HTMLCanvasElement, opts: { onStats?: (n: number, ok: number) => void } = {}) {
  const ctx = canvas.getContext('2d')!
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const css = getComputedStyle(document.documentElement)
  const col = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback
  const C = {
    bg: col('--color-figure', '#f3f4f6'),
    road: col('--color-road', '#e2e5ea'),
    edge: col('--color-road-edge', '#aab1bd'),
    dash: '#ffffff',
    agentFill: '#ffffff',
    agentStroke: col('--color-agent', '#7d8594'),
    marking: col('--color-accent', '#2741d4'),
    rollout: col('--color-rollout', '#97a0b2'),
    reject: col('--color-reject', '#de8277'),
  }

  let W = 0
  let H = 0
  let ppm = 10
  let dpr = 1

  const ego = { s: 0, d: 0, v: 12 }
  let plan: Candidate | null = null
  let planT = 0
  let candidates: Candidate[] = []
  let sinceReplan = REPLAN
  let agents: Agent[] = []

  /** True if a vehicle at (s, d) would sit within `gap` metres of another one in the same lane. */
  function crowded(s: number, d: number, self: Agent | null, gap = 16) {
    return agents.some((b) => b !== self && Math.abs(b.d - d) < 1 && Math.abs(b.s - s) < gap)
  }

  function spawnAgents() {
    // A slow truck just ahead of the ego, so the first plan has a reason to change lanes.
    agents = [{ s: ego.s + 26, d: 0, v: 6.5, len: 8.5, wid: 2.4 }]
    for (let i = 1, tries = 0; i < 9 && tries < 200; tries++) {
      const truck = i % 4 === 0
      const a: Agent = {
        s: ego.s + rand(-20, 160),
        d: LANES[i % 3],
        v: truck ? rand(6, 8) : rand(9, 13),
        len: truck ? 8.5 : 4.6,
        wid: truck ? 2.4 : 1.9,
      }
      if (crowded(a.s, a.d, null) || (Math.abs(a.d - ego.d) < 1 && Math.abs(a.s - ego.s) < 12)) continue
      agents.push(a)
      i++
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect()
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    W = r.width
    H = r.height
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    ppm = W < 700 ? 8 : Math.max(8, Math.min(12, W / 100))
  }

  // ------------------------------------------------------------ planning
  function sample(): Candidate[] {
    const d0 = ego.d
    const dd0 = plan ? lateralRate(plan, planT) : 0
    const out: Candidate[] = []
    for (let i = 0; i < N_SAMPLES; i++) {
      const lane = LANES[i % 3]
      const c: Candidate = {
        d0,
        dd0,
        dT: lane + rand(-0.35, 0.35),
        tau: rand(2.2, 4.0),
        v0: ego.v,
        vT: Math.max(4, Math.min(17, ego.v + rand(-5, 4))),
        ok: true,
        cost: 0,
        pts: [],
      }
      for (let t = 0; t <= HORIZON + 1e-6; t += DT) {
        c.pts.push([ego.s + travelled(c, t), lateral(c, t)])
      }
      out.push(c)
    }
    return out
  }

  function evaluate(cs: Candidate[]) {
    for (const c of cs) {
      let prox = 0
      for (let k = 0; k < c.pts.length && c.ok; k++) {
        const t = k * DT
        const [s, d] = c.pts[k]
        if (Math.abs(d) > LANE_W * 1.5) c.ok = false
        for (const a of agents) {
          const as = a.s + a.v * t
          const ds = Math.abs(as - s)
          const dd = Math.abs(a.d - d)
          if (ds < (a.len + 4.6) / 2 + 1.2 && dd < (a.wid + 1.9) / 2 + 0.35) {
            c.ok = false
            break
          }
          if (ds < 14 && dd < 2.6) prox += (14 - ds) * (2.6 - dd)
        }
      }
      const laneChange = Math.abs(c.dT - c.d0)
      const offCentre = Math.min(...LANES.map((l) => Math.abs(c.dT - l)))
      c.cost =
        1.0 * (15 - c.vT) ** 2 + // keep a brisk speed
        1.8 * laneChange / c.tau + // smooth lateral motion
        6.0 * offCentre ** 2 + // end near a lane centre
        0.08 * prox + // keep a margin
        0.4 * Math.abs(c.dT - LANES[0]) // mild keep-right preference
    }
  }

  function replan() {
    candidates = sample()
    evaluate(candidates)
    const feasible = candidates.filter((c) => c.ok)
    if (feasible.length) {
      plan = feasible.reduce((a, b) => (a.cost <= b.cost ? a : b))
    } else {
      // Brake in lane.
      plan = { d0: ego.d, dd0: 0, dT: ego.d, tau: 2, v0: ego.v, vT: Math.max(0, ego.v - 6), ok: true, cost: 0, pts: [] }
    }
    planT = 0
    opts.onStats?.(candidates.length, feasible.length)
  }

  // ------------------------------------------------------------ simulation
  function step(dt: number) {
    sinceReplan += dt
    if (sinceReplan >= REPLAN || !plan) {
      sinceReplan = 0
      replan()
    }
    planT += dt
    const sPrev = ego.s
    const base = ego.s - travelled(plan!, planT - dt)
    ego.s = base + travelled(plan!, planT)
    if (!(ego.s > sPrev)) ego.s = sPrev + ego.v * dt
    ego.d = lateral(plan!, planT)
    ego.v = speed(plan!, planT)

    for (const a of agents) {
      // Simple car following: never close in on the vehicle ahead in the same lane.
      const ahead = agents
        .filter((b) => b !== a && Math.abs(b.d - a.d) < 1 && b.s > a.s)
        .reduce<Agent | null>((m, b) => (!m || b.s < m.s ? b : m), null)
      if (ahead && ahead.s - a.s < (ahead.len + a.len) / 2 + 8) a.v = Math.min(a.v, ahead.v)
      a.s += a.v * dt
      const behind = a.s < ego.s - 45
      const tooFar = a.s > ego.s + 220
      if (behind || tooFar) {
        a.s = behind ? ego.s + rand(130, 200) : ego.s - rand(30, 40)
        a.d = LANES[Math.floor(rand(0, 3))]
        a.v = a.len > 6 ? rand(6, 8) : rand(9, 13)
        // Don't respawn on top of another vehicle.
        for (let k = 0; k < 20 && crowded(a.s, a.d, a); k++) a.s += behind ? 18 : -18
      }
    }
  }

  // ------------------------------------------------------------ drawing
  const originX = () => W * (W < 700 ? 0.14 : 0.2)
  const roadY = () => H * 0.5

  /** Frenet (s, d) -> screen px. Positive d is to the left of travel (up). */
  function toScreen(s: number, d: number): [number, number] {
    const th = heading(s)
    const x = s - d * Math.sin(th)
    const y = center(s) + d * Math.cos(th)
    return [originX() + (x - ego.s) * ppm, roadY() - (y - center(ego.s)) * ppm]
  }

  function path(points: [number, number][]) {
    ctx.beginPath()
    points.forEach(([s, d], i) => {
      const [x, y] = toScreen(s, d)
      if (i) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    })
  }

  function strip(d: number, s0: number, s1: number) {
    const pts: [number, number][] = []
    for (let s = s0; s <= s1; s += 2) pts.push([s, d])
    return pts
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.fillStyle = C.bg
    ctx.fillRect(0, 0, W, H)

    const s0 = ego.s - originX() / ppm - 10
    const s1 = ego.s + (W - originX()) / ppm + 10

    // Road surface
    const edge = LANE_W * 1.5
    ctx.beginPath()
    const top = strip(edge, s0, s1)
    const bottom = strip(-edge, s0, s1).reverse()
    ;[...top, ...bottom].forEach(([s, d], i) => {
      const [x, y] = toScreen(s, d)
      if (i) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    })
    ctx.closePath()
    ctx.fillStyle = C.road
    ctx.fill()

    // Edges and lane dividers
    ctx.lineWidth = 1.25
    ctx.strokeStyle = C.edge
    for (const d of [edge, -edge]) {
      path(strip(d, s0, s1))
      ctx.stroke()
    }
    ctx.setLineDash([3 * ppm, 6 * ppm])
    ctx.lineDashOffset = (ego.s * ppm) % (9 * ppm)
    ctx.lineWidth = 1.5
    ctx.strokeStyle = C.dash
    for (const d of [LANE_W / 2, -LANE_W / 2]) {
      path(strip(d, s0, s1))
      ctx.stroke()
    }
    ctx.setLineDash([])

    // Other vehicles' predicted paths
    ctx.lineWidth = 1
    ctx.strokeStyle = hexA(C.agentStroke, 0.35)
    for (const a of agents) {
      path([
        [a.s, a.d],
        [a.s + a.v * 2, a.d],
      ])
      ctx.stroke()
    }

    // Candidate rollouts
    for (const c of candidates) {
      if (c === plan) continue
      path(c.pts)
      ctx.lineWidth = 1.2
      ctx.strokeStyle = c.ok ? hexA(C.rollout, 0.55) : hexA(C.reject, 0.4)
      ctx.stroke()
    }
    // Chosen plan, remaining part
    if (plan && plan.pts.length) {
      const from = Math.min(plan.pts.length - 2, Math.floor(planT / DT))
      path([[ego.s, ego.d], ...plan.pts.slice(from + 1)])
      ctx.lineWidth = 2.5
      ctx.strokeStyle = C.marking
      ctx.stroke()
      ctx.fillStyle = C.marking
      for (let k = 10; k < plan.pts.length; k += 10) {
        if (k <= from) continue
        const [x, y] = toScreen(...plan.pts[k])
        ctx.beginPath()
        ctx.arc(x, y, 2.5, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Vehicles
    for (const a of agents) box(a.s, a.d, a.len, a.wid, C.agentFill, C.agentStroke)
    box(ego.s, ego.d, 4.6, 1.9, C.marking, C.marking)
  }

  function box(s: number, d: number, len: number, wid: number, fill: string, stroke: string) {
    const [x, y] = toScreen(s, d)
    const th = heading(s)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(-th)
    ctx.fillStyle = fill
    ctx.strokeStyle = stroke
    ctx.lineWidth = 1.25
    ctx.beginPath()
    ctx.roundRect((-len / 2) * ppm, (-wid / 2) * ppm, len * ppm, wid * ppm, 0.35 * ppm)
    ctx.fill()
    ctx.stroke()
    ctx.restore()
  }

  function hexA(hex: string, a: number) {
    const n = parseInt(hex.slice(1), 16)
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
  }

  // ------------------------------------------------------------ loop
  let running = !reduce
  let visible = true
  let last = 0
  let raf = 0

  function frame(ts: number) {
    const dt = Math.min(0.05, last ? (ts - last) / 1000 : 0)
    last = ts
    step(dt)
    draw()
    raf = running && visible ? requestAnimationFrame(frame) : 0
  }

  function play() {
    running = true
    if (!raf && visible) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  function pause() {
    running = false
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }

  resize()
  spawnAgents()
  // Warm up so the first frame already shows a plan in progress.
  for (let i = 0; i < 25; i++) step(DT)
  draw()

  new ResizeObserver(() => {
    resize()
    draw()
  }).observe(canvas)
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible && running) play()
  }).observe(canvas)
  document.addEventListener('visibilitychange', () => {
    visible = !document.hidden
    if (visible && running) play()
  })

  if (running) play()
  return { play, pause, isRunning: () => running }
}

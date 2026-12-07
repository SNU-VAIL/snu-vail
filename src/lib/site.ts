import { getCollection, getEntry, type CollectionEntry } from 'astro:content'

export async function getSite() {
  const entry = await getEntry('settings', 'site')
  if (!entry) throw new Error('Missing src/content/settings/site.yaml')
  return entry.data
}

/** Prefix an internal path with the deploy base ("/" or "/repo/"). */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  if (/^(https?:|mailto:|#)/.test(path)) return path
  const clean = path.startsWith('/') ? path : `/${path}`
  return `${base}${clean}`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** "2026-11" -> "Nov 2026"; "2026-11-21" -> "Nov 21, 2026". */
export function formatDate(text: string): string {
  const [y, m, d] = text.split('-').map(Number)
  const mon = MONTHS[(m ?? 1) - 1]
  return d ? `${mon} ${d}, ${y}` : `${mon} ${y}`
}

/** Event range: "Dec 6–12, 2026", "Jul 31 – Aug 6, 2027". */
export function formatRange(start?: string, end?: string): string {
  if (!start) return 'Dates TBA'
  const [y1, m1, d1] = start.split('-').map(Number)
  if (!end) return formatDate(start)
  const [y2, m2, d2] = end.split('-').map(Number)
  const a = MONTHS[m1 - 1]
  const b = MONTHS[m2 - 1]
  if (y1 !== y2) return `${a} ${d1}, ${y1} – ${b} ${d2}, ${y2}`
  if (m1 !== m2) return `${a} ${d1} – ${b} ${d2}, ${y1}`
  return `${a} ${d1}–${d2}, ${y1}`
}

// ---------------------------------------------------------------- people

export type Person = CollectionEntry<'people'>

export const ROLE_GROUPS: { role: Person['data']['role']; label: string }[] = [
  { role: 'pi', label: 'Principal investigator' },
  { role: 'postdoc', label: 'Postdoctoral researchers' },
  { role: 'phd', label: 'Ph.D. students' },
  { role: 'integrated', label: 'Integrated M.S./Ph.D. students' },
  { role: 'ms', label: 'M.S. students' },
  { role: 'staff', label: 'Staff' },
  { role: 'intern', label: 'Interns' },
  { role: 'alumni', label: 'Alumni' },
]

export async function getPeople() {
  const all = await getCollection('people')
  return all.sort(
    (a, b) => a.data.order - b.data.order || a.data.name.en.localeCompare(b.data.name.en),
  )
}

/** Names of current members, used to emphasise them in author lists. */
export async function getMemberNames(): Promise<Set<string>> {
  const all = await getCollection('people')
  return new Set(all.map((p) => p.data.name.en))
}

// ---------------------------------------------------------------- news

export async function getNews() {
  const all = await getCollection('news')
  // Newest month first; within a month by `order`, then file name.
  return all.sort(
    (a, b) =>
      b.data.date.slice(0, 7).localeCompare(a.data.date.slice(0, 7)) ||
      a.data.order - b.data.order ||
      a.id.localeCompare(b.id),
  )
}

// ---------------------------------------------------------------- publications

export async function getPublications() {
  const all = await getCollection('publications')
  return all.sort((a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title))
}

// ---------------------------------------------------------------- conferences

export type Conference = CollectionEntry<'conferences'>

/** "Spring/Summer 2027" or "Fall/Winter 2026", from the event start date. */
export function seasonOf(c: Conference['data']): string {
  if (c.season) return c.season
  if (!c.event_start) return `${c.year}`
  const [y, m] = c.event_start.split('-').map(Number)
  if (m >= 3 && m <= 8) return `Spring/Summer ${y}`
  return m >= 9 ? `Fall/Winter ${y}` : `Fall/Winter ${y - 1}`
}

/** A sortable key for a season label. */
export function seasonKey(label: string): number {
  const year = Number(label.match(/\d{4}/)?.[0] ?? 0)
  return year * 10 + (label.startsWith('Fall') ? 5 : 0)
}

/** Whether an event is over, as of `today` (YYYY-MM-DD). */
export function isPast(c: Conference['data'], today: string): boolean {
  const last = c.event_end ?? c.event_start
  return last ? last < today : false
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

// ---------------------------------------------------------------- text

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** Minimal inline Markdown for settings text: **bold** and [label](url). */
export function inlineMd(text: string): string {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a class="text-link" href="$2">$1</a>')
}

/** "2026-11" -> "2026.11", as on the original site. */
export function dotDate(text: string): string {
  return text.slice(0, 7).replace('-', '.')
}

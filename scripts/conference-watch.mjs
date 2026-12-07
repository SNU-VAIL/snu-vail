#!/usr/bin/env node
/**
 * Reports what needs attention in src/content/conferences/:
 *   - a conference whose latest edition is over (add next year's entry)
 *   - an entry with dates, location or deadline still TBA
 *
 *   node scripts/conference-watch.mjs            # plain text
 *   node scripts/conference-watch.mjs --markdown # issue body (used by CI)
 */
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'

const dir = 'src/content/conferences'
const today = new Date().toISOString().slice(0, 10)
const md = process.argv.includes('--markdown')
const asText = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)

const items = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith('.yaml'))
  .map((f) => {
    const d = YAML.parse(fs.readFileSync(path.join(dir, f), 'utf8'))
    for (const k of ['event_start', 'event_end', 'paper_deadline']) if (d[k]) d[k] = asText(d[k])
    return { file: f, ...d }
  })

const latest = new Map()
for (const c of items) if (!latest.has(c.name) || latest.get(c.name).year < c.year) latest.set(c.name, c)

const over = [...latest.values()].filter((c) => (c.event_end ?? c.event_start ?? '9999') < today)
const tba = items.filter(
  (c) => (c.event_end ?? c.event_start ?? '9999') >= today && (!c.event_start || !c.paper_deadline || !c.location),
)
const stale = items.filter((c) => (c.event_end ?? c.event_start ?? '9999') < today)

const lines = []
if (!over.length && !tba.length) {
  lines.push('Nothing to update.')
} else {
  if (md) lines.push(`Generated ${today} by \`scripts/conference-watch.mjs\`. Edit files in \`${dir}/\`.`, '')
  if (over.length) {
    lines.push(md ? '### Add the next edition' : 'Add the next edition:')
    for (const c of over) lines.push(`- ${md ? '[ ] ' : ''}${c.name} ${c.year + 1} (last edition ended ${c.event_end ?? c.event_start}). Official site: ${c.url}`)
    lines.push('')
  }
  if (tba.length) {
    lines.push(md ? '### Fill in TBA fields' : 'Fill in TBA fields:')
    for (const c of tba) {
      const missing = [!c.event_start && 'dates', !c.location && 'location', !c.paper_deadline && 'paper deadline'].filter(Boolean)
      lines.push(`- ${md ? '[ ] ' : ''}${c.name} ${c.year}: ${missing.join(', ')} (\`${c.file}\`). ${c.url}`)
    }
    lines.push('')
  }
}
if (stale.length) {
  lines.push(md ? `Past entries that can be deleted: ${stale.map((c) => `\`${c.file}\``).join(', ')}` : `Past entries: ${stale.map((c) => c.file).join(', ')}`)
}
console.log(lines.join('\n'))

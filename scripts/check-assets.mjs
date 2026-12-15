#!/usr/bin/env node
/**
 * Asset and naming rules the content schemas can't express.
 * Fails (exit 1) on errors; prints warnings without failing.
 *
 *  - images in src/assets and public/ are under 3 MB (error) / 1 MB (warning);
 *    GIFs under 8 MB / 4 MB
 *  - only web image formats
 *  - every image in src/assets/{people,research} is used by some content file
 *  - news files are named YYYY-MM-<slug>.md and match their date
 */
import fs from 'node:fs'
import path from 'node:path'

const errors = []
const warnings = []
const walk = (d) =>
  fs.existsSync(d)
    ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]))
    : []

const IMG = /\.(jpe?g|png|webp|avif|svg|gif)$/i
for (const f of [...walk('src/assets'), ...walk('public')]) {
  if (!IMG.test(f) && !/\.(txt|ico|xml|json|webmanifest|pdf)$/i.test(f)) {
    warnings.push(`${f}: unexpected file type`)
    continue
  }
  const kb = fs.statSync(f).size / 1024
  // GIFs are served as animated WebP (about half the size), so they get more room.
  const [max, warn] = /\.gif$/i.test(f) ? [8192, 4096] : [3072, 1024]
  if (kb > max) errors.push(`${f}: ${kb.toFixed(0)} KB is over ${max / 1024} MB. Resize it (2000 px on the long side is plenty; GIFs 960 px wide).`)
  else if (kb > warn) warnings.push(`${f}: ${kb.toFixed(0)} KB; consider resizing`)
}

const content = walk('src/content').map((f) => fs.readFileSync(f, 'utf8')).join('\n')
for (const f of [...walk('src/assets/people'), ...walk('src/assets/research')]) {
  if (!content.includes(path.basename(f))) warnings.push(`${f}: not used by any file in src/content/`)
}

for (const f of walk('src/content/news')) {
  const base = path.basename(f)
  const m = base.match(/^(\d{4}-\d{2})-[a-z0-9-]+\.md$/)
  if (!m) {
    errors.push(`${f}: name news files YYYY-MM-short-slug.md (lowercase, hyphens)`)
    continue
  }
  const date = fs.readFileSync(f, 'utf8').match(/^date:\s*['"]?(\d{4}-\d{2})/m)?.[1]
  if (date && date !== m[1]) errors.push(`${f}: file name month ${m[1]} does not match date ${date}`)
}

for (const w of warnings) console.warn(`warning  ${w}`)
for (const e of errors) console.error(`error    ${e}`)
if (errors.length) process.exit(1)
console.log(`assets ok (${warnings.length} warning${warnings.length === 1 ? '' : 's'})`)

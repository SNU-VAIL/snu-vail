#!/usr/bin/env node
/**
 * Turns a GitHub issue-form body into a content file.
 *
 * Input (env): ISSUE_BODY, ISSUE_LABELS (comma-separated), ISSUE_NUMBER.
 * Output: one new or updated file under src/content/ (and a photo under
 * src/assets/people/ for members). The workflow then runs `npm run check`,
 * so anything the schema rejects fails before a pull request is opened.
 *
 * Local test:
 *   ISSUE_LABELS=content:news ISSUE_BODY="$(cat body.md)" node scripts/issue-to-content.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import YAML from 'yaml'

const body = process.env.ISSUE_BODY ?? ''
const labels = (process.env.ISSUE_LABELS ?? '').split(',')
const NONE = '_No response_'

/** "### Label\n\nvalue" sections -> { label: value } */
function parseForm(text) {
  const out = {}
  const parts = text.split(/^###\s+/m).slice(1)
  for (const part of parts) {
    const [head, ...rest] = part.split('\n')
    const value = rest.join('\n').trim()
    out[head.trim()] = value === NONE ? '' : value
  }
  return out
}

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60)

function parseLinks(text, allowed) {
  const links = {}
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*([a-z]+)\s*:\s*(https?:\/\/\S+)\s*$/i)
    if (m && allowed.includes(m[1].toLowerCase())) links[m[1].toLowerCase()] = m[2]
  }
  return links
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
  console.log(`wrote ${file}`)
}

const f = parseForm(body)

if (labels.includes('content:news')) {
  const date = f['Month']
  const text = f['Text']
  if (!date || !text) throw new Error('News needs Month and Text')
  const highlight = /\[x\]/i.test(f['Highlight'] ?? '')
  const slug = slugify(text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')).split('-').slice(0, 6).join('-')
  const fm = YAML.stringify({ date, kind: f['Kind'], ...(highlight ? { highlight: true } : {}) })
  write(`src/content/news/${date.slice(0, 7)}-${slug}.md`, `---\n${fm}---\n\n${text}\n`)
} else if (labels.includes('content:publication')) {
  const authors = f['Authors'].split('\n').map((s) => s.trim()).filter(Boolean)
  const year = Number(f['Year'])
  const first = authors[0].replace(/\*$/, '').split(' ').at(-1).toLowerCase()
  const word = slugify(f['Title']).split('-').find((w) => w.length > 3) ?? 'paper'
  const key = `${first}${year}${word}`
  const data = {
    title: f['Title'],
    authors,
    venue: f['Venue'],
    ...(f['Short venue'] ? { venue_short: f['Short venue'] } : {}),
    year,
    type: f['Type'],
    status: f['Status'],
    areas: (f['Research areas'] ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    links: parseLinks(f['Links'] ?? '', ['paper', 'arxiv', 'code', 'project', 'video', 'doi']),
  }
  write(`src/content/publications/${key}.yaml`, YAML.stringify(data))
} else if (labels.includes('content:member')) {
  const en = f['Name (English)']
  const slug = slugify(en)
  const data = {
    name: { en, ...(f['Name (Korean)'] ? { ko: f['Name (Korean)'] } : {}) },
    role: f['Role'],
    ...(f['Cohort'] ? { cohort: f['Cohort'] } : {}),
    email: f['Email'],
    interests: (f['Research interests'] ?? '').split(',').map((s) => s.trim()).filter(Boolean),
    links: parseLinks(f['Links'] ?? '', ['website', 'scholar', 'github', 'linkedin', 'cv']),
  }
  const photoUrl = (f['Photo'] ?? '').match(/https:\/\/github\.com\/user-attachments\/assets\/[\w-]+|https:\/\/[^\s)"]+\.(?:jpe?g|png|webp)/i)?.[0]
  if (photoUrl) {
    const res = await fetch(photoUrl)
    if (!res.ok) throw new Error(`Could not download the photo (${res.status})`)
    const type = res.headers.get('content-type') ?? ''
    const ext = type.includes('png') ? 'png' : type.includes('webp') ? 'webp' : 'jpg'
    const buf = Buffer.from(await res.arrayBuffer())
    if (buf.length > 5 * 1024 * 1024) throw new Error('Photo is over 5 MB; please upload a smaller one')
    write(`src/assets/people/${slug}.${ext}`, buf)
    data.photo = `../../assets/people/${slug}.${ext}`
  }
  write(`src/content/people/${slug}.md`, `---\n${YAML.stringify(data)}---\n`)
} else {
  throw new Error(`No content label among: ${labels.join(', ')}`)
}

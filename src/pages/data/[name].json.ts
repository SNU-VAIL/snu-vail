/**
 * Machine-readable copies of the site's content, for scripts and AI agents.
 * /data/people.json, /data/publications.json, /data/news.json,
 * /data/conferences.json, /data/research.json
 */
import type { APIRoute, GetStaticPaths } from 'astro'
import { getCollection } from 'astro:content'

const NAMES = ['people', 'publications', 'news', 'conferences', 'research'] as const
type Name = (typeof NAMES)[number]

export const getStaticPaths: GetStaticPaths = () => NAMES.map((name) => ({ params: { name } }))

const imgSrc = (v: unknown) => (v && typeof v === 'object' && 'src' in v ? (v as { src: string }).src : v)

export const GET: APIRoute = async ({ params, site }) => {
  const name = params.name as Name
  const entries = await getCollection(name)
  const abs = (p: unknown) => (typeof p === 'string' && p.startsWith('/') && site ? new URL(p, site).href : p)
  const items = entries.map((e: any) => {
    const data = { ...e.data }
    if ('photo' in data) data.photo = abs(imgSrc(data.photo))
    if ('figures' in data) data.figures = data.figures.map((f: any) => ({ ...f, src: abs(imgSrc(f.src)) }))
    if ('projects' in data)
      data.projects = data.projects.map((p: any) => ({
        ...p,
        people: p.people.map((r: any) => r.id),
        papers: p.papers.map((r: any) => r.id),
        media: p.media.map((m: any) => ({ ...m, src: abs(imgSrc(m.src)) })),
      }))
    return { id: e.id, ...data, ...(e.body ? { body: e.body.trim() } : {}) }
  })
  return new Response(JSON.stringify({ collection: name, count: items.length, items }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  })
}

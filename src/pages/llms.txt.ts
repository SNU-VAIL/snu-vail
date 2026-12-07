import type { APIRoute } from 'astro'
import { getCollection } from 'astro:content'
import { formatDate, getNews, getPeople, getSite, todayISO } from '../lib/site'

export const GET: APIRoute = async ({ site: siteUrl }) => {
  const site = await getSite()
  const u = (p: string) => new URL(p.replace(/^\//, ''), new URL(import.meta.env.BASE_URL, siteUrl)).href
  const people = await getPeople()
  const news = (await getNews()).slice(0, 8)
  const areas = (await getCollection('research')).sort((a, b) => a.data.order - b.data.order)

  const lines = [
    `# ${site.name} (${site.short_name})`,
    '',
    `> ${site.name_ko}. ${site.university}, ${site.department}. ${site.tagline}`,
    '',
    site.about.en,
    '',
    `Generated ${todayISO()}. Contact: ${site.contact.email}.`,
    '',
    '## Pages',
    `- [Research](${u('/research/')}): ${areas.map((a) => a.data.title).join('; ')}`,
    `- [People](${u('/people/')}): ${people.length} members`,
    `- [Publications](${u('/publications/')})`,
    `- [News](${u('/news/')})`,
    `- [Upcoming conferences](${u('/conferences/')}): venues and paper deadlines`,
    `- [Join](${u('/join/')}): how to apply`,
    '',
    '## Data (JSON)',
    ...['people', 'publications', 'news', 'conferences', 'research'].map((n) => `- [${n}.json](${u(`/data/${n}.json`)})`),
    '',
    '## Recent news',
    ...news.map((n) => `- ${formatDate(n.data.date)}: ${(n.body ?? '').trim().replace(/\s+/g, ' ')}`),
    '',
    '## Source',
    `- [GitHub](${site.github}): content lives in src/content/ as Markdown and YAML; see AGENTS.md.`,
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}

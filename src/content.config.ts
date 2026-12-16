/**
 * Content model for the VAIL website.
 *
 * Every page is generated from the files under `src/content/`. Each collection
 * below has a schema; `npm run check` and `npm run build` fail with a pointed
 * error when a file does not match it, so a typo can't silently break a page.
 *
 * Human-readable reference: docs/content-model.md
 */
import { defineCollection, reference } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/** `2026-11` or `2026-11-21`. Month precision is enough for most news. */
// YAML turns an unquoted 2026-11-21 into a Date; fold it back to text so
// authors can write dates with or without quotes.
const dateText = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : v)

const yearMonth = z.preprocess(
  dateText,
  z.string().regex(/^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/, 'Use YYYY-MM or YYYY-MM-DD'),
)

const isoDate = z.preprocess(dateText, z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD'))

const url = z.url()

/**
 * Research area slugs, also used to tag publications. Each has a page section
 * in src/content/research/, except vehicle-dynamics-control: earlier work,
 * kept as a tag on its papers only.
 */
export const AREAS = [
  'autonomy-behaviors',
  'reinforcement-learning',
  'vision-language-action',
  'perception',
  'vehicle-dynamics-control',
] as const

export const ROLES = ['pi', 'postdoc', 'phd', 'integrated', 'ms', 'intern', 'staff', 'alumni'] as const

const people = defineCollection({
  loader: glob({ pattern: '**/*.{md,yaml}', base: './src/content/people' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.object({ en: z.string(), ko: z.string().optional() }),
        role: z.enum(ROLES),
        /** Free text shown under the name, e.g. "ME 21a". */
        cohort: z.string().optional(),
        /** Short tag next to the name, e.g. "랩장". */
        badge: z.string().optional(),
        /** PI only: title line such as "Principal Investigator". */
        title: z.string().optional(),
        email: z.email().optional(),
        photo: image().optional(),
        /** Where the face sits in the photo, as CSS object-position. */
        photo_position: z.string().default('50% 30%'),
        interests: z.array(z.string()).default([]),
        links: z
          .object({
            website: url.optional(),
            scholar: url.optional(),
            github: url.optional(),
            linkedin: url.optional(),
            cv: url.optional(),
          })
          .default({}),
        experience: z
          .array(z.object({ role: z.string(), org: z.string(), period: z.string() }))
          .default([]),
        education: z
          .array(
            z.object({
              degree: z.string(),
              org: z.string(),
              year: z.union([z.number(), z.string()]),
              advisor: z.string().optional(),
            }),
          )
          .default([]),
        joined: yearMonth.optional(),
        /** Alumni only. */
        graduated: yearMonth.optional(),
        now: z.string().optional(),
        /** Lower numbers come first inside a role group. Ties sort by English name. */
        order: z.number().default(100),
      })
      .strict(),
})

const NEWS_KINDS = ['award', 'people', 'paper', 'talk', 'press', 'lab'] as const

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z
    .object({
      date: yearMonth,
      kind: z.enum(NEWS_KINDS),
      /** Set the item in a slightly stronger weight. */
      highlight: z.boolean().default(false),
      /** Position within the same month, smaller first (default 0, then file name). */
      order: z.number().default(0),
    })
    .strict(),
})

const publications = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/publications' }),
  schema: z
    .object({
      title: z.string(),
      /** In author order. Mark equal contribution with a trailing `*`. */
      authors: z.array(z.string()).min(1),
      /** Optional exact author line for the research page, e.g. "Eunhyek Joa et al." */
      authors_text: z.string().optional(),
      /** Optional citation tail for the research page, e.g. "IEEE Control Systems Letters 8 (2024): 2187-2192." */
      cite: z.string().optional(),
      venue: z.string(),
      /** Short label such as "CDC 2026". */
      venue_short: z.string().optional(),
      year: z.number().int(),
      type: z.enum(['conference', 'journal', 'preprint', 'workshop', 'thesis']),
      status: z.enum(['published', 'accepted', 'under-review']).default('published'),
      /** true = work done before VAIL (shown in its own section). */
      pre_vail: z.boolean().default(false),
      areas: z.array(z.enum(AREAS)).default([]),
      note: z.string().optional(),
      links: z
        .object({
          paper: url.optional(),
          arxiv: url.optional(),
          code: url.optional(),
          project: url.optional(),
          video: url.optional(),
          doi: url.optional(),
        })
        .default({}),
    })
    .strict(),
})

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        summary: z.string().optional(),
        order: z.number(),
        figures: z
          .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
          .default([]),
        /**
         * Current projects, each shown as a row: GIFs or figures on the left,
         * title and a short description on the right. GIFs stay animated.
         */
        projects: z
          .array(
            z
              .object({
                title: z.string(),
                /** Keywords from the lab slides, shown as chips above the title. */
                tags: z.array(z.string()).max(5).default([]),
                /** One to three sentences. **bold** and [links](https://…) work. */
                text: z.string(),
                /** Optional one-line result, award or benchmark number. */
                result: z.string().optional(),
                /** Person file names, e.g. sangyoon-kim. Linked to the People page. */
                people: z.array(reference('people')).default([]),
                media: z
                  .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).strict())
                  .min(1)
                  .max(3),
                /** Publication file names, listed as "Relevant papers". */
                papers: z.array(reference('publications')).default([]),
              })
              .strict(),
          )
          .default([]),
        /** Papers listed under the area, in order, optionally in named groups. Keys are publication file names. */
        papers: z
          .array(z.object({ group: z.string().optional(), keys: z.array(z.string()).min(1) }))
          .default([]),
      })
      .strict(),
})

export const CONFERENCE_CATEGORIES = [
  'Robotics & AI',
  'Computer Vision',
  'Machine Learning',
  'Control & Autonomous Systems',
] as const

const conferences = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/conferences' }),
  schema: z
    .object({
      name: z.string(),
      year: z.number().int(),
      category: z.enum(CONFERENCE_CATEGORIES),
      location: z.string().optional(),
      /** Leave out while the dates are not announced. */
      event_start: isoDate.optional(),
      event_end: isoDate.optional(),
      paper_deadline: isoDate.optional(),
      /** e.g. "AoE". Empty means the organisers did not say. */
      deadline_tz: z.string().optional(),
      url: url,
      /** Only needed when event dates are unknown: which season it belongs to. */
      season: z.string().optional(),
    })
    .strict(),
})

const settings = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/settings' }),
  schema: ({ image }) =>
    z
      .object({
        name: z.string(),
        short_name: z.string(),
        name_ko: z.string(),
        university: z.string(),
        department: z.string(),
        url: url,
        tagline: z.string(),
        about: z.object({ en: z.string(), ko: z.string() }),
        focus: z
          .array(z.object({ title: z.string(), detail: z.string().optional(), area: z.enum(AREAS).optional() }))
          .min(1),
        poster_url: url.optional(),
        sponsors: z.array(z.string()).default([]),
        contact: z.object({ email: z.email(), address: z.string() }),
        github: url.optional(),
        /** Home page, under the lab name: one figure per research line, linked to its area. */
        showcase: z
          .array(
            z
              .object({ src: image(), alt: z.string(), caption: z.string(), area: z.enum(AREAS).optional() })
              .strict(),
          )
          .default([]),
        /**
         * Home page, "Recent Achievements": a few results with figures, newest first.
         * Facts must match the news files; this is the illustrated short form.
         */
        highlights: z
          .array(
            z
              .object({
                date: yearMonth,
                title: z.string(),
                text: z.string(),
                media: z
                  .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }).strict())
                  .max(2)
                  .default([]),
              })
              .strict(),
          )
          .default([]),
      })
      .strict(),
})

/** Free-form prose pages (e.g. join.md). */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }).strict(),
})

export const collections = { people, news, publications, research, conferences, settings, pages }

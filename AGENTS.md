# AGENTS.md

Guide for AI agents (Claude Code, Codex, Copilot, …) and humans working on the
VAIL website. Read this before editing.

## What this is

Static website of the Vehicle Autonomy & Intelligence Lab (VAIL), Seoul National
University. Astro 7 + Tailwind CSS 4, deployed to GitHub Pages by
`.github/workflows/deploy.yml` on every push to `main` and every Monday.

## The one rule

**Content changes touch only `src/content/` and `src/assets/`.** Pages and
components read everything from there. If a content change seems to need a code
change, stop and say so in the PR instead of editing `src/pages/` or
`src/components/` in the same change.

## Where things live

| To change…                          | Edit                                                  |
| ----------------------------------- | ----------------------------------------------------- |
| News item                           | `src/content/news/YYYY-MM-<slug>.md` (one file each)  |
| Member                              | `src/content/people/<first-last>.md` + photo in `src/assets/people/` |
| Paper                               | `src/content/publications/<firstauthor><year><word>.yaml` |
| Research area text, figures, GIF projects | `src/content/research/<area>.md` + `src/assets/research/` |
| Conference and deadline             | `src/content/conferences/<name>-<year>.yaml`          |
| Lab name, tagline, sponsors, contact | `src/content/settings/site.yaml`                     |
| Prospective students (home page)    | `src/content/pages/join.md`                           |
| Colors, fonts                       | `src/styles/global.css` (`@theme` block)              |

Field-by-field reference: `docs/content-model.md`. Schemas: `src/content.config.ts`.

## Commands

Node 24 (see `.nvmrc`).

```bash
npm ci            # install
npm run dev       # http://localhost:4321
npm run check     # schemas + types + asset rules  (must pass)
npm run build     # full static build into dist/  (must pass)
npm run conferences:watch   # what needs updating in the conference list
```

Run `npm run check && npm run build` before every commit.

## Conventions

- Dates: `YYYY-MM` or `YYYY-MM-DD`. News file name month must match its `date`.
- Slugs: lowercase, hyphens, ASCII. People: `given-family` (`sangyoon-kim`).
- Author names in publications must match `name.en` in `src/content/people/`
  exactly; that is how lab members get underlined.
- Images: JPG/PNG/WebP under 1 MB when possible, never over 3 MB (CI fails).
  GIFs (research projects) under 8 MB, about 960 px wide; they are served as animated WebP.
  Portraits roughly square, at least 600 px. Astro generates the responsive sizes.
- Copy: English, sentence case, plain verbs. Korean names go in `name.ko`.
- Don't invent facts (awards, venues, dates). If something is unknown, leave the
  optional field out; the page shows "TBA".
- Never commit secrets. This repository is public.

## Machine-readable output

The build publishes `/llms.txt` and `/data/{people,publications,news,conferences,research}.json`.
Prefer those when you only need to read the site.

## Automation

- `deploy.yml`: build + deploy on push to `main`, weekly, or manual.
- `ci.yml`: check + build on every PR; the built site is attached as an artifact.
- `conference-watch.yml`: weekly issue listing conferences that need a new edition or TBA fields.
- `content-from-issue.yml`: issue forms (news / publication / member) filed by
  lab members become draft PRs via `scripts/issue-to-content.mjs`.

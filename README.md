# VAIL website

Website of the **Vehicle Autonomy & Intelligence Lab (VAIL, 자율주행 및 차량 지능 연구실)**,
Department of Mechanical Engineering, Seoul National University.

**https://snu-vail.github.io/snu-vail/**

Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
Every page is generated from Markdown and YAML files under `src/content/`, checked
against a schema on every build, and deployed to GitHub Pages by GitHub Actions.

## Update the site

- **Lab members:** open an issue with the *Add news*, *Add publication* or *Add or update a member* form. A pull request is drafted for you.
- **By hand or with an AI agent:** see [`AGENTS.md`](AGENTS.md) and [`docs/content-model.md`](docs/content-model.md).
- 한국어 안내: [`docs/editing-guide.ko.md`](docs/editing-guide.ko.md)

## Develop

Requires Node 24.

```bash
npm ci
npm run dev        # http://localhost:4321
npm run check      # content schemas, types, asset rules
npm run build      # static site in dist/
```

## Layout

```
src/
  content/          all text: people, news, publications, research, conferences, settings, pages
  content.config.ts schemas for the above
  assets/           photos and figures (optimized at build time)
  pages/            one file per route, plus /data/*.json and /llms.txt
  components/       Header, Hero, NewsList, PubItem, Portrait, …
  scripts/planner.ts  the live motion planner in the hero
  styles/global.css   design tokens
scripts/            check-assets, conference-watch, issue-to-content
.github/            workflows, issue forms, dependabot
```

## Data for machines

- `/llms.txt`: a summary of the lab and links for language models
- `/data/people.json`, `/data/publications.json`, `/data/news.json`, `/data/conferences.json`, `/data/research.json`

## License

Code: MIT. Text, photos and figures: © VAIL, Seoul National University; all rights reserved.

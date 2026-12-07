// @ts-check
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// The deploy workflow passes these from actions/configure-pages, so the same
// code works at https://<org>.github.io/ and https://<org>.github.io/<repo>/.
const site = process.env.SITE_URL || 'https://snu-vail.github.io'
const base = process.env.BASE_PATH || '/'
const b = base.replace(/\/$/, '')

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Old Google Sites paths keep working.
  // Destinations need the base path; Astro does not add it to redirect targets.
  redirects: {
    '/home': `${b}/`,
    '/conferences': `${b}/upcoming-conferences/`,
    '/news': `${b}/#news`,
    '/join': `${b}/#prospective-students`,
  },
})

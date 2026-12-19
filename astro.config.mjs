// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync } from 'node:fs';

/**
 * Site URL and base path come from environment variables so the same code
 * deploys to GitHub Pages (sub-folder) and Cloudflare Pages (domain root).
 *
 *  - GitHub Pages: the workflow sets SITE_URL=https://<user>.github.io
 *                  and BASE_PATH=/salahbraidy
 *  - Cloudflare:   set SITE_URL=https://your-domain.co.uk (BASE_PATH unset = "/")
 *  - Local:        defaults below
 */
const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH || '/';

/** Last-modified dates of Insights articles (front matter `updated` or `date`), for the sitemap. */
const articleDates = new Map(
  readdirSync('./src/content/insights')
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(`./src/content/insights/${f}`, 'utf-8');
      const pick = (/** @type {string} */ key) => fm.match(new RegExp(`^${key}:\\s*["']?([\\d-]+)`, 'm'))?.[1];
      return [f.replace(/\.md$/, ''), pick('updated') ?? pick('date')];
    }),
);

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  output: 'static',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Keep the 404 page out of the sitemap
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        const slug = item.url.match(/\/insights\/([^/]+)\/?$/)?.[1];
        const date = slug && articleDates.get(slug);
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
  ],
  vite: {
    // Inline small page styles while keeping the shared stylesheet cacheable.
    build: { assetsInlineLimit: 6144 },
    plugins: [tailwindcss()],
  },
});

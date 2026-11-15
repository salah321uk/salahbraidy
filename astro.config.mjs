// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Site URL and base path come from environment variables so the same code
 * deploys to GitHub Pages (sub-folder) and Cloudflare Pages (domain root).
 *
 *  - GitHub Pages: the workflow sets SITE_URL=https://<user>.github.io
 *                  and BASE_PATH=/salah-breidi-site
 *  - Cloudflare:   set SITE_URL=https://your-domain.co.uk (BASE_PATH unset = "/")
 *  - Local:        defaults below
 */
const SITE_URL = process.env.SITE_URL || 'http://localhost:4321';
const BASE_PATH = process.env.BASE_PATH || '/';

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
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});

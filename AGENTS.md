# AGENTS.md – project context for AI coding agents

Website for **Dr Salah Breidi, PhD, FRSC, FIBMS, HCPC, ERT**, UK forensic toxicology expert witness and laboratory consultant (Bath, England).
Built by Habib Asfahani. The site is currently a **DEMO** shown to the client. After he confirms the content, it becomes his live site.

## Stack
- Astro 7, Tailwind CSS 4 (`@tailwindcss/vite`) and TypeScript. Fully static output. The only server code is the contact form's Cloudflare Pages Function in `functions/api/contact.ts`.
- Fonts are self-hosted via `@fontsource-variable` (Source Serif 4 for headings, Inter for body).
- Icons come from `@lucide/astro`, mapped by short name in `src/components/Icon.astro`. Lucide has no brand icons, so LinkedIn is `LinkedInIcon.astro`.
- Node 22+.

## Where things live (keep this structure)
- **All text and data:** `src/content/site.ts`, the only file a non-developer edits. Never hard-code copy in pages or components.
- **Articles:** Markdown files in `src/content/insights/` (schema in `src/content.config.ts`). Give every article 3 to 5 `keyPoints` (one sentence each): they show in a Key points box, feed the Article `abstract` and `/llms-full.txt`. Article pages also get a contents sidebar, glossary term links, a citation block and related articles automatically.
- **Case area pages:** `site.ts` → `caseAreaPages` builds `/expert-witness/<slug>/` (family law and hair strand testing, drink and drug driving, criminal, post-mortem), each with Service and FAQPage JSON-LD. They are linked from the Expert Witness page, the home page and the footer. Only add a case area he has confirmed.
- **Glossary:** `site.ts` → `glossary` builds `/glossary/` (one anchor and one `DefinedTerm` per entry). `aliases` are exact spellings matched in article text to link each article to its terms (`src/lib/glossary.ts`) and to its `mentions` in JSON-LD. General science and procedure only.
- **Brand tokens** (colours, fonts, radius, spacing): the `@theme` block in `src/styles/global.css`.
- **Components:** `src/components/`. **Pages:** `src/pages/`. **JSON-LD:** `src/lib/schema.ts`.
- **Photos:** drop them into `src/assets/photos/` using the file names in `site.ts` → `photos` (guide: `PHOTOS.md`). Always render them with `<ImageSlot name="..." />`, which optimises them and shows a labelled placeholder while the photo is missing.
- **GEO/SEO:** all generated from `site.ts` and the articles:
  - JSON-LD in `src/lib/schema.ts`, linked by `@id` (WebSite, Person, ProfessionalService with Bath geo and contactPoint, ProfilePage on About, Service on each service page, FAQPage, ContactPage, CollectionPage, Article, BreadcrumbList). Glossary is a `DefinedTermSet`. Profiles feed `sameAs`, publications feed `subjectOf`, `seo.knowsAbout` feeds `knowsAbout`. The Person image switches to `headshot.jpg` once it is added.
  - `/llms.txt` (summary) and `/llms-full.txt` (full text, confirmed content and approved articles only), both built in `src/lib/llms.ts`.
  - `/robots.txt` names and allows search and AI crawlers. `/insights/rss.xml` is the article feed. The sitemap carries article `lastmod` dates.
  - **Indexing:** `seo.allowIndexing` follows `!SHOW_DEMO_LABELS`, so every page is `noindex` during the demo and indexable at launch. Search Console and Bing codes go in `seo.verification`.
- **Launch safety:** with `SHOW_DEMO_LABELS = false`, demo testimonials and empty photo spaces are hidden automatically.
- **Static assets:** `public/`. OG image and icons are generated with `scripts/generate-assets.mjs` (run `npm i --no-save playwright` first).

## Rules
- **Base path:** every internal link and asset must go through `url()` from `src/lib/utils.ts`. The live site is served from the domain root, but `url()` keeps it working under a sub-folder too. `astro.config.mjs` reads `SITE_URL` and `BASE_PATH` from the environment.
- **Demo content:** placeholders are marked `// DEMO – CONFIRM WITH CLIENT` and/or `demo: true`. Setting `SHOW_DEMO_LABELS` in `site.ts` toggles the visible "Demo" tags. When the client confirms an item, update the value and remove its demo flag and comment.
- **Contact form:** posts to `/api/contact` (`functions/api/contact.ts`, Cloudflare Pages Function) which emails the enquiry via Resend, with optional Cloudflare Turnstile. `contact.formEnabled: false` means demo mode (nothing is sent). Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) live only in Cloudflare Pages settings, never in the repo. Setup steps: README section 4. If you add a third-party script or endpoint, update the CSP in `public/_headers`.
- **Copy:** UK English. Avoid en and em dashes in visible text; use commas, full stops or "to". Tone is factual, calm and impartial, because experts must appear independent. No hype ("win your case", "guaranteed", "best in the UK").
- **Never invent:** real clients, case outcomes, statistics, prices, accreditation of his own practice or legal compliance claims.
- **Accessibility and performance:** keep Lighthouse at 95+ performance and 100 for accessibility, best practices and SEO. Respect `prefers-reduced-motion`. Keep the skip link, focus states and ARIA on the menus.
- **Reveal animation:** add the `.reveal` class to elements that should animate in on scroll.

## Commands
- `npm run dev`: local development at http://localhost:4321
- `npm run build`: must finish with zero errors or warnings
- `npx astro check`: type check, must report 0 errors
- Optional sub-folder check: `SITE_URL=https://example.com BASE_PATH=/salahbraidy npm run build`. On Windows Git Bash, prefix it with `MSYS_NO_PATHCONV=1`.

## Deployment
- **GitHub:** code only, no hosting. Repository: `salah321uk/salahbraidy` (owned by Dr Breidi; Habib is a collaborator). Transferred from `Hasfahani/salahbraidy`. The GitHub Pages workflow was removed; do not add it back, as a second copy of the site would compete with the real domain in search.
- **Cloudflare Pages (live, www.toxwitness.co.uk):** deploys on every push to `main`. Build command `npm run build`, output `dist`. Set the `SITE_URL` env var to the custom domain and leave `BASE_PATH` unset. `public/_headers` and `public/_redirects` apply there.

## Git
- Commit after each logical change with a clear message. Do not commit `dist/`, `node_modules/` or `qa/`.
- Before pushing, run `npm run build` and `npx astro check`.

## Outstanding DEMO items (update as they are confirmed)
**Must confirm before launch:**
- Contact form: set up Resend and Turnstile in Cloudflare (README section 4), then `formEnabled: true` and `turnstileSiteKey` (email and phone are confirmed)
- Photos: headshot added (`headshot.webp`); the other 9 photo spaces in `PHOTOS.md` are optional
- Profile links (ResearchGate added; no public ORCID or Google Scholar found, so ask him. Also Experts Reports, AttoLife, Google Business Profile): fill in `site.ts` → `profiles`. Publications, research summary and his external articles (`writing`) are confirmed; add direct article URLs to `writing` when available. The tyre rubber paper "in press" at Forensic Science International was left out until its publication status is confirmed. Never add an unconfirmed publication.
- Re H judgment quote (testimonials, `demo: true`): check the exact wording at paragraph 53 of [2017] EWFC 64, then remove `demo`.
- "General Manager LTS" in his signature: confirm what LTS is and add it to `career`.
- Real CV PDF (then set `cvIsDemo: false`)
- Response time confirmed as same working day (report time, sample types, case areas, legal aid and remote attendance are confirmed)
- FAQ answer on confidentiality and secure transfer of case papers
- Interim leadership service
- Privacy policy review
- Approval of the 3 articles (then set `demo: false`)
- Domain: **https://www.toxwitness.co.uk** is live on Cloudflare Pages (bare domain 301s to www; Cloudflare `SITE_URL` is the www address). Still to do: `SHOW_DEMO_LABELS = false` at launch (this also makes the site indexable)
- After launch: verify the domain in Google Search Console and Bing Webmaster Tools (codes in `seo.verification`), submit `sitemap-index.xml`, and link the site from LinkedIn and the Google Business Profile

**Nice to have:**
- MSc institution
- ERT registration year
- In-house training topics (his recent webinars are listed on the Training page)
- Plausible analytics

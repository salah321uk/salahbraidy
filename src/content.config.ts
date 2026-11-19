/**
 * Content collections. Insights articles are Markdown files in
 * src/content/insights/. The file name becomes the URL, e.g.
 * src/content/insights/my-article.md → /insights/my-article/
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: z.object({
    title: z.string(),
    /** Used on cards and as the meta description (≈140–160 characters). */
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /**
     * Three to five one-sentence takeaways shown in a "Key points" box at the
     * top of the article. AI search tools and Google often quote these.
     */
    keyPoints: z.array(z.string()).default([]),
    /** Photo space name from site.ts → photos, e.g. 'insightBrorphine'. */
    photo: z.string().optional(),
    /** Shows a "Draft" tag while SHOW_DEMO_LABELS is on. Set false once approved. */
    demo: z.boolean().default(false),
    /** Set true to hide the article from the site entirely. */
    hidden: z.boolean().default(false),
  }),
});

export const collections = { insights };

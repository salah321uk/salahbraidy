/**
 * llms-full.txt – the full text of the site for AI search tools: services,
 * career, confirmed FAQs and every approved Insights article.
 * Built in src/lib/llms.ts from site.ts.
 */
import type { APIRoute } from 'astro';
import { buildLlms } from '../lib/llms';

export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlms(site, true), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

/**
 * llms.txt – a plain-text summary of the site for AI search tools.
 * Built in src/lib/llms.ts from site.ts. See also /llms-full.txt.
 */
import type { APIRoute } from 'astro';
import { buildLlms } from '../lib/llms';

export const GET: APIRoute = async ({ site }) =>
  new Response(await buildLlms(site, false), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

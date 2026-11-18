/**
 * robots.txt – generated at build time so the sitemap URL always matches
 * the current SITE_URL and BASE_PATH.
 *
 * Search engines and AI search/answer tools are named explicitly and welcomed,
 * so the site can be cited in ChatGPT, Perplexity, Claude, Gemini and Copilot
 * answers. Pages themselves carry `noindex` while the site is a demo
 * (site.ts → seo.allowIndexing).
 */
import type { APIRoute } from 'astro';

const AI_AGENTS = [
  'Googlebot',
  'Bingbot',
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'Applebot-Extended',
  'DuckAssistBot',
  'MistralAI-User',
];

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const abs = (p: string) => new URL(`${base}${p}`, site).toString();
  const body = [
    '# Search engines and AI assistants are welcome to read and cite this site.',
    `# Summary for AI tools: ${abs('/llms.txt')}`,
    `# Full text for AI tools: ${abs('/llms-full.txt')}`,
    '',
    ...AI_AGENTS.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${abs('/sitemap-index.xml')}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

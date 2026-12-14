/**
 * RSS feed of Insights articles (/insights/rss.xml). Helps feed readers,
 * news aggregators and AI tools discover new articles quickly.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { insightsPage, person, seo } from '../../content/site';
import { absoluteUrl } from '../../lib/utils';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('insights', ({ data }) => !data.hidden && !data.demo)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const feedUrl = absoluteUrl('/insights/rss.xml', site);
  const items = posts
    .map((p) => {
      const link = absoluteUrl(`/insights/${p.id}/`, site);
      return [
        '    <item>',
        `      <title>${esc(p.data.title)}</title>`,
        `      <link>${link}</link>`,
        `      <guid isPermaLink="true">${link}</guid>`,
        `      <description>${esc(p.data.description)}</description>`,
        `      <pubDate>${p.data.date.toUTCString()}</pubDate>`,
        `      <dc:creator>${esc(person.name)}</dc:creator>`,
        ...p.data.tags.map((t) => `      <category>${esc(t)}</category>`),
        '    </item>',
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${esc(`${insightsPage.hero.title}, ${person.name}`)}</title>
    <link>${absoluteUrl('/insights/', site)}</link>
    <description>${esc(seo.pages.insights.description)}</description>
    <language>en-gb</language>
    <atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${(posts[0].data.updated ?? posts[0].data.date).toUTCString()}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

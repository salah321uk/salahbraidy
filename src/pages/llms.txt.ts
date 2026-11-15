/**
 * llms.txt – a plain-text summary of the site for AI search tools
 * (ChatGPT, Perplexity, Google AI and others). See https://llmstxt.org
 * Generated from site.ts at build time, so it always matches the website.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import {
  about,
  career,
  contact,
  credentials,
  education,
  faqs,
  memberships,
  nav,
  person,
  profiles,
  publications,
  services,
} from '../content/site';
import { absoluteUrl } from '../lib/utils';

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => absoluteUrl(path, site);
  const posts = (await getCollection('insights', ({ data }) => !data.hidden)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  // Only confirmed answers are included
  const confirmedFaqs = faqs.filter((f) => !('demo' in f && f.demo));
  const links = profiles.filter((p) => p.url);

  const lines = [
    `# ${person.name}, ${person.postNominals}`,
    '',
    `> ${person.jobTitle}. ${person.promise} Based in ${person.location}. ${person.coverage}.`,
    '',
    about.bio.join('\n\n'),
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${abs(s.href)}): ${s.text}`),
    '',
    '## Qualifications and registrations',
    ...credentials.map((c) => `- ${c.short}: ${c.name}${c.year ? ` (${c.year})` : ''}`),
    ...memberships.map((m) => `- ${m.short}: ${m.name}`),
    '',
    '## Education',
    ...education.map((e) => `- ${e.award}${e.institution ? `, ${e.institution}` : ''}`),
    '',
    '## Career',
    ...career.map((c) => `- ${c.role}, ${c.org} (${c.period})`),
    ...(publications.length
      ? [
          '',
          '## Publications',
          ...publications.map(
            (p) => `- ${p.url ? `[${p.title}](${p.url})` : p.title}. ${p.venue}, ${p.year}. ${p.type}.`,
          ),
        ]
      : []),
    ...(posts.length
      ? ['', '## Insights', ...posts.map((p) => `- [${p.data.title}](${abs(`/insights/${p.id}/`)}): ${p.data.description}`)]
      : []),
    ...(confirmedFaqs.length ? ['', '## Common questions', ...confirmedFaqs.map((f) => `- **${f.q}** ${f.a}`)] : []),
    '',
    '## Pages',
    ...[...nav.services, ...nav.main].map((n) => `- [${n.label}](${abs(n.href)})`),
    '',
    '## Contact',
    `- Instruct or enquire: ${abs('/contact/')}`,
    ...(contact.emailIsDemo ? [] : [`- Email: ${contact.email}`]),
    ...(contact.phone ? [`- Phone: ${contact.phone}`] : []),
    ...links.map((l) => `- ${l.label}: ${l.url}`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

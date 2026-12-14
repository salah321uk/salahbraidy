/**
 * Builds /llms.txt (short summary) and /llms-full.txt (full text) for AI
 * search tools (ChatGPT, Perplexity, Claude, Gemini and others).
 * See https://llmstxt.org. Generated from site.ts and the Insights articles,
 * so it always matches the website. Unconfirmed (demo) answers, services
 * and draft articles are left out of the full text.
 */
import { getCollection } from 'astro:content';
import {
  about,
  bath,
  career,
  caseAreaPages,
  consultancy,
  contact,
  credentials,
  education,
  expertWitness,
  faqs,
  glossary,
  guideLibrary,
  guideSources,
  memberships,
  nav,
  person,
  profiles,
  publications,
  research,
  seo,
  services,
  training,
  writing,
} from '../content/site';
import { guidePath, topics } from './guides';
import { absoluteUrl } from './utils';

const confirmed = <T extends object>(items: readonly T[]) => items.filter((i) => !('demo' in i && i.demo));

export async function buildLlms(site: URL | undefined, full: boolean): Promise<string> {
  const abs = (path: string) => absoluteUrl(path, site);
  const posts = (await getCollection('insights', ({ data }) => !data.hidden && !data.demo)).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
  );
  const confirmedFaqs = confirmed(faqs);
  const links = profiles.filter((p) => p.url);

  const lines = [
    `# ${person.name}, ${person.postNominals}`,
    '',
    `> ${person.jobTitle}. ${person.promise} Based in ${person.location}. ${person.coverage}.`,
    '',
    `## [${bath.title}](${abs(bath.path)})`,
    bath.intro,
    `- [${bath.contactTitle}](${abs('/contact/')})`,
    ...(contact.responseTimeIsDemo ? [] : [`- ${contact.responseTime}`]),
    `- [${bath.hearing.heading}](${abs(bath.path + '#hearings')})`,
    `- [${bath.profile}](${abs('/about/#research-title')})`,
    ...bath.faqs.map((item) => `- [${item.q}](${abs(bath.path + '#' + item.id)}) ${item.a}`),
    ...(full ? [
      '',
      `### ${bath.instructions}`,
      bath.privacy,
      ...services.map((s) => `- [${s.title}](${abs(s.href)}): ${bath.briefs[s.id]}`),
      '',
      `### ${bath.hearing.heading}`,
      bath.hearing.text,
      ...bath.hearing.points.map((point) => `- ${point}`),
      `[${bath.hearing.source.label}](${bath.hearing.source.href})`,
      '',
      `## [${about.hero.title}](${abs('/about/')})`,
      about.bio.join('\n\n'),
    ] : []),
    '',
    '## Key facts',
    `- Name: ${person.name} (${person.fullName})`,
    `- Published name: ${person.publicationName}`,
    `- Role: ${person.jobTitle}`,
    `- Post-nominals: ${person.postNominals}`,
    `- Location: ${person.location}. ${person.coverage}.`,
    `- Areas of expertise: ${seo.knowsAbout.join('; ')}`,
    `- About page: ${abs('/about/')}`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.title}](${abs(s.href)}): ${s.text}`),
    '',
    '## Expert witness case areas',
    ...caseAreaPages.map((a) => `- [${a.title}](${abs(`/expert-witness/${a.slug}/`)}): ${a.seoDescription}`),
  ];

  lines.push('', `## [${guideLibrary.title}](${abs('/guides/')})`, guideLibrary.note);
  for (const topic of topics) {
    lines.push('', '### ' + topic.name);
    for (const guide of topic.items) {
      const link = `[${guide.question}](${abs(guidePath(guide))})`;
      if (!full) {
        lines.push(`- ${link} ${guide.answer}`);
        continue;
      }
      lines.push(
        '', '#### ' + link, guide.answer, '', guide.heading, guide.detail,
        '', guide.checklist, ...guide.points.map((point) => '- ' + point),
        '', guideLibrary.example, guide.example, '', guideLibrary.sources,
        ...guide.sources.map((key) => `- [${guideSources[key].label}](${abs(guideSources[key].href)})`),
      );
    }
  }

  if (full) {
    lines.push(
      '',
      '## Services in detail',
      `### ${expertWitness.hero.title}`,
      expertWitness.hero.text,
      '',
      `Instructed by: ${expertWitness.audience.items.map((i) => `${i.title} (${i.text.replace(/\.$/, '')})`).join('; ')}.`,
      '',
      ...confirmed(expertWitness.services.items).map((i) => `- ${i.title}: ${i.text}`),
      '',
      `How to instruct: ${confirmed(expertWitness.process.steps).map((s, n) => `${n + 1}. ${s.title}: ${s.text}`).join(' ')}`,
      '',
      ...caseAreaPages.flatMap((a) => [
        `### ${a.title}`,
        `Source: ${abs(`/expert-witness/${a.slug}/`)}`,
        a.intro,
        '',
        ...a.sections.flatMap((s) => [`**${s.title}.** ${s.paragraphs.join(' ')}`, ...(s.points ?? []).map((p) => `- ${p}`), '']),
        ...a.faqs.map((f) => `Q: ${f.q}
A: ${f.a}
`),
        '',
      ]),
      `### ${consultancy.hero.title}`,
      consultancy.hero.text,
      '',
      ...confirmed(consultancy.services.items).map((i) => `- ${i.title}: ${i.text}`),
      ...consultancy.expertise.groups.map((g) => `- ${g.label}: ${g.items.join(', ')}`),
      '',
      `### ${training.hero.title}`,
      training.hero.text,
      '',
      `${training.webinar.label}: "${training.webinar.title}". ${training.webinar.audience} ${training.webinar.text}`,
      ...training.webinar.outcomes.map((o) => `- ${o}`),
      '',
      training.academic.text,
      '',
      '## International work',
      about.international.text,
    );
  }

  lines.push(
    '',
    '## Qualifications and registrations',
    ...credentials.map((c) => `- ${c.short}: ${c.name}${c.year ? ` (${c.year})` : ''}${full ? `. ${c.text}` : ''}`),
    ...memberships.map((m) => `- ${m.short}: ${m.name}`),
    '',
    '## Education',
    ...education.map((e) => `- ${e.award}${e.institution ? `, ${e.institution}` : ''}`),
    '',
    '## Career',
    ...career.map((c) => `- ${c.role}, ${c.org} (${c.period})${full ? `: ${c.text}` : ''}`),
  );

  if (research.summary) lines.push('', `## ${research.title}`, research.summary);
  if (publications.length) {
    lines.push(
      '',
      '## Publications',
      ...publications.map((p) => `- ${p.url ? `[${p.title}](${p.url})` : p.title}. ${p.venue}, ${p.year}. ${p.type}.${p.doi ? ` DOI: ${p.doi}.` : ''}`),
    );
  }

  if (writing.items.length) {
    lines.push(
      '',
      `## ${writing.title}`,
      writing.text,
      ...writing.items.map((w) => `- ${w.url ? `[${w.title}](${w.url})` : w.title}. ${w.publisher}, ${w.date}.`),
    );
  }

  if (posts.length) {
    lines.push('', '## Insights', ...posts.map((p) => `- [${p.data.title}](${abs(`/insights/${p.id}/`)}): ${p.data.description}`));
  }
  if (confirmedFaqs.length) {
    lines.push('', '## Common questions', ...confirmedFaqs.map((f) => full ? `### ${f.q}\n${f.a}\n` : `- **${f.q}** ${f.a}`));
  }

  if (full) {
    for (const p of posts) {
      lines.push(
        '',
        '---',
        '',
        `## ${p.data.title}`,
        '',
        `Source: ${abs(`/insights/${p.id}/`)}`,
        `Author: ${person.name}, ${person.jobTitle}`,
        `Published: ${p.data.date.toISOString().slice(0, 10)}${p.data.updated ? `, updated ${p.data.updated.toISOString().slice(0, 10)}` : ''}`,
        '',
        ...(p.data.keyPoints.length ? ['Key points:', ...p.data.keyPoints.map((k) => `- ${k}`), ''] : []),
        // Demote headings by one level so each article nests under its title
        (p.body ?? '').trim().replace(/^(#{1,5}) /gm, '#$1 '),
      );
    }
  }

  lines.push(
    '',
    '## Glossary',
    `Plain English definitions of forensic toxicology terms: ${abs('/glossary/')}`,
    ...glossary.map((g) =>
      full
        ? `- **${g.term}**${g.expansion ? ` (${g.expansion})` : ''}: ${g.definition}`
        : `- [${g.term}](${abs(`/glossary/#${g.id}`)})`,
    ),
  );

  lines.push(
    '',
    '## Pages',
    ...[...nav.services, ...nav.main, ...nav.resources].map((n) => `- [${n.label}](${abs(n.href)})`),
    ...(full ? [] : [`- [Full text for AI tools](${abs('/llms-full.txt')})`]),
    '',
    '## Contact',
    `- Instruct or enquire: ${abs('/contact/')}`,
    ...(contact.emailIsDemo ? [] : [`- Email: ${contact.email}`]),
    ...(contact.phone ? [`- Phone: ${contact.phone}`] : []),
    ...links.map((l) => `- ${l.label}: ${l.url}`),
    '',
  );

  return lines.join('\n');
}

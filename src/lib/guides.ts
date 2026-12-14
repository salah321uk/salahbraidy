import {
  caseAreaPages, consultancy, expertWitness, glossary, guideGroups, guides, services, training, type Guide,
} from '../content/site';

export const guidePath = (g: Guide) => `/guides/${g.slug}/`;
export const topics = Object.entries(guideGroups).map(([id, group]) => ({
  ...group, id, items: guides.filter((g) => g.group === id),
}));

export function guideContext(guide: Guide) {
  const group = guideGroups[guide.group];
  const service = services.find((s) => s.id === group.service);
  if (!service) throw new Error(`Unknown service in ${guide.slug}`);
  const enquiry = { expertWitness, consultancy, training }[group.service].hero.cta;
  const area = caseAreaPages.find((a) => a.slug === guide.caseArea);
  const terms = guide.terms.map((id) => {
    const term = glossary.find((t) => t.id === id);
    if (!term) throw new Error(`Unknown term "${id}" in ${guide.slug}`);
    return term;
  });
  if (guide.caseArea && !area) throw new Error(`Unknown case area in ${guide.slug}`);
  const related = guides
    .filter((g) => g.slug !== guide.slug)
    .map((g) => ({
      guide: g,
      score: (g.group === guide.group ? 3 : 0) + g.terms.filter((t) => guide.terms.includes(t)).length,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.guide);
  return { group, service, area, terms, enquiry, related };
}

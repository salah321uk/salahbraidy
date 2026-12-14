/**
 * JSON-LD structured data builders. All data comes from site.ts.
 *
 * Entities are linked by `@id`, so Google and AI search tools see one
 * connected graph: WebSite → Person (the expert) → Service →
 * Services, Articles, FAQs and pages.
 */
import {
  bath,
  career,
  contact,
  credentials,
  education,
  glossary,
  guideSources,
  type Guide,
  memberships,
  person,
  profiles,
  publications,
  seo,
  services,
} from '../content/site';
import { guidePath } from './guides';
import { photoUrl } from './photos';
import { absoluteUrl } from './utils';

type Site = URL | undefined;

const ids = (site: Site) => {
  const root = absoluteUrl('/', site);
  return {
    website: `${root}#website`,
    person: `${root}#person`,
    service: `${root}#service`,
  };
};

const ogImage = (site: Site) => absoluteUrl(seo.defaultImage, site);

/** Headshot when added, otherwise the Open Graph image. */
const personImage = (site: Site) => photoUrl('headshot', site) ?? ogImage(site);

const sameAs = () => [...new Set([contact.linkedin, ...profiles.map((p) => p.url).filter(Boolean)])];

const ukAddress = {
  '@type': 'PostalAddress',
  addressLocality: bath.city,
  addressRegion: bath.region,
  addressCountry: bath.country,
};

function bathCity(site: Site) {
  return {
    '@type': 'City',
    '@id': absoluteUrl(bath.path, site) + '#city',
    name: bath.city,
    address: ukAddress,
    geo: { '@type': 'GeoCoordinates', ...bath.centre },
  };
}

function coverage(site: Site) {
  return [
    bathCity(site),
    { '@type': 'AdministrativeArea', name: bath.region },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Place', name: 'International' },
  ];
}

function provider(site: Site) {
  return {
    '@type': 'Person',
    '@id': ids(site).person,
    name: person.name,
    url: absoluteUrl('/about/', site),
    jobTitle: person.jobTitle,
    workLocation: bathCity(site),
  };
}

function enquiryPoint(site: Site) {
  return {
    '@type': 'ContactPoint',
    '@id': absoluteUrl('/contact/', site) + '#enquiries',
    contactType: 'Expert witness instructions and enquiries',
    ...(contact.emailIsDemo ? {} : { email: contact.email }),
    ...(contact.phone ? { telephone: contact.phone.replace(/\s/g, '') } : {}),
    availableLanguage: 'English',
    url: absoluteUrl('/contact/', site),
  };
}

export function websiteSchema(site: Site) {
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': id.website,
    name: seo.siteName,
    url: absoluteUrl('/', site),
    inLanguage: 'en-GB',
    description: person.promise,
    publisher: { '@id': id.person },
    about: { '@id': id.person },
  };
}

export function personSchema(site: Site) {
  const id = ids(site);
  // Current roles ("... to present") become worksFor
  const current = career.filter((c) => /present/i.test(c.period));
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': id.person,
    name: person.name,
    alternateName: [person.fullName, person.publicationName],
    givenName: 'Salah',
    familyName: 'Breidi',
    honorificPrefix: 'Dr',
    honorificSuffix: person.postNominals,
    jobTitle: person.jobTitle,
    description: person.promise,
    url: absoluteUrl('/about/', site),
    image: personImage(site),
    mainEntityOfPage: absoluteUrl('/about/', site),
    ...(contact.emailIsDemo ? {} : { email: `mailto:${contact.email}` }),
    ...(contact.phone ? { telephone: contact.phone } : {}),
    // All filled-in profile links (LinkedIn, ORCID, Google Scholar, …)
    sameAs: sameAs(),
    address: ukAddress,
    workLocation: bathCity(site),
    contactPoint: enquiryPoint(site),
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Forensic Toxicologist',
      occupationLocation: { '@type': 'Country', name: 'United Kingdom' },
    },
    worksFor: current.map((c) => ({ '@type': 'Organization', name: c.org.split(',')[0].trim() })),
    alumniOf: education
      .filter((e) => e.institution)
      .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    hasCredential: [
      ...education.map((e) => ({
        '@type': 'EducationalOccupationalCredential',
        name: e.award,
        credentialCategory: 'degree',
        ...(e.institution ? { recognizedBy: { '@type': 'CollegeOrUniversity', name: e.institution } } : {}),
      })),
      ...credentials.map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name,
        alternateName: c.short,
        description: c.text,
        credentialCategory: 'professional registration or fellowship',
        ...(c.year ? { dateCreated: c.year } : {}),
      })),
    ],
    memberOf: memberships.map((m) => ({ '@type': 'Organization', name: m.name, alternateName: m.short })),
    ...(publications.length
      ? {
          // Confirmed publications only (site.ts → publications)
          subjectOf: publications.map((p) => ({
            '@type': p.type === 'PhD thesis' ? 'Thesis' : p.type === 'Book chapter' ? 'Chapter' : p.type === 'Conference' ? 'CreativeWork' : 'ScholarlyArticle',
            ...(p.authors ? {
              author: p.authors.split(', ').map((name) => name === 'Breidi SE'
                ? { '@type': 'Person', '@id': id.person, name: person.name }
                : { '@type': 'Person', name }),
            } : {}),
            ...(p.doi ? { identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi } } : {}),
            name: p.title,
            datePublished: p.year,
            ...(p.url ? { url: p.url } : {}),
            ...(p.type === 'Journal article' ? { isPartOf: { '@type': 'Periodical', name: p.venue } } : {}),
          })),
        }
      : {}),
    knowsAbout: seo.knowsAbout,
  };
}

/** About page: Google’s ProfilePage type, with the Person as main entity. */
export function profilePageSchema(site: Site) {
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl('/about/', site),
    name: seo.pages.about.title,
    inLanguage: 'en-GB',
    isPartOf: { '@id': id.website },
    mainEntity: personSchema(site),
  };
}

export function professionalServiceSchema(site: Site) {
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': id.service,
    name: `${person.name}, Forensic Toxicology`,
    description: person.promise,
    url: absoluteUrl('/', site),
    image: personImage(site),
    provider: provider(site),
    areaServed: coverage(site),
    subjectOf: { '@type': 'WebPage', url: absoluteUrl(bath.path, site), name: bath.title },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service', '@id': `${absoluteUrl(s.href, site)}#service`,
          name: s.title, description: s.text, url: absoluteUrl(s.href, site),
        },
      })),
    },
  };
}

/** One service page (Expert Witness, Consultancy, Training). */
export function serviceSchema(
  s: { name: string; description: string; path: string; serviceType: string; audience?: string[]; offers?: string[] },
  site: Site,
) {
  const pageUrl = absoluteUrl(s.path, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: pageUrl,
    provider: provider(site),
    areaServed: coverage(site),
    ...(s.audience?.length
      ? { audience: s.audience.map((a) => ({ '@type': 'Audience', audienceType: a })) }
      : {}),
    ...(s.offers?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: s.name,
            itemListElement: s.offers.map((o) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: o },
            })),
          },
        }
      : {}),
  };
}

export function bathSchema(site: Site) {
  const page = absoluteUrl(bath.path, site);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': page + '#webpage',
    name: bath.title,
    description: bath.description,
    abstract: bath.intro,
    url: page,
    inLanguage: 'en-GB',
    isPartOf: { '@id': ids(site).website },
    spatialCoverage: bathCity(site),
    about: { ...provider(site), sameAs: sameAs(), contactPoint: enquiryPoint(site) },
    mainEntity: professionalServiceSchema(site),
    citation: [
      { '@type': 'WebPage', name: bath.hearing.source.label, url: bath.hearing.source.href },
      ...publications.filter((p) => p.doi && p.url && bath.topics[p.doi]).map((p) => ({
        '@type': 'ScholarlyArticle', name: p.title, url: p.url, datePublished: p.year,
      })),
    ],
    hasPart: bath.faqs.map((item) => ({
      '@type': 'Question', '@id': page + '#' + item.id, name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/** Generic page types: ContactPage, CollectionPage and others. */
export function webPageSchema(
  p: { type: 'WebPage' | 'ContactPage' | 'CollectionPage'; name: string; description: string; path: string; items?: { name: string; path: string }[] },
  site: Site,
) {
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@type': p.type,
    name: p.name,
    description: p.description,
    url: absoluteUrl(p.path, site),
    inLanguage: 'en-GB',
    isPartOf: { '@id': id.website },
    about: p.type === 'ContactPage' ? { ...provider(site), contactPoint: enquiryPoint(site) } : { '@id': id.person },
    ...(p.items?.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: p.items.map((it, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: it.name,
              url: absoluteUrl(it.path, site),
            })),
          },
        }
      : {}),
  };
}

export interface Crumb {
  label: string;
  href: string;
}

export function breadcrumbSchema(crumbs: Crumb[], site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absoluteUrl(c.href, site),
    })),
  };
}

const termId = (termIdValue: string, site: Site) => `${absoluteUrl('/glossary/', site)}#${termIdValue}`;

/** Glossary page: one DefinedTermSet with a DefinedTerm per entry. */
export function glossarySchema(site: Site) {
  const id = ids(site);
  const setId = `${absoluteUrl('/glossary/', site)}#glossary`;
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTermSet',
    '@id': setId,
    name: seo.pages.glossary.title,
    description: seo.pages.glossary.description,
    url: absoluteUrl('/glossary/', site),
    inLanguage: 'en-GB',
    isPartOf: { '@id': id.website },
    author: { '@id': id.person },
    hasDefinedTerm: glossary.map((g) => ({
      '@type': 'DefinedTerm',
      '@id': termId(g.id, site),
      name: g.term,
      ...(g.expansion ? { alternateName: g.expansion } : {}),
      description: g.definition,
      termCode: g.id,
      url: termId(g.id, site),
      inDefinedTermSet: { '@id': setId },
    })),
  };
}

export function faqSchema(items: { q: string; a: string; demo?: boolean }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.filter((f) => !f.demo).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(
  post: {
    title: string;
    description: string;
    date: Date;
    updated?: Date;
    path: string;
    tags?: string[];
    image?: string;
    wordCount?: number;
    keyPoints?: string[];
    /** Glossary term ids used in the article (linked as `mentions`). */
    terms?: string[];
  },
  site: Site,
) {
  const id = ids(site);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${absoluteUrl(post.path, site)}#article`,
    headline: post.title,
    description: post.description,
    ...(post.keyPoints?.length ? { abstract: post.keyPoints.join(' ') } : {}),
    ...(post.terms?.length ? { mentions: post.terms.map((t) => ({ '@id': termId(t, site) })) } : {}),
    about: post.tags?.map((t) => ({ '@type': 'Thing', name: t })),
    audience: { '@type': 'Audience', audienceType: 'Legal professionals' },
    copyrightHolder: { '@id': id.person },
    copyrightYear: post.date.getFullYear(),
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    mainEntityOfPage: absoluteUrl(post.path, site),
    image: post.image ?? ogImage(site),
    inLanguage: 'en-GB',
    ...(post.tags?.length ? { keywords: post.tags.join(', '), articleSection: post.tags[0] } : {}),
    ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    isPartOf: { '@id': id.website },
    author: {
      '@type': 'Person',
      '@id': id.person,
      name: person.name,
      url: absoluteUrl('/about/', site),
      jobTitle: person.jobTitle,
    },
    publisher: { '@id': id.person },
  };
}

// Reference material has no implied author byline or review date.
export function guideSchema(guide: Guide, servicePath: string, site: Site) {
  const page = absoluteUrl(guidePath(guide), site);
  return {
    ...webPageSchema({ type: 'WebPage', name: guide.question, description: guide.description, path: guidePath(guide) }, site),
    '@id': page + '#webpage',
    abstract: guide.answer,
    about: {
      '@type': 'Service', '@id': absoluteUrl(servicePath, site) + '#service',
      name: services.find((s) => s.href === servicePath)?.title,
      url: absoluteUrl(servicePath, site), provider: provider(site),
    },
    mentions: guide.terms.map((id) => ({ '@id': termId(id, site) })),
    citation: guide.sources.map((key) => ({
      '@type': 'CreativeWork',
      name: guideSources[key].label,
      url: absoluteUrl(guideSources[key].href, site),
    })),
    isPartOf: { '@type': 'CollectionPage', url: absoluteUrl('/guides/', site), isPartOf: { '@id': ids(site).website } },
  };
}

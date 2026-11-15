/**
 * JSON-LD structured data builders (Person, ProfessionalService,
 * BreadcrumbList, Article, FAQPage). All data comes from site.ts.
 */
import { contact, credentials, education, memberships, person, profiles, publications, services } from '../content/site';
import { absoluteUrl } from './utils';

type Site = URL | undefined;

export function personSchema(site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${absoluteUrl('/', site)}#person`,
    name: person.name,
    givenName: 'Salah',
    familyName: 'Breidi',
    honorificPrefix: 'Dr',
    honorificSuffix: person.postNominals,
    jobTitle: person.jobTitle,
    description: person.promise,
    url: absoluteUrl('/about/', site),
    image: absoluteUrl('images/og-image.png', site),
    ...(contact.emailIsDemo ? {} : { email: `mailto:${contact.email}` }),
    // All filled-in profile links (LinkedIn, ORCID, Google Scholar, …)
    sameAs: [...new Set([contact.linkedin, ...profiles.map((p) => p.url).filter(Boolean)])],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bath',
      addressCountry: 'GB',
    },
    alumniOf: education
      .filter((e) => e.institution)
      .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.institution })),
    hasCredential: credentials.map((c) => ({
      '@type': 'EducationalOccupationalCredential',
      name: c.name,
    })),
    memberOf: memberships.map((m) => ({ '@type': 'Organization', name: m.name })),
    ...(publications.length
      ? {
          // Confirmed publications only (site.ts → publications)
          subjectOf: publications.map((p) => ({
            '@type': p.type === 'PhD thesis' ? 'Thesis' : 'ScholarlyArticle',
            name: p.title,
            datePublished: p.year,
            ...(p.url ? { url: p.url } : {}),
            ...(p.venue ? { publisher: { '@type': 'Organization', name: p.venue } } : {}),
          })),
        }
      : {}),
    knowsAbout: [
      'Forensic toxicology',
      'Expert witness evidence',
      'Hair drug and alcohol testing',
      'LC-MS/MS',
      'GC-MS',
      'ISO 15189',
      'ISO 22870',
      'Laboratory quality management',
    ],
  };
}

export function professionalServiceSchema(site: Site) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${absoluteUrl('/', site)}#service`,
    name: `${person.name} – Forensic Toxicology`,
    description: person.promise,
    url: absoluteUrl('/', site),
    image: absoluteUrl('images/og-image.png', site),
    ...(contact.emailIsDemo ? {} : { email: contact.email }),
    founder: { '@id': `${absoluteUrl('/', site)}#person` },
    areaServed: [{ '@type': 'Country', name: 'United Kingdom' }, 'International'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bath',
      addressRegion: 'Somerset',
      addressCountry: 'GB',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Services',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.text,
          url: absoluteUrl(s.href, site),
        },
      })),
    },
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

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(
  post: { title: string; description: string; date: Date; updated?: Date; path: string },
  site: Site,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    mainEntityOfPage: absoluteUrl(post.path, site),
    image: absoluteUrl('images/og-image.png', site),
    inLanguage: 'en-GB',
    author: {
      '@type': 'Person',
      '@id': `${absoluteUrl('/', site)}#person`,
      name: person.name,
      url: absoluteUrl('/about/', site),
    },
    publisher: { '@id': `${absoluteUrl('/', site)}#person` },
  };
}

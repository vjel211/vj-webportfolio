import { certifications, education, experiences, personalInfo, skillCategories } from './constants';

export const SITE_ORIGIN = 'https://vonjoefrey.com';

export interface PageMeta {
  title: string;
  description: string;
}

const homeDescription =
  'Portfolio of Von Joefrey Orpia, an application support engineer working in IT since 2015, focused on Google Cloud Platform (GCP) support and Google Cloud certified in Gemini Enterprise agent development and deployment.';

export const routeMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Von Joefrey Orpia (Von Orpia) | Application Support Engineer, GCP',
    description: homeDescription,
  },
  '/resume': {
    title: 'Resume | Von Joefrey Orpia',
    description:
      'Concise resume of Von Joefrey Orpia: application support, GCP billing and access, and Gemini Enterprise agent development and deployment.',
  },
  '/cv': {
    title: 'Curriculum Vitae | Von Joefrey Orpia',
    description:
      'Full curriculum vitae of Von Joefrey Orpia, covering enterprise application support, GCP, e-commerce platform support, and ATM systems since 2015.',
  },
};

export const notFoundMeta: PageMeta = {
  title: 'Page not found | Von Joefrey Orpia',
  description: 'This address does not match a page in the portfolio.',
};

/** True for paths that are real pages; anything else renders the not-found page. */
export const isKnownRoute = (pathname: string): boolean => pathname in routeMeta;

export const metaFor = (pathname: string): PageMeta => routeMeta[pathname] ?? notFoundMeta;

const personId = `${SITE_ORIGIN}/#person`;
const websiteId = `${SITE_ORIGIN}/#website`;

const currentEmployer = experiences.find(exp => exp.endDate === null);

const person = {
  '@type': 'Person',
  '@id': personId,
  name: personalInfo.name,
  alternateName: ['Von Orpia', 'Von Joefrey', 'VJ Orpia'],
  jobTitle: 'Application Support Engineer',
  url: `${SITE_ORIGIN}/`,
  image: `${SITE_ORIGIN}/og-image.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Taguig City', addressCountry: 'PH' },
  sameAs: [personalInfo.linkedin, personalInfo.github],
  ...(currentEmployer && { worksFor: { '@type': 'Organization', name: currentEmployer.company } }),
  affiliation: education.map(item => ({ '@type': 'CollegeOrUniversity', name: item.institution })),
  knowsAbout: [
    'Google Cloud Platform',
    ...(skillCategories.find(c => c.title.startsWith('AI Agents'))?.resumeSkills ?? []),
  ],
  hasCredential: certifications
    .filter(c => c.issuer === 'Google Cloud')
    .map(c => ({
      '@type': 'EducationalOccupationalCredential',
      name: `${c.issuer} ${c.level.replace(/ \(.*\)$/, '')}: ${c.name}`,
      recognizedBy: { '@type': 'Organization', name: c.issuer },
    })),
};

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  url: `${SITE_ORIGIN}/`,
  name: 'Von Joefrey Orpia',
  alternateName: ['Von Orpia', 'VJ Orpia', 'vonjoefrey.com'],
  publisher: { '@id': personId },
  inLanguage: 'en',
};

/**
 * schema.org graph for a page: the site, the person, and the page itself
 * (a ProfilePage for the homepage, a WebPage about the person for the documents).
 */
export const structuredData = (pathname: string) => {
  const url = `${SITE_ORIGIN}${pathname}`;
  const meta = metaFor(pathname);
  const page = {
    '@type': pathname === '/' ? 'ProfilePage' : 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: meta.title,
    description: meta.description,
    isPartOf: { '@id': websiteId },
    ...(pathname === '/' ? { mainEntity: { '@id': personId } } : { about: { '@id': personId } }),
    inLanguage: 'en',
  };
  return { '@context': 'https://schema.org', '@graph': [website, person, page] };
};

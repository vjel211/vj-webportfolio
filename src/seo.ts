import { certifications, personalInfo, skillCategories } from './constants';

export const SITE_ORIGIN = 'https://vonjoefrey.com';

export interface PageMeta {
  title: string;
  description: string;
}

const homeDescription =
  'Portfolio of Von Joefrey Orpia, an application support engineer working in IT since 2015, focused on Google Cloud Platform (GCP) support and Google Cloud certified in Gemini Enterprise agent development and deployment.';

export const routeMeta: Record<string, PageMeta> = {
  '/': {
    title: `Von Orpia | ${personalInfo.title}`,
    description: homeDescription,
  },
  '/resume': {
    title: 'Resume | Von Orpia',
    description: 'Concise resume of Von Joefrey Orpia: application support, GCP billing and access, and Gemini Enterprise agent development and deployment.',
  },
  '/cv': {
    title: 'Curriculum Vitae | Von Orpia',
    description: 'Full curriculum vitae of Von Joefrey Orpia, covering enterprise application support, GCP, e-commerce platform support, and ATM systems since 2015.',
  },
};

export const notFoundMeta: PageMeta = {
  title: 'Page not found | Von Orpia',
  description: 'This address does not match a page in the portfolio.',
};

export const metaFor = (pathname: string): PageMeta => routeMeta[pathname] ?? notFoundMeta;

/** schema.org Person data, rendered as JSON-LD into each pre-rendered page. */
export const personJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  alternateName: ['Von Orpia', 'Von Joefrey', 'VJ Orpia'],
  jobTitle: 'Application Support Engineer',
  url: `${SITE_ORIGIN}/`,
  image: `${SITE_ORIGIN}/og-image.jpg`,
  address: { '@type': 'PostalAddress', addressLocality: 'Taguig City', addressCountry: 'PH' },
  sameAs: [personalInfo.linkedin, personalInfo.github],
  knowsAbout: ['Google Cloud Platform', ...skillCategories.find(c => c.title.startsWith('AI Agents'))?.resumeSkills ?? []],
  hasCredential: certifications
    .filter(c => c.issuer === 'Google Cloud')
    .map(c => ({
      '@type': 'EducationalOccupationalCredential',
      name: `${c.issuer} ${c.level.replace(/ \(.*\)$/, '')}: ${c.name}`,
      recognizedBy: { '@type': 'Organization', name: c.issuer },
    })),
});

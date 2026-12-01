// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { render, metaFor, structuredData } from './entry-server';
import { certifications } from './constants';
import { notFoundMeta } from './seo';

describe('Pre-rendering', () => {
  it('renders the full homepage, including every certification', async () => {
    const html = await render('/');
    expect(html).toContain('Von Joefrey Orpia');
    expect(html).toContain('id="contact"');
    certifications.forEach(cert => expect(html).toContain(cert.name));
  });
  it('waits for lazy routes so the resume and CV are complete', async () => {
    const resume = await render('/resume');
    expect(resume).toContain('Professional experience');
    expect(resume).not.toContain('Loading page');
    expect(await render('/cv')).toContain('Professional summary');
  });
  it('renders the not-found page with its own metadata', async () => {
    expect(await render('/missing')).toContain('Page not found');
    expect(metaFor('/missing').title).toBe(notFoundMeta.title);
  });
  it('describes the site, person and page as one structured-data graph', () => {
    const graph = structuredData('/')['@graph'];
    expect(graph.map(node => node['@type'])).toEqual(['WebSite', 'Person', 'ProfilePage']);
    const person = graph[1] as { hasCredential: { name: string }[]; alternateName: string[] };
    const googleCerts = certifications.filter(c => c.issuer === 'Google Cloud');
    expect(person.hasCredential).toHaveLength(googleCerts.length);
    googleCerts.forEach(cert => expect(person.hasCredential.some(c => c.name.endsWith(cert.name))).toBe(true));
    expect(person.alternateName).toContain('VJ Orpia');
    expect(structuredData('/resume')['@graph'][2]['@type']).toBe('WebPage');
  });
});

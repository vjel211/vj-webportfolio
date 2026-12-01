// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { render, metaFor, personJsonLd } from './entry-server';
import { certifications } from './constants';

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
    expect(metaFor('/missing').title).toBe('Page not found | Von Orpia');
  });
  it('lists the Google Cloud credentials in structured data', () => {
    const names = personJsonLd().hasCredential.map(c => c.name);
    expect(names).toEqual([
      'Google Cloud Certified Partner Specialist: Gemini Enterprise Agent Development',
      'Google Cloud Certified Partner Specialist: Gemini Enterprise Deployment',
    ]);
  });
});

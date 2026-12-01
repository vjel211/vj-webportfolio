// Verifies the built site in dist/ before it can be deployed: per-page metadata, structured data,
// 404 handling, sitemap and icons. Runs at the end of `npm run build`; any failure fails the build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { JSDOM } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { metaFor, SITE_ORIGIN } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const failures = [];
const check = (condition, message) => {
  if (!condition) failures.push(message);
};
const load = file => new JSDOM(fs.readFileSync(path.join(dist, file), 'utf8')).window.document;
const attr = (doc, selector, name) => doc.querySelector(selector)?.getAttribute(name);

for (const [url, file] of [
  ['/', 'index.html'],
  ['/resume', 'resume.html'],
  ['/cv', 'cv.html'],
]) {
  const doc = load(file);
  const meta = metaFor(url);
  const canonical = `${SITE_ORIGIN}${url}`;
  check(doc.title === meta.title, `${file}: title is "${doc.title}", expected "${meta.title}"`);
  check(attr(doc, 'meta[name="description"]', 'content') === meta.description, `${file}: wrong meta description`);
  check(attr(doc, 'link[rel="canonical"]', 'href') === canonical, `${file}: canonical is not ${canonical}`);
  check(attr(doc, 'meta[property="og:url"]', 'content') === canonical, `${file}: og:url is not ${canonical}`);
  check(attr(doc, 'meta[property="og:title"]', 'content') === meta.title, `${file}: og:title does not match title`);
  check(!doc.querySelector('meta[name="robots"]'), `${file}: indexable page must not have a robots meta tag`);
  check(doc.querySelectorAll('h1').length === 1, `${file}: expected exactly one <h1>`);
  check(doc.getElementById('root')?.childElementCount > 0, `${file}: root element is empty (not pre-rendered)`);
  check(
    !/opacity:\s*0/.test(doc.getElementById('root')?.innerHTML ?? ''),
    `${file}: content is hidden until JavaScript runs`,
  );
  check(doc.querySelector('head > style'), `${file}: main CSS should be inlined in <head>`);
  check(
    ![...doc.querySelectorAll('link[rel="stylesheet"]')].some(link => /\/assets\/index-/.test(link.href)),
    `${file}: links the main stylesheet even though it is inlined`,
  );
  check(doc.querySelector('link[rel="preload"][as="font"]'), `${file}: font preload missing`);
  const ld = doc.querySelector('script[type="application/ld+json"]');
  try {
    const graph = JSON.parse(ld?.textContent ?? '')['@graph'];
    check(Array.isArray(graph) && graph.some(node => node['@type'] === 'Person'), `${file}: JSON-LD has no Person`);
  } catch {
    failures.push(`${file}: missing or invalid JSON-LD`);
  }
}

const notFound = load('404.html');
check(attr(notFound, 'meta[name="robots"]', 'content') === 'noindex', '404.html: must be noindex');
check(!notFound.querySelector('link[rel="canonical"]'), '404.html: must not have a canonical URL');
check(!notFound.querySelector('script[type="application/ld+json"]'), '404.html: must not have structured data');

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
for (const url of ['/', '/resume', '/cv']) {
  check(sitemap.includes(`<loc>${SITE_ORIGIN}${url}</loc>`), `sitemap.xml: missing ${url}`);
}
check(!sitemap.includes('/404'), 'sitemap.xml: must not list the 404 page');

for (const file of [
  'favicon.ico',
  'favicon.svg',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og-image.jpg',
]) {
  check(fs.existsSync(path.join(dist, file)), `missing dist/${file}`);
}

if (failures.length) {
  console.error(`verify-dist: ${failures.length} problem(s):\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}
console.log('verify-dist: all pages, metadata, sitemap and icons look correct');
// Safeguard: exit explicitly in case the imported SSR bundle leaves an idle handle open.
process.exit(0);

// Pre-renders each route into static HTML after `vite build` and the SSR build.
// Output: dist/index.html, dist/resume.html, dist/cv.html, dist/404.html (Firebase cleanUrls serves /resume, /cv).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, metaFor, personJsonLd, SITE_ORIGIN } = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'));

const pages = [
  { url: '/', file: 'index.html' },
  { url: '/resume', file: 'resume.html', lazyEntry: 'src/components/Resume.tsx' },
  { url: '/cv', file: 'cv.html', lazyEntry: 'src/components/CV.tsx' },
  { url: '/404', file: '404.html', notFound: true },
];

const escapeAttr = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Collects the CSS and JS a lazily loaded route needs, so its first paint is styled. */
function lazyAssets(key, seen = new Set()) {
  if (seen.has(key) || !manifest[key]) return { css: [], js: [] };
  seen.add(key);
  const entry = manifest[key];
  const result = { css: [...(entry.css ?? [])], js: [entry.file] };
  for (const child of entry.imports ?? []) {
    const nested = lazyAssets(child, seen);
    result.css.push(...nested.css);
    result.js.push(...nested.js);
  }
  return result;
}

function replaceOrFail(html, pattern, replacement, label) {
  const found = typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html);
  if (!found) throw new Error(`prerender: could not find ${label} in index.html`);
  return html.replace(pattern, replacement);
}

const jsonLd = JSON.stringify(personJsonLd()).replace(/</g, '\\u003c');

for (const page of pages) {
  const meta = metaFor(page.notFound ? '/__not-found__' : page.url);
  const canonical = `${SITE_ORIGIN}${page.url}`;
  const appHtml = await render(page.url);
  let html = template;

  html = replaceOrFail(html, /<title>[^<]*<\/title>/, `<title>${escapeText(meta.title)}</title>`, 'title');
  html = replaceOrFail(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${escapeAttr(meta.description)}$2`, 'description');
  for (const property of ['og:title', 'twitter:title']) {
    html = replaceOrFail(html, new RegExp(`(<meta (?:property|name)="${property}" content=")[^"]*(")`), `$1${escapeAttr(meta.title)}$2`, property);
  }
  for (const property of ['og:description', 'twitter:description']) {
    html = replaceOrFail(html, new RegExp(`(<meta (?:property|name)="${property}"\\s+content=")[^"]*(")`), `$1${escapeAttr(meta.description)}$2`, property);
  }

  let head = '';
  if (page.notFound) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, '').replace(/\s*<meta (?:property|name)="(?:og|twitter):url"[^>]*>/g, '');
    head += '  <meta name="robots" content="noindex" />\n';
  } else {
    html = replaceOrFail(html, /(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`, 'canonical');
    html = html.replace(/(<meta (?:property|name)="(?:og|twitter):url" content=")[^"]*(")/g, `$1${canonical}$2`);
    head += `  <script type="application/ld+json">${jsonLd}</script>\n`;
  }
  if (page.lazyEntry) {
    const notInTemplate = file => !template.includes(`/${file}`);
    const { css, js } = lazyAssets(page.lazyEntry);
    head += [...new Set(css)].filter(notInTemplate).map(file => `  <link rel="stylesheet" crossorigin href="/${file}" />\n`).join('');
    head += [...new Set(js)].filter(notInTemplate).map(file => `  <link rel="modulepreload" crossorigin href="/${file}" />\n`).join('');
  }
  html = replaceOrFail(html, '</head>', `${head}</head>`, '</head>');
  html = replaceOrFail(html, '<div id="root"></div>', `<div id="root">${appHtml}</div>`, 'root element');

  fs.writeFileSync(path.join(dist, page.file), html);
  console.log(`prerendered ${page.url.padEnd(8)} → dist/${page.file} (${(html.length / 1024).toFixed(1)} kB)`);
}

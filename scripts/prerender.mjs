// Pre-renders each route into static HTML after `vite build` and the SSR build.
// Output: dist/index.html, resume.html, cv.html, 404.html and sitemap.xml (Firebase cleanUrls serves /resume, /cv).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, metaFor, structuredData, SITE_ORIGIN } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

// Vite's original output, kept to know which assets every page already loads; `template` is the edited copy.
const viteHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
let template = viteHtml;
const manifest = JSON.parse(fs.readFileSync(path.join(dist, '.vite', 'manifest.json'), 'utf8'));
const buildDate = new Date().toISOString().slice(0, 10);

const pages = [
  { url: '/', file: 'index.html' },
  { url: '/resume', file: 'resume.html', lazyEntry: 'src/components/Resume.tsx' },
  { url: '/cv', file: 'cv.html', lazyEntry: 'src/components/CV.tsx' },
  { url: '/404', file: '404.html', notFound: true },
];

const escapeAttr = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const escapeText = value => value.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Matches a whole <tag ...> whose `attr` equals `value`, whatever the attribute order or whitespace. */
const tagPattern = (tag, attr, value, flags = '') =>
  new RegExp(`<${tag}\\b[^>]*\\b${attr}\\s*=\\s*"${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"[^>]*>`, flags);

/** Sets one attribute on exactly one matching tag; throws if the tag is missing so a template change can't fail silently. */
function setAttr(html, tag, matchAttr, matchValue, attr, newValue) {
  const pattern = tagPattern(tag, matchAttr, matchValue);
  if (!pattern.test(html)) throw new Error(`prerender: <${tag} ${matchAttr}="${matchValue}"> not found in index.html`);
  return html.replace(pattern, element => {
    const attrPattern = new RegExp(`(\\b${attr}\\s*=\\s*")[^"]*(")`);
    if (!attrPattern.test(element))
      throw new Error(`prerender: ${attr} missing on <${tag} ${matchAttr}="${matchValue}">`);
    return element.replace(attrPattern, (_, open, close) => `${open}${escapeAttr(newValue)}${close}`);
  });
}

/** Removes every matching tag; throws if none were present. */
function removeTag(html, tag, matchAttr, matchValue) {
  const pattern = tagPattern(tag, matchAttr, matchValue, 'g');
  if (!pattern.test(html)) throw new Error(`prerender: <${tag} ${matchAttr}="${matchValue}"> not found in index.html`);
  return html.replace(new RegExp(`\\s*${pattern.source}`, 'g'), () => '');
}

function insertOrFail(html, marker, replacement, label) {
  if (!html.includes(marker)) throw new Error(`prerender: could not find ${label} in index.html`);
  return html.replace(marker, () => replacement);
}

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

// Preload the self-hosted font subset, which every page uses for its first paint.
const fontFile = fs.readdirSync(path.join(dist, 'assets')).find(file => /^inter-latin-subset.*\.woff2$/.test(file));
if (!fontFile) throw new Error('prerender: font subset not found in dist/assets');
const fontPreload = `<link rel="preload" href="/assets/${fontFile}" as="font" type="font/woff2" crossorigin />`;

// Inline the main stylesheet (~5 kB compressed) so the first paint needs no extra round trip, then preload the font
// and give the module script low priority: nothing in the first paint needs JavaScript.
const stylesheetTag = template.match(/<link\b[^>]*rel="stylesheet"[^>]*href="\/(assets\/index-[^"]+\.css)"[^>]*>/);
if (!stylesheetTag) throw new Error('prerender: main stylesheet <link> not found in index.html');
const mainCss = fs.readFileSync(path.join(dist, stylesheetTag[1]), 'utf8').replace(/<\/style/gi, '<\\/style');
const moduleScript = template.match(/<script\b[^>]*type="module"[^>]*>/);
if (!moduleScript) throw new Error('prerender: module <script> not found in index.html');
template = template
  .replace(stylesheetTag[0], () => `<style>${mainCss}</style>`)
  .replace(
    moduleScript[0],
    () => `${fontPreload}\n    ${moduleScript[0].replace('<script', '<script fetchpriority="low"')}`,
  );

for (const page of pages) {
  const meta = metaFor(page.notFound ? '/__not-found__' : page.url);
  const canonical = `${SITE_ORIGIN}${page.url}`;
  const appHtml = await render(page.url);
  let html = template;

  if (!/<title>[^<]*<\/title>/.test(html)) throw new Error('prerender: <title> not found in index.html');
  html = html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeText(meta.title)}</title>`);
  html = setAttr(html, 'meta', 'name', 'description', 'content', meta.description);
  html = setAttr(html, 'meta', 'property', 'og:title', 'content', meta.title);
  html = setAttr(html, 'meta', 'name', 'twitter:title', 'content', meta.title);
  html = setAttr(html, 'meta', 'property', 'og:description', 'content', meta.description);
  html = setAttr(html, 'meta', 'name', 'twitter:description', 'content', meta.description);

  let head = '';
  if (page.notFound) {
    html = removeTag(html, 'link', 'rel', 'canonical');
    html = removeTag(html, 'meta', 'property', 'og:url');
    html = removeTag(html, 'meta', 'name', 'twitter:url');
    head += '  <meta name="robots" content="noindex" />\n';
  } else {
    html = setAttr(html, 'link', 'rel', 'canonical', 'href', canonical);
    html = setAttr(html, 'meta', 'property', 'og:url', 'content', canonical);
    html = setAttr(html, 'meta', 'name', 'twitter:url', 'content', canonical);
    if (page.url === '/') {
      // The homepage is a personal profile; Open Graph has a dedicated type for that.
      html = setAttr(html, 'meta', 'property', 'og:type', 'content', 'profile');
      head += '  <meta property="profile:first_name" content="Von Joefrey" />\n';
      head += '  <meta property="profile:last_name" content="Orpia" />\n';
    }
    const jsonLd = JSON.stringify(structuredData(page.url, buildDate)).replace(/</g, '\\u003c');
    head += `  <script type="application/ld+json">${jsonLd}</script>\n`;
  }
  if (page.lazyEntry) {
    const notInTemplate = file => !viteHtml.includes(`/${file}`);
    const { css, js } = lazyAssets(page.lazyEntry);
    head += [...new Set(css)]
      .filter(notInTemplate)
      .map(file => `  <link rel="stylesheet" crossorigin href="/${file}" />\n`)
      .join('');
    head += [...new Set(js)]
      .filter(notInTemplate)
      .map(file => `  <link rel="modulepreload" crossorigin href="/${file}" />\n`)
      .join('');
  }
  html = insertOrFail(html, '</head>', `${head}</head>`, '</head>');
  html = insertOrFail(html, '<div id="root"></div>', `<div id="root">${appHtml}</div>`, 'root element');

  fs.writeFileSync(path.join(dist, page.file), html);
  console.log(`prerendered ${page.url.padEnd(8)} → dist/${page.file} (${(html.length / 1024).toFixed(1)} kB)`);
}

// The sitemap lists every indexable page, dated by this build.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter(page => !page.notFound)
  .map(page => `  <url>\n    <loc>${SITE_ORIGIN}${page.url}</loc>\n    <lastmod>${buildDate}</lastmod>\n  </url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log(`wrote dist/sitemap.xml (${pages.length - 1} pages, lastmod ${buildDate})`);

// Safeguard: exit once all files are written (React 19's renderToReadableStream once left Node running; prerender does not).
process.exit(0);

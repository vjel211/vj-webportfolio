# Von Orpia — portfolio

React and TypeScript portfolio, with a concise resume and a full CV. Vite produces static files for Firebase Hosting; this repository has no backend, database, or private API.

## Local development

Use Node.js 22 (`nvm use` if available).

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open http://127.0.0.1:5173. Routes: `/`, `/resume`, `/cv`. Homepage links use `/#section` URLs, including from other routes. Unknown routes show a recovery page.

## Validation

```sh
npm run check
npm audit
```

`check` runs ESLint, Vitest regression tests, the referenced TypeScript projects, and a production build. Native dialog focus trapping, responsive layout, browser history, reduced motion, and print pagination also require browser verification. Test at 375, 768, 1100, 1280, and 1440px widths.

Print both document routes using the toolbar. Choose A4, default scale, and disable browser headers/footers when saving PDFs. Documents use a single reading order and readable print text, without claiming universal ATS compatibility. The CV preserves all content when printed; the resume uses explicitly curated summaries. Multiple pages are allowed rather than shrinking text to force one page.

## Content

Edit `src/constants/index.ts` for professional content. Experience summaries are explicit `resumeBullets`, not position-based slices. Keep role dates, project status, and education current. Do not add performance figures without supporting evidence. Project cards currently describe known scope; public case-study evidence has not been supplied.

Site origin is `https://vonjoefrey.com` (registered at Cloudflare; the Firebase default `https://vj-webportfolio.web.app` still serves the same site, and canonical tags point to the .com). If changing domain, update `index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/seo.ts`, and `scripts/og-image.html` together. Page titles and descriptions live in `src/seo.ts`; certifications in `src/constants/index.ts` also feed the structured data. No environment variables are required. Public browser code must never contain private credentials.

## Share image

`public/og-image.jpg` (1200×630) is generated from `scripts/og-image.html`. After editing it, regenerate with:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 --window-size=1200,630 --screenshot=og.png "file://$PWD/scripts/og-image.html"
sips -s format jpeg -s formatOptions 85 og.png --out public/og-image.jpg && rm og.png
```

## Deployment

`npm run build` makes the client build, an SSR build of `src/entry-server.tsx` (into `dist-ssr/`), then runs `scripts/prerender.mjs`, which writes fully rendered `index.html`, `resume.html`, `cv.html`, and `404.html` into `dist/` with per-page metadata and JSON-LD. The browser hydrates that HTML. Firebase serves `dist/` with clean URLs (`/resume` → `resume.html`); unknown paths get `404.html` with a real 404 status, so there is no catch-all rewrite. `firebase.json` also sets caching and security headers, including a Content-Security-Policy: add any new third-party domain (analytics, embeds, external images) there. GitHub workflows install dependencies with `npm ci` and run all checks before preview/live deployment. Live deployment is triggered by a push to `main`; PR previews are limited to same-repository branches. This local repair work does not deploy anything.

## Architecture

- Native links and a modal HTML dialog provide navigation and keyboard support.
- Homepage sections: Hero, Certifications, Projects, Experience, Skills, About, Contact. Shared styles (`.card`, `.chip`, `.btn`, `.section-title`, `.eyebrow`) are in `src/index.css`; icons come from Heroicons via `src/components/Icon.tsx`.
- Inter is self-hosted as a subset (`src/assets/fonts/inter-latin-subset.woff2`, regenerate with `scripts/subset-font.sh`). The main CSS is inlined into each pre-rendered page and the font is preloaded; `scripts/verify-dist.mjs` checks both.
- Routes live in `src/AppRoutes.tsx`, shared by `BrowserRouter` (browser) and `StaticRouter` (pre-rendering).
- Resume and CV are lazy-loaded and share `CareerDocument` plus scoped print styles.
- Reduced-motion preferences apply to Framer Motion and CSS.
- Hosting configuration and content remain intentionally simple for a static portfolio.

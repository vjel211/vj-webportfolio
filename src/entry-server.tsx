import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';

export { metaFor, structuredData, SITE_ORIGIN } from './seo';

/** Renders a route to static HTML; React's prerender waits for every lazy route, so the output is the full page. */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  return new Response(prelude).text();
}

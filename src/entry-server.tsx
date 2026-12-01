import { renderToReadableStream } from 'react-dom/server.browser';
import { StaticRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';

export { metaFor, structuredData, SITE_ORIGIN } from './seo';

/** Renders a route to HTML after every lazy route has resolved, so the output contains the full page. */
export async function render(url: string): Promise<string> {
  const stream = await renderToReadableStream(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>,
  );
  await stream.allReady;
  return new Response(stream).text();
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { isKnownRoute, metaFor, SITE_ORIGIN } from '../seo';

/**
 * Keeps the canonical and robots tags right after client-side navigation:
 * real pages get a canonical URL; unknown paths get noindex and no canonical.
 */
function syncIndexingTags(pathname: string) {
  const head = document.head;
  let canonical = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  let robots = head.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (isKnownRoute(pathname)) {
    robots?.remove();
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      head.appendChild(canonical);
    }
    canonical.href = `${SITE_ORIGIN}${pathname}`;
  } else {
    canonical?.remove();
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      head.appendChild(robots);
    }
    robots.content = 'noindex';
  }
}

const RouteEffects = () => {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const meta = metaFor(pathname);
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    syncIndexingTags(pathname);
    // Native anchors remain usable, including when returning from another route.
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    const frame = requestAnimationFrame(() => {
      let id: string;
      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
        target.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);
  return null;
};
export default RouteEffects;

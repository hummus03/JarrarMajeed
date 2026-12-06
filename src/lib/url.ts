import { site } from '../site.config';

/** Path inside the site, respecting Astro's `base` (e.g. when hosted under /repo-name/). */
export const u = (path: string) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
};

/** Absolute URL on the site's domain (for og:image, canonical, sitemap). */
export const abs = (path: string) => `${site.url.replace(/\/$/, '')}${u(path)}`;

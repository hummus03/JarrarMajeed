import type { APIRoute } from 'astro';
import { projects } from '../data/projects';
import { abs } from '../lib/url';

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const paths = ['/', ...projects.map((p) => `/projects/${p.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${abs(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

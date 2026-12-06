import type { APIRoute } from 'astro';
import { site } from '../site.config';

export const faviconSvg = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="14" fill="#2b55c9"/>
<text x="32" y="42" text-anchor="middle" font-family="DM Sans, Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="#fff">${site.initials.slice(0, 2)}</text>
</svg>`;

export const GET: APIRoute = () =>
  new Response(faviconSvg(), { headers: { 'Content-Type': 'image/svg+xml' } });

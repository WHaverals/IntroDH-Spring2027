import type { APIRoute } from 'astro';

import { BASE } from '@/consts';

export const GET: APIRoute = () => {
  const sitemapURL = new URL(`${BASE}/sitemap-index.xml`, import.meta.env.SITE);

  return new Response(['User-agent: *', 'Allow: /', `Sitemap: ${sitemapURL.href}`].join('\n'));
};

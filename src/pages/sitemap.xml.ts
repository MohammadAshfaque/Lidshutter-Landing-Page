// The list of pages for search engines (and AI crawlers). Pages that shouldn't be found (/thanks, /api) are left out.

import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { latestPostDate, posts } from '../data/posts';

// lastmod: the date the page's content last changed (YYYY-MM-DD). Update it when you edit a page that isn't a blog post;
// blog posts take theirs from src/data/posts.ts.
const pages = [
  { path: '/', lastmod: '2027-01-01' },
  { path: '/about', lastmod: '2027-01-01' },
  { path: '/changelog', lastmod: '2026-10-08' },
  { path: '/blog', lastmod: latestPostDate },
  ...Object.values(posts).map((p) => ({ path: p.path, lastmod: p.modified })),
  { path: '/tools/macbook-speaker-test', lastmod: '2027-01-02' },
  { path: '/support', lastmod: '2026-10-08' },
  { path: '/privacy', lastmod: '2026-10-07' },
  { path: '/terms', lastmod: '2026-10-07' },
  { path: '/refund', lastmod: '2026-10-07' },
];

export const GET: APIRoute = () => {
  const urls = pages
    .map(
      (p) =>
        `  <url>\n    <loc>${new URL(p.path, site.url).href}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n  </url>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};

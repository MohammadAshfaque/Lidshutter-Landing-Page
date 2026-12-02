// The Data Analytics tracker, served from lidshutter.com itself. Ad blockers block third-party analytics hosts; a first-party
// script on the site's own domain loads for those visitors too, so their visits and purchases keep their source.
import type { APIRoute } from 'astro';

export const prerender = false;

const ORIGIN = 'https://data-analytics.mohammadashfaque18.workers.dev';

export const GET: APIRoute = async () => {
  const res = await fetch(`${ORIGIN}/js/script.js`);
  return new Response(await res.text(), {
    status: res.status,
    headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
  });
};

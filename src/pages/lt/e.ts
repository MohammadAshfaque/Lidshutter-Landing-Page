// Forwards the tracker's events to Data Analytics from lidshutter.com, so ad blockers don't drop them. Data Analytics would
// otherwise see Vercel's address, so the visitor's own IP, browser and location (from Vercel's headers) go along, signed
// with DA_PROXY_TOKEN, which must match the PROXY_TOKEN secret on the Data Analytics worker.
//   DA_PROXY_TOKEN   shared secret (Vercel → Project → Settings → Environment Variables)
import type { APIRoute } from 'astro';

export const prerender = false;

const ORIGIN = 'https://data-analytics.mohammadashfaque18.workers.dev';
const env = (name: string) => process.env[name] ?? (import.meta.env as Record<string, string | undefined>)[name];
const header = (request: Request, name: string) => {
  const v = request.headers.get(name);
  try { return v ? decodeURIComponent(v) : undefined; } catch { return v ?? undefined; }
};

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const headers: Record<string, string> = { 'Content-Type': 'text/plain', 'User-Agent': request.headers.get('user-agent') ?? '' };
  const token = env('DA_PROXY_TOKEN');
  if (token) {
    const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? clientAddress ?? '';
    const lat = header(request, 'x-vercel-ip-latitude'), lon = header(request, 'x-vercel-ip-longitude');
    headers['x-da-proxy'] = token;
    headers['x-da-ip'] = ip;
    headers['x-da-ua'] = request.headers.get('user-agent') ?? '';
    headers['x-da-geo'] = JSON.stringify({
      country: header(request, 'x-vercel-ip-country'), city: header(request, 'x-vercel-ip-city'),
      latitude: lat ? Number(lat) : undefined, longitude: lon ? Number(lon) : undefined,
    });
  }
  const res = await fetch(`${ORIGIN}/collect`, { method: 'POST', headers, body: await request.text() });
  return new Response(null, { status: res.status === 404 ? 404 : 202, headers: { 'Cache-Control': 'no-store' } });
};

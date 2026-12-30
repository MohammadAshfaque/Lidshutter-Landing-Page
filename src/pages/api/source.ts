// "Where did you first hear about LidShutter?" from the thanks page after a purchase. Emails the answer to
// site.supportEmail through Resend, with the same settings as /api/feedback (RESEND_API_KEY, FEEDBACK_FROM).
// Only a paid checkout can send one, once, so nobody can fill the inbox. The license key is never sent here.
// The test page (/thanks?test=1) can send too, marked TEST, at most 5 times a day in total.

import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { sourceLabels } from '../../data/sources';
import { readCheckout } from '../../lib/fulfil';
import { polarToken } from '../../lib/polar';
import { firstTime } from '../../lib/redis';

export const prerender = false;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const env = (name: string) => process.env[name] ?? (import.meta.env as Record<string, string | undefined>)[name];
const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Up to 5 tests a day for the whole site. */
async function testAllowed() {
  const day = new Date().toISOString().slice(0, 10);
  for (let n = 1; n <= 5; n++) if (await firstTime(`lidshutter:heardtest:${day}:${n}`, 2 * 24 * 3600)) return true;
  return false;
}

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = Object(await request.json());
  } catch {
    return json({ error: 'That answer could not be read.' }, 400);
  }
  if (typeof data.website === 'string' && data.website.trim()) return json({ ok: true }); // honeypot

  const checkoutId = typeof data.checkout === 'string' ? data.checkout : '';
  const source = sourceLabels.includes(data.source as string) ? (data.source as string) : '';
  const detail = typeof data.detail === 'string' ? data.detail.trim().slice(0, 300) : '';
  const test = data.test === true;
  if (!test && !UUID.test(checkoutId)) return json({ error: 'No purchase found.' }, 400);
  if (!source) return json({ error: 'Pick one of the options first.' }, 400);
  if (source === 'Other' && detail.length < 2) return json({ error: 'Tell us where, in a few words.' }, 400);

  const apiKey = env('RESEND_API_KEY');
  if (!apiKey || !polarToken) return json({ error: 'This is not set up yet.' }, 503);

  try {
    const checkout = test ? { status: 'succeeded', macs: 1 } : await readCheckout(checkoutId);
    if (checkout === 'error') return json({ error: 'Please try again.' }, 502);
    if (!checkout || checkout.status !== 'succeeded') return json({ error: 'No purchase found.' }, 404);

    // One email per purchase. If the database can't answer, a repeat email beats losing the answer.
    const isFirst = test || await firstTime(`lidshutter:heard:${checkoutId.toLowerCase()}`, 90 * 24 * 3600).catch(() => true);
    if (!isFirst) return json({ ok: true });
    if (test && !(await testAllowed())) return json({ error: 'That is enough tests for today.' }, 429);

    const rows: [string, string][] = [
      ['First heard about LidShutter from', source],
      ['Details', detail || '-'],
      ['Bought', `${checkout.macs} Mac${checkout.macs > 1 ? 's' : ''}`],
      ['Country', request.headers.get('x-vercel-ip-country') || 'unknown'],
      ['Polar checkout', test ? 'none, this is a test' : checkoutId],
    ];
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env('FEEDBACK_FROM') || 'LidShutter <onboarding@resend.dev>',
        to: [site.supportEmail],
        subject: `${test ? 'TEST ' : ''}[First heard from] ${source} · ${test ? 'not a real purchase' : 'new LidShutter purchase'}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
        html: `<div style="font-family:-apple-system,Segoe UI,sans-serif;font-size:15px;line-height:1.5;color:#111">
<p style="margin:0 0 14px;font-size:20px;font-weight:600">${escape(source)}</p>
<table style="border-collapse:collapse">${rows
          .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${escape(k)}</td><td style="padding:4px 0">${escape(v)}</td></tr>`)
          .join('')}</table></div>`,
      }),
    });
    if (!res.ok) {
      // The answer goes in the log, so it isn't lost.
      console.error('Resend did not accept the source email', res.status, await res.text(), { source, detail });
      return json({ error: 'That could not be sent right now.' }, 502);
    }
    return json({ ok: true });
  } catch (error) {
    console.error('Could not send the source email', error, { source, detail });
    return json({ error: 'That could not be sent right now.' }, 502);
  }
};

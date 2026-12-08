/**
 * The site's only server code. Static pages are served straight from ./dist; this Worker runs first only for /api/*
 * (wrangler.jsonc, assets.run_worker_first).
 *
 * POST /api/contact takes the /contact form and emails it to us through Cloudflare's send_email binding. The
 * recipient is the CONTACT_TO secret (a verified Email Routing destination), so no address sits in the repo. Nothing
 * is stored. With JavaScript the page posts with Accept: application/json and gets JSON back; without it the form
 * posts normally and gets a redirect to /contact/sent/ or a short error page.
 */
import { contactMailText, parseContact } from '../src/components/funnels/contact';
import { contactForm, contactMail } from '../src/data/contact';

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  MAIL: {
    send(message: {
      to: string;
      from: { email: string; name: string };
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<{ messageId: string }>;
  };
  CONTACT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  CONTACT_TO: string;
}

const MAX_BODY = 16 * 1024;
/** Faster than a person can fill the form in: a bot. Only checked when the page's script set the start time. */
const MIN_FILL_MS = 2500;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact' || url.pathname === '/api/contact/') return contact(request, env, url);
    return env.ASSETS.fetch(request);
  },
};

async function contact(request: Request, env: Env, url: URL): Promise<Response> {
  if (request.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
  const json = (request.headers.get('Accept') ?? '').includes('application/json');
  const reply = (status: number, body: Record<string, unknown>) =>
    json ? Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } }) : page(status, url.origin);

  // only our own page may post here
  if (request.headers.get('Origin') !== url.origin) return reply(403, { ok: false, error: 'origin' });
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return reply(413, { ok: false, error: 'size' });

  const ip = request.headers.get('CF-Connecting-IP') ?? 'unknown';
  const { success } = await env.CONTACT_LIMIT.limit({ key: ip });
  if (!success) return reply(429, { ok: false, error: 'rate' });

  // read the body once with a hard cap (Content-Length can be missing), then parse it
  let form: FormData;
  try {
    const body = await request.arrayBuffer();
    if (body.byteLength > MAX_BODY) return reply(413, { ok: false, error: 'size' });
    form = await new Response(body, { headers: { 'Content-Type': request.headers.get('Content-Type') ?? '' } }).formData();
  } catch {
    return reply(400, { ok: false, error: 'form' });
  }

  // bots: a filled hidden field, or a form completed faster than anyone could type it. They are told it worked.
  const started = Number(form.get('started'));
  const tooFast = Number.isFinite(started) && started > 0 && Date.now() - started < MIN_FILL_MS;
  if (String(form.get('website') ?? '') !== '' || tooFast) return done(json, url.origin);

  const parsed = parseContact(form, contactForm.traffic.options);
  if (!parsed.ok) return reply(422, { ok: false, error: 'invalid', fields: parsed.fields });

  const { subject, text } = contactMailText(parsed.value, contactMail, new Date());
  try {
    await env.MAIL.send({ to: env.CONTACT_TO, from: contactMail.from, replyTo: parsed.value.email, subject, text });
  } catch (e) {
    console.error('contact: send failed', (e as { code?: string }).code ?? '', (e as Error).message);
    return reply(502, { ok: false, error: 'send' });
  }
  return done(json, url.origin);
}

const done = (json: boolean, origin: string) =>
  json
    ? Response.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
    : Response.redirect(`${origin}/contact/sent/`, 303);

/** The no-JavaScript error page: short, plain, and pointing back to the form and to email. */
function page(status: number, origin: string): Response {
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Not sent | FireCommerce</title><body style="font:16px/1.6 system-ui,sans-serif;max-width:36rem;margin:4rem auto;padding:0 1rem"><h1>That did not send</h1><p>Please go back to the form and check the page link and your email, or write to us at <a href="mailto:hello@fireecommerce.com">hello@fireecommerce.com</a>.</p><p><a href="${origin}/contact/">Back to the form</a></p></body></html>`;
  return new Response(html, { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}

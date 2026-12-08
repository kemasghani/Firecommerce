/**
 * The contact form's rules, shared by the page (live ticket, checks before sending) and the Worker (the check that
 * counts). No imports, so the Worker can bundle it and `node --test` can run its tests as they are.
 */

export const LIMITS = { url: 500, tried: 2000, name: 120, email: 254 } as const;

/** A request that passed every check, ready to email. */
export interface ContactRequest {
  url: string;
  host: string;
  path: string;
  traffic: string[];
  tried: string;
  name: string;
  email: string;
}

/** The fields a request can fail on (the others are optional and only trimmed). */
export type ContactField = 'url' | 'email';

/** What FormData and URLSearchParams both offer. */
interface FormLike {
  get(name: string): unknown;
  getAll(name: string): unknown[];
}

const text = (v: unknown) => (typeof v === 'string' ? v : '');
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f]/g;

/** One line of plain text: control characters and runs of spaces removed, cut to `max`. */
export const oneLine = (v: string, max: number) => v.replace(CONTROL, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/** Free text: line breaks kept (at most one blank line in a row), other control characters removed, cut to `max`. */
export const paragraph = (v: string, max: number) =>
  v
    .replace(/\r\n?/g, '\n')
    .replace(CONTROL, ' ')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, max);

/**
 * A product page link as people paste it: "yourstore.com/products/x" as well as a full https link.
 * Undefined for anything that is not a public http(s) page address.
 */
export function pageLink(input: string): URL | undefined {
  const raw = input.trim();
  if (!raw || raw.length > LIMITS.url || /\s/.test(raw)) return undefined;
  let url: URL;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
  } catch {
    return undefined;
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined;
  if (url.username || url.password || url.port) return undefined;
  // a public host name: letters, digits and hyphens in two or more labels, ending in a letter TLD
  if (!/^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+(?:[a-z]{2,63}|xn--[a-z\d-]{2,59})$/i.test(url.hostname)) return undefined;
  return url;
}

/** The page as a person reads it: host without "www." and the path without a trailing slash. */
export function pageParts(url: URL): { host: string; path: string } {
  let path = url.pathname.replace(/\/+$/, '');
  try {
    path = decodeURIComponent(path);
  } catch {
    /* keep the encoded path */
  }
  return { host: url.hostname.replace(/^www\./i, '').toLowerCase(), path };
}

/** An address we can reply to. Deliberately simple: the mail server is the real test. */
export const isEmail = (v: string) => v.length <= LIMITS.email && /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z\d-]{2,}$/i.test(v);

/** Checks and cleans a submitted form. Traffic answers outside `trafficOptions` are dropped, not trusted. */
export function parseContact(
  form: FormLike,
  trafficOptions: readonly string[],
): { ok: true; value: ContactRequest } | { ok: false; fields: ContactField[] } {
  const url = pageLink(text(form.get('url')));
  const email = oneLine(text(form.get('email')), LIMITS.email + 1);
  const fields: ContactField[] = [];
  if (!url) fields.push('url');
  if (!isEmail(email)) fields.push('email');
  if (!url || fields.length) return { ok: false, fields };
  const picked = new Set(form.getAll('traffic').map(text));
  return {
    ok: true,
    value: {
      url: url.href,
      ...pageParts(url),
      traffic: trafficOptions.filter((o) => picked.has(o)),
      tried: paragraph(text(form.get('tried')), LIMITS.tried),
      name: oneLine(text(form.get('name')), LIMITS.name),
      email,
    },
  };
}

export interface MailCopy {
  subject: (host: string) => string;
  intro: string;
  rows: { page: string; traffic: string; tried: string; name: string; email: string };
  none: string;
  outro: string;
}

/** The plain-text email we receive for one request. */
export function contactMailText(r: ContactRequest, copy: MailCopy, sentAt: Date): { subject: string; text: string } {
  const or = (v: string) => v || copy.none;
  const when = `${sentAt.toISOString().slice(0, 16).replace('T', ' ')} UTC`;
  const text = [
    copy.intro,
    '',
    `${copy.rows.page}: ${r.url}`,
    `${copy.rows.traffic}: ${or(r.traffic.join(', '))}`,
    `${copy.rows.name}: ${or(r.name)}`,
    `${copy.rows.email}: ${r.email}`,
    '',
    `${copy.rows.tried}:`,
    or(r.tried),
    '',
    `fireecommerce.com/contact, ${when}`,
    copy.outro,
  ].join('\n');
  return { subject: oneLine(copy.subject(r.host), 200), text };
}

/**
 * The ticket's barcode: every character of `value` becomes one bar, its width and the gap after it taken from the
 * character code, so the same link always draws the same code. Returns an SVG path and its width.
 */
export function barcodePath(value: string, height = 40, maxBars = 56): { d: string; width: number } {
  let x = 0;
  let d = '';
  for (const ch of [...value].slice(0, maxBars)) {
    const c = ch.codePointAt(0) ?? 0;
    const w = 1 + (c % 3);
    d += `M${x} 0h${w}v${height}h-${w}z`;
    x += w + 1 + ((c >> 2) % 2);
  }
  return { d, width: Math.max(x - 1, 0) };
}

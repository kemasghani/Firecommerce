// node --test src/components/funnels/contact.test.ts  (Node runs TypeScript directly)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barcodePath, contactMailText, isEmail, pageLink, paragraph, parseContact } from './contact.ts';

const opts = ['Paid social', 'Google ads'] as const;
const form = (o: Record<string, string | string[]>) => {
  const f = new FormData();
  for (const [k, v] of Object.entries(o)) for (const x of [v].flat()) f.append(k, x);
  return f;
};

test('pageLink accepts pasted links with or without a scheme', () => {
  assert.equal(pageLink('lume.com/products/serum')?.href, 'https://lume.com/products/serum');
  assert.equal(pageLink('  https://www.lume.com.au/products/a?variant=1 ')?.hostname, 'www.lume.com.au');
  assert.equal(pageLink('http://shop.lume.ae/x')?.protocol, 'http:');
});

test('pageLink refuses what is not a public web page', () => {
  for (const bad of ['', 'not a link', 'javascript:alert(1)', 'ftp://lume.com', 'localhost:3000', 'https://10.0.0.1/x', 'https://user:pw@lume.com', 'lume', 'lume.com/a b'])
    assert.equal(pageLink(bad), undefined, bad);
});

test('isEmail', () => {
  assert.ok(isEmail('you@yourstore.com'));
  assert.ok(!isEmail('you@store'));
  assert.ok(!isEmail('a b@store.com'));
  assert.ok(!isEmail('x@y.com\nBcc: z@z.com'));
});

test('parseContact cleans a valid request and drops unknown traffic answers', () => {
  const r = parseContact(form({ url: 'www.lume.com/products/serum/', email: ' you@lume.com ', traffic: ['Google ads', 'Hacked'], name: 'Ana\r\nBcc: x', tried: 'a\n\n\n\nb' }), opts);
  assert.ok(r.ok);
  if (!r.ok) return;
  assert.deepEqual(r.value.traffic, ['Google ads']);
  assert.equal(r.value.host, 'lume.com');
  assert.equal(r.value.path, '/products/serum');
  assert.equal(r.value.name, 'Ana Bcc: x');
  assert.equal(r.value.email, 'you@lume.com');
  assert.equal(r.value.tried, 'a\n\nb');
});

test('parseContact names every failing field', () => {
  const r = parseContact(form({ url: 'nope', email: 'nope' }), opts);
  assert.deepEqual(r, { ok: false, fields: ['url', 'email'] });
});

test('paragraph caps length', () => assert.equal(paragraph('x'.repeat(50), 10).length, 10));

test('contactMailText', () => {
  const r = parseContact(form({ url: 'lume.com/p', email: 'a@b.co' }), opts);
  assert.ok(r.ok);
  if (!r.ok) return;
  const copy = { subject: (h: string) => `Review: ${h}`, intro: 'New', rows: { page: 'Page', traffic: 'Traffic', tried: 'Tried', name: 'Name', email: 'Email' }, none: '(none)', outro: 'Reply.' };
  const m = contactMailText(r.value, copy, new Date('2026-12-08T10:30:00Z'));
  assert.equal(m.subject, 'Review: lume.com');
  assert.match(m.text, /Page: https:\/\/lume\.com\/p/);
  assert.match(m.text, /Traffic: \(none\)/);
  assert.match(m.text, /2026-12-08 10:30 UTC/);
});

test('barcodePath is stable and grows with the text', () => {
  assert.deepEqual(barcodePath('ab'), barcodePath('ab'));
  assert.equal(barcodePath('').width, 0);
  assert.ok(barcodePath('abc').width > barcodePath('ab').width);
});

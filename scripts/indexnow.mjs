#!/usr/bin/env node
/**
 * Tell IndexNow (Bing, Yandex, Seznam, Naver...; Bing's index also feeds Copilot and ChatGPT search) that the
 * site's pages changed. `npm run indexnow`, after `npm run build` and the deploy, so the URLs are live.
 *
 * Reads every <loc> from the built sitemap (dist/sitemap-*.xml) and POSTs them in one request to
 * https://api.indexnow.org/indexnow with the key. The key is the name of the one 32-character hex .txt file in
 * public/ (its content is the key too); IndexNow fetches it from keyLocation to prove we own the host.
 * No dependencies. `--dry-run` prints the payload instead of sending it.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://fireecommerce.com';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const dryRun = process.argv.includes('--dry-run');

const keyFiles = readdirSync(join(root, 'public')).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (keyFiles.length !== 1) throw new Error(`expected one IndexNow key file (32 hex characters + .txt) in public/, found ${keyFiles.length}`);
const key = keyFiles[0].slice(0, -4);
if (readFileSync(join(root, 'public', keyFiles[0]), 'utf8').trim() !== key) throw new Error(`public/${keyFiles[0]} must contain the key itself`);

const dist = join(root, 'dist');
let sitemaps;
try {
  sitemaps = readdirSync(dist).filter((f) => /^sitemap-\d+\.xml$/.test(f));
} catch {
  throw new Error('dist/ not found: run `npm run build` first');
}
if (!sitemaps.length) throw new Error('no dist/sitemap-*.xml: run `npm run build` first');
const urlList = [
  ...new Set(sitemaps.flatMap((f) => [...readFileSync(join(dist, f), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()))),
].filter((u) => u.startsWith(`${SITE}/`));

const payload = { host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList };

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  console.log(`\n${urlList.length} URLs (dry run, nothing sent)`);
} else {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });
  // 200 OK and 202 Accepted (key pending validation) are both success
  console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
  if (res.status !== 200 && res.status !== 202) {
    console.error(await res.text());
    process.exit(1);
  }
}

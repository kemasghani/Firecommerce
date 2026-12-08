#!/usr/bin/env node
/**
 * Editorial and SEO lint for src/content/blog/*.md. `npm run check:blog`. Exits 1 on any error.
 * Errors break a hard rule (lengths, keyword placement, heading order, broken internal links, missing images,
 * em/en dashes, claims we must never make). Warnings are worth a look but can be right (e.g. many internal links
 * on a pillar). The schema in src/content.config.ts checks the frontmatter shape; this checks the writing.
 */
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'src/content/blog');
const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
const slugs = new Set(files.map((f) => f.slice(0, -3)));
const sitePaths = new Set(['/', '/case-studies/', '/case-studies', '/contact/', '/contact', '/blog/', '/blog', '/privacy-policy/', '/privacy-policy']);
/** Clusters and their pillar posts, read from src/data/blog.ts (the one place they are defined). */
const blogData = readFileSync(join(root, 'src/data/blog.ts'), 'utf8');
const pillars = new Map([...blogData.matchAll(/\bid: '([a-z-]+)',[\s\S]*?\bpillar: '([a-z0-9-]+)'/g)].map((m) => [m[1], m[2]]));
const clusterPaths = [...pillars.keys()].map((c) => `/blog/topic/${c}/`);
const clusterOf = new Map(
  files.map((f) => [f.slice(0, -3), readFileSync(join(dir, f), 'utf8').match(/^cluster:\s*["']?([a-z-]+)/m)?.[1]]),
);

/** Phrases we never publish (CLAUDE.md honesty rules). */
const banned = [
  [/\b\d+\s+(?:stores|product pages|brands)\s+(?:we|that we)\s+(?:redesigned|audited|rebuilt)/i, 'states how many stores/pages we redesigned'],
  [/\b(?:20|twenty)\s+(?:stores|brands|product pages|redesigns)\b/i, 'states the store count'],
  [/\bour clients?\b|\bclients? of ours\b|\bwe helped\b/i, 'claims clients or results we do not have'],
  [/\bstudies show\b/i, '"studies show" without naming the study'],
  [/\bin today'?s fast-paced\b|\bin conclusion\b/i, 'filler phrase'],
];

const plain = (md) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|]/g, ' ');
const words = (s) => s.split(/\s+/).filter(Boolean);
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9/ ]+/g, ' ').replace(/\s+/g, ' ').trim();
/** Every word of the keyword appears (as a word prefix, so "page" matches "pages") in the text. */
const hasKeyword = (text, kw) => {
  const t = ` ${norm(text)} `;
  return norm(kw)
    .split(' ')
    .filter((w) => w.length > 2 || /\d/.test(w))
    .every((w) => t.includes(` ${w.replace(/s$/, '')}`));
};

let errors = 0;
let warnings = 0;
const report = [];

for (const f of files) {
  const raw = readFileSync(join(dir, f), 'utf8');
  const [, fm = '', body = ''] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
  const get = (k) => fm.match(new RegExp(`^${k}:\\s*["']?(.*?)["']?\\s*$`, 'm'))?.[1] ?? '';
  const title = get('title');
  const seoTitle = get('seoTitle');
  const description = get('description');
  const kw = get('primaryKeyword');
  const issues = [];
  const err = (m) => issues.push(['error', m]);
  const warn = (m) => issues.push(['warn', m]);

  // lengths
  if (seoTitle.length < 50 || seoTitle.length > 60) err(`seoTitle is ${seoTitle.length} chars (50-60)`);
  if (description.length < 140 || description.length > 160) err(`description is ${description.length} chars (140-160)`);

  // keyword placement
  if (!hasKeyword(title, kw)) err(`primary keyword "${kw}" not in title`);
  if (!hasKeyword(seoTitle, kw)) err(`primary keyword "${kw}" not in seoTitle`);
  if (!hasKeyword(description, kw)) warn(`primary keyword "${kw}" not in description`);
  const first100 = words(plain(body)).slice(0, 100).join(' ');
  if (!hasKeyword(first100, kw)) err(`primary keyword "${kw}" not in the first 100 words`);
  const h2s = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  if (!h2s.some((h) => hasKeyword(h, kw))) warn(`primary keyword "${kw}" in no H2`);

  // headings
  if (/^# /m.test(body.replace(/```[\s\S]*?```/g, ''))) err('body has an H1 (the title is the H1)');
  let prev = 2;
  for (const m of body.replace(/```[\s\S]*?```/g, '').matchAll(/^(#{2,6}) /gm)) {
    const lvl = m[1].length;
    if (lvl > prev + 1) err(`heading jumps from H${prev} to H${lvl}`);
    prev = lvl;
  }
  if (h2s.length < 3) warn(`only ${h2s.length} H2s`);
  if (h2s.some((h) => /^(faq|sources|frequently asked)/i.test(h))) err('body repeats the FAQ/Sources heading the page renders');

  // punctuation and claims
  const prose = raw.replace(/```[\s\S]*?```/g, '');
  if (/[—–]/.test(prose)) err('em or en dash in copy');
  if (/(^|[^-])--([^-]|$)/m.test(body.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, ''))) warn('"--" outside code becomes an em dash with smart punctuation');
  for (const [re, why] of banned) if (re.test(prose)) err(`${why}: "${prose.match(re)[0]}"`);

  // links
  const links = [...body.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)[^)]*\)/g)].map((m) => m[1]);
  const internal = links.filter((h) => h.startsWith('/'));
  const external = links.filter((h) => /^https?:/.test(h));
  for (const h of internal) {
    const path = h.split('#')[0];
    const post = path.match(/^\/blog\/([a-z0-9-]+)\/?$/)?.[1];
    if (post && post !== 'topic') {
      if (!slugs.has(post)) warn(`links to a post that does not exist yet: ${h}`);
    } else if (!sitePaths.has(path) && !clusterPaths.includes(path)) err(`internal link to an unknown page: ${h}`);
  }
  const toPosts = new Set(internal.map((h) => h.match(/^\/blog\/([a-z0-9-]+)/)?.[1]).filter(Boolean));
  if (toPosts.size < 2) warn(`links to ${toPosts.size} other posts (aim for 2-4)`);
  // pillar and cluster: every post links up to its topic's pillar; the pillar links down to every post in its topic
  const slug = f.slice(0, -3);
  const cluster = clusterOf.get(slug);
  const pillar = pillars.get(cluster);
  if (!pillar) err(`unknown cluster "${cluster}"`);
  else if (slug !== pillar && !toPosts.has(pillar)) err(`does not link to its pillar /blog/${pillar}/`);
  else if (slug === pillar)
    for (const [other, c] of clusterOf) if (c === cluster && other !== slug && !toPosts.has(other)) warn(`pillar does not link to /blog/${other}/`);
  if (!internal.some((h) => h.startsWith('/contact'))) warn('no link to /contact/');
  if (external.length < 2) warn(`${external.length} outbound source links`);
  if (/\]\(\s*(click here|here|this)\s*\)/i.test(body) || /\[(click here|here|this|read more)\]/i.test(body)) err('non-descriptive anchor text');

  // images
  for (const m of body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)\)/g)) {
    if (!m[1] || m[1].length < 15) err(`image without a descriptive alt: ${m[2]}`);
    if (!/^https?:/.test(m[2]) && !existsSync(resolve(dir, m[2]))) err(`missing image: ${m[2]}`);
  }

  // length
  const n = words(plain(body)).length;
  if (n < 1200) warn(`body is ${n} words`);

  const e = issues.filter((i) => i[0] === 'error').length;
  errors += e;
  warnings += issues.length - e;
  report.push({ f, n, title: seoTitle, issues });
}

for (const r of report) {
  const mark = r.issues.some((i) => i[0] === 'error') ? '✗' : r.issues.length ? '!' : '✓';
  console.log(`${mark} ${r.f} (${r.n} words)`);
  for (const [lvl, m] of r.issues) console.log(`    ${lvl === 'error' ? 'error' : 'warn '}  ${m}`);
}
console.log(`\n${files.length} posts, ${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);

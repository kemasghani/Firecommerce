/**
 * Share image per blog post (1200×630 PNG), drawn at build time from an SVG with sharp: the topic, the title on
 * night, the flame and the site name. Used as og:image, twitter:image and the BlogPosting `image`.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { getPosts, type Post } from '@/components/content/queries';
import { clusters } from '@/data/blog';
import { escapeHtml } from '@/lib/text';

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

/** Greedy word wrap to `max` characters a line, at most `lines` lines (the last one ellipsised if it overflows). */
function wrap(text: string, max: number, lines: number): string[] {
  const out: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max && line) {
      out.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) out.push(line);
  if (out.length > lines) {
    const kept = out.slice(0, lines);
    kept[lines - 1] = kept[lines - 1]!.replace(/\s*\S*$/, '') + '…';
    return kept;
  }
  return out;
}

export const GET: APIRoute = async ({ props }) => {
  const post = (props as { post: Post }).post;
  const c = clusters[post.data.cluster];
  const lines = wrap(post.data.title, 30, 4);
  const size = lines.length > 3 ? 58 : 66;
  const top = 285 - (lines.length - 1) * (size * 0.57);
  const title = lines
    .map((l, i) => `<text x="80" y="${top + i * size * 1.14}" font-size="${size}" font-weight="700" fill="#f6f5f2" letter-spacing="-1.5">${escapeHtml(l)}</text>`)
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="Inter, 'Helvetica Neue', Arial, sans-serif">
  <defs>
    <radialGradient id="g" cx="1" cy="0" r="0.9"><stop offset="0" stop-color="#d9733f" stop-opacity="0.35"/><stop offset="1" stop-color="#d9733f" stop-opacity="0"/></radialGradient>
    <linearGradient id="f" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#b9572a"/><stop offset="0.5" stop-color="#e07b42"/><stop offset="1" stop-color="#f6a867"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#15161b"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g stroke="#ffffff" stroke-opacity="0.04">${Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${i * 42}" x2="1200" y2="${i * 42}"/>`).join('')}</g>
  <rect x="80" y="72" rx="20" height="40" width="${c.label.length * 12.5 + 44}" fill="#2a2b33"/>
  <text x="102" y="99" font-size="21" font-weight="600" fill="#f2a165" letter-spacing="1">${escapeHtml(c.label.toUpperCase())}</text>
  ${title}
  <g transform="translate(80 520) scale(1.6)">
    <path fill="url(#f)" d="M16.4 1.2C15 4.6 15.3 8 17.4 10.8 15 10.2 12.4 11 11 12.6 12 8 13.6 4.4 16.4 1.2Z"/>
    <path fill="url(#f)" d="M17.2 8.4C20.6 11 26.6 14.2 27.6 20.8 28.6 27.6 23.6 33.6 16 33.6S3.4 27.6 4.4 20.8C5 16.6 7.6 13.8 10 12.2 9.9 14.2 10.6 15.6 11.8 16.2 12 12.6 14.2 9.8 17.2 8.4Z"/>
    <ellipse cx="16" cy="25.4" rx="8.4" ry="7" fill="#ffe3bd"/>
    <circle cx="12.4" cy="22.8" r="1.6" fill="#2c2d36"/><circle cx="19.6" cy="22.8" r="1.6" fill="#2c2d36"/>
  </g>
  <text x="145" y="565" font-size="30" font-weight="700" fill="#f6f5f2"><tspan fill="#f2a165">Fire</tspan>Commerce</text>
  <text x="1120" y="565" font-size="22" fill="#b4afa6" text-anchor="end">fireecommerce.com/blog</text>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

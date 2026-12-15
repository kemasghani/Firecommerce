/**
 * Share images (1200×630 PNG), drawn at build time from an SVG with sharp: a label chip, a title on night, an
 * optional line under it, the flame and the site name. Used by the blog posts (/og/blog/<slug>.png) and the site
 * (/og.png). Brand colours come from src/lib/flame.ts (PNGs have no CSS variables).
 */
import sharp from 'sharp';
import { escapeHtml } from '@/lib/text';
import { flame } from '@/lib/flame';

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

export interface ShareCard {
  /** The chip at the top left (shown in capitals). */
  label: string;
  title: string;
  /** One line under the title. */
  sub?: string;
  /** Bottom right, e.g. "fireecommerce.com/blog". */
  where: string;
}

export async function shareCard({ label, title: text, sub, where }: ShareCard): Promise<Uint8Array<ArrayBuffer>> {
  const lines = wrap(text, 30, 4);
  const size = lines.length > 3 ? 58 : 66;
  const top = 285 - (lines.length - 1) * (size * 0.57) - (sub ? 30 : 0);
  const title = lines
    .map((l, i) => `<text x="80" y="${top + i * size * 1.14}" font-size="${size}" font-weight="700" fill="#f6f5f2" letter-spacing="-1.5">${escapeHtml(l)}</text>`)
    .join('');
  const subLine = sub
    ? `<text x="80" y="${top + lines.length * size * 1.14 + 14}" font-size="30" font-weight="500" fill="#f2a165">${escapeHtml(sub)}</text>`
    : '';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" font-family="Inter, 'Helvetica Neue', Arial, sans-serif">
  <defs>
    <radialGradient id="g" cx="1" cy="0" r="0.9"><stop offset="0" stop-color="#d9733f" stop-opacity="0.35"/><stop offset="1" stop-color="#d9733f" stop-opacity="0"/></radialGradient>
    <linearGradient id="f" x1="0" y1="1" x2="0" y2="0">${flame.fire.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join('')}</linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#15161b"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g stroke="#ffffff" stroke-opacity="0.04">${Array.from({ length: 16 }, (_, i) => `<line x1="0" y1="${i * 42}" x2="1200" y2="${i * 42}"/>`).join('')}</g>
  <rect x="80" y="72" rx="20" height="40" width="${label.length * 12.5 + 44}" fill="#2a2b33"/>
  <text x="102" y="99" font-size="21" font-weight="600" fill="#f2a165" letter-spacing="1">${escapeHtml(label.toUpperCase())}</text>
  ${title}
  ${subLine}
  <g transform="translate(80 520) scale(1.6)">
    <path fill="url(#f)" d="${flame.tip}"/>
    <path fill="url(#f)" d="${flame.body}"/>
    <ellipse cx="16" cy="25.4" rx="8.4" ry="7" fill="${flame.face}"/>
    <circle cx="12.4" cy="22.8" r="1.6" fill="${flame.eye}"/><circle cx="19.6" cy="22.8" r="1.6" fill="${flame.eye}"/>
  </g>
  <text x="145" y="565" font-size="30" font-weight="700" fill="#f6f5f2"><tspan fill="#f2a165">Fire</tspan>Commerce</text>
  <text x="1120" y="565" font-size="22" fill="#b4afa6" text-anchor="end">${escapeHtml(where)}</text>
</svg>`;

  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return new Uint8Array(png);
}

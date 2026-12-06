/**
 * Rich-text helpers for company copy (see `ContentBlock` in src/data/companyBlocks.ts).
 *
 * - `rich(text)`  → safe HTML: escapes first (via `inline()`), then turns `[label](href)` into links.
 *                   Only root-relative and https URLs become links; external ones get rel="noopener".
 * - `plain(text)` → the same text with all markup removed (for JSON-LD and search indexes).
 */
import { inline } from '@/lib/text';
import type { ContentBlock } from '@/data/companyBlocks';

const LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;

export function rich(text: string): string {
  return inline(text).replace(LINK, (_, label: string, href: string) =>
    href.startsWith('/')
      ? `<a href="${href}">${label}</a>`
      : `<a href="${href}" rel="noopener noreferrer">${label}</a>`,
  );
}

export function plain(text: string): string {
  return text
    .replace(LINK, '$1')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Flatten blocks to one plain-text string (FAQPage answers, meta snippets). */
export function blocksToText(blocks: ContentBlock[]): string {
  return blocks
    .map((b) => {
      switch (b.type) {
        case 'p':
        case 'h':
          return plain(b.text);
        case 'list':
          return b.items.map((i) => `• ${plain(i)}`).join(' ');
        case 'facts':
          return b.items.map((i) => `${plain(i.label)}: ${plain(i.value)}`).join('; ');
        case 'table':
          return b.rows.map((r) => r.map((c, i) => `${b.head[i]}: ${plain(c)}`).join(', ')).join('. ');
      }
    })
    .join(' ');
}

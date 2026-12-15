/**
 * Tiny inline formatter for copy stored in src/data: `**bold**`, `_italic_` and `\n` line breaks.
 * Escapes HTML first, so data strings can never inject markup.
 */
const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/** Serialise structured data for a <script type="application/ld+json"> (escapes `<` so `</script>` can't end the tag). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function escapeHtml(input: string): string {
  return input.replace(/[&<>"']/g, (ch) => ESCAPES[ch]!);
}

export function inline(input: string): string {
  return escapeHtml(input)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])_(.+?)_(?=[\s.,!?)]|$)/g, '$1<em>$2</em>')
    .replace(/\n/g, '<br />');
}

/** The same copy as plain text (for structured data and meta): the inline markers removed, nothing escaped. */
export function plain(input: string): string {
  return input
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/(^|[\s(])_(.+?)_(?=[\s.,!?)]|$)/g, '$1$2')
    .replace(/\s*\n\s*/g, ' ');
}

/** Text cut to at most `max` characters at a word boundary, with an ellipsis when cut (meta descriptions). */
export function clip(input: string, max = 160): string {
  if (input.length <= max) return input;
  return input.slice(0, max - 1).replace(/[\s,;:.]+\S*$/, '') + '…';
}

/** Initials for avatar placeholders: "Robbi Webb" → "RW". */
export function initials(name: string): string {
  return name
    .replace(/[^\p{L}\s]/gu, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join('');
}

/** Stable 0–359 hue from any string, so each placeholder gets a consistent tint. */
export function hueFrom(seed: string): number {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.codePointAt(0)!) % 360;
  return h;
}

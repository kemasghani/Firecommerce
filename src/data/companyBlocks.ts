/**
 * Structured copy blocks shared by the company pages (FAQ answers, privacy policy, AI info facts).
 *
 * Text fields accept the inline syntax handled by `components/company/rich.ts`:
 * `**bold**`, `_italic_`, and links written as `[label](/internal-path)` or `[label](https://…)`.
 * Data never contains raw HTML, so it can't inject markup.
 */
export type ContentBlock =
  | { type: 'p'; text: string }
  /** Sub-heading inside a section (rendered one level below the section heading). */
  | { type: 'h'; text: string }
  | { type: 'list'; items: string[] }
  /** Label/value pairs, rendered as a description list. */
  | { type: 'facts'; items: { label: string; value: string }[] }
  | { type: 'table'; head: string[]; rows: string[][] };

/** A titled, anchorable section of a long document page. */
export interface DocSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

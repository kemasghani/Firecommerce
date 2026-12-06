import { inline } from '@/lib/text';

/**
 * Formats copy from src/data/services*.ts: everything `inline()` supports (`**bold**`, `_em_`)
 * plus `==highlight==`, rendered as the tan marker the original puts on key phrases.
 * Input is escaped first, so data can never inject markup.
 */
export function fmt(input: string): string {
  return inline(input).replace(/==(.+?)==/g, '<mark class="hl">$1</mark>');
}


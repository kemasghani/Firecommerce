/**
 * Layout helpers shared by the PDP modules: balanced grid columns (no orphan tiles), section labels for
 * the chapter nav, and the band rhythm. Pure functions, so modules stay presentational.
 */
import type { Module, Signature } from '@/data/pdp/types';

/** CSS vars for `.pdp-grid`: 1 column on phones, then column counts that divide `n` evenly where possible. */
export const gridVars = (n: number): string => {
  const md = n === 3 ? 3 : n === 1 ? 1 : 2;
  const lg = n <= 5 ? n : n % 4 === 0 ? 4 : n % 3 === 0 ? 3 : 4;
  return `--c-sm:1;--c-md:${md};--c-lg:${lg}`;
};

export const pad2 = (i: number) => String(i + 1).padStart(2, '0');

/** Default eyebrow per module kind (the section index is prepended by CSS). */
export const eyebrows: Record<Module['kind'], string> = {
  benefits: 'Why you’ll love it',
  story: 'The story',
  stats: 'By the numbers',
  specs: 'Specifications',
  sizeGuide: 'Size & fit',
  condition: 'Condition report',
  included: 'In the box',
  steps: 'How it works',
  comparison: 'Compare',
  crossSell: 'Pairs well with',
  reviews: 'Reviews',
  ugc: 'Styled',
  faq: 'Questions',
  cta: 'Ready when you are',
};

/** Chapter-nav labels; kinds without a label are not listed. */
const navLabels: Partial<Record<Module['kind'], string>> = {
  benefits: 'Highlights',
  specs: 'Specs',
  sizeGuide: 'Size & fit',
  condition: 'Condition',
  included: 'In the box',
  steps: 'How it works',
  comparison: 'Compare',
  crossSell: 'Pairs with',
  reviews: 'Reviews',
  faq: 'FAQ',
};
export const signatureLabels: Record<Signature['kind'], string> = {
  eventPlanner: 'Plan your date',
  fitCheck: 'Will it fit?',
  dossier: 'The file',
  lookbook: 'The look',
  giftNote: 'Gift note',
  nutrition: 'Nutrition',
};

export interface Section {
  id: string;
  kind: Module['kind'] | 'signature';
  band: 'base' | 'tint' | 'deep';
  nav?: string;
  module?: Module;
}

/** Page order: first module, the signature, then the rest. Bands alternate base/tint; set pieces are deep. */
export const sections = (modules: Module[], signature: Signature): Section[] => {
  const ordered: (Module | 'signature')[] = [...modules.slice(0, 1), 'signature', ...modules.slice(1)];
  const seen = new Set<string>();
  let alt = 0;
  return ordered.map((m) => {
    const kind = m === 'signature' ? 'signature' : m.kind;
    const deep = kind === 'signature' || kind === 'stats' || kind === 'cta';
    const band = deep ? 'deep' : alt++ % 2 ? 'tint' : 'base';
    if (deep) alt = 0;
    const id = seen.has(kind) ? `${kind}-${seen.size}` : kind;
    seen.add(kind);
    const nav = m === 'signature' ? signatureLabels[signature.kind] : navLabels[m.kind];
    return { id, kind, band, nav, module: m === 'signature' ? undefined : m };
  });
};

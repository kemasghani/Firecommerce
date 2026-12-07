import type { FontVar } from '@/lib/fonts';
import type { Direction, FontPair } from './types';

/** Font cssVariables registered in astro.config `fonts`. A page loads only its own pair (+ label face). */
export const fontPairs: Record<FontPair, { heading: FontVar; body: FontVar }> = {
  editorial: { heading: '--font-playfair', body: '--font-dmsans' },
  luxury: { heading: '--font-cormorant', body: '--font-montserrat' },
  athletic: { heading: '--font-barlow-condensed', body: '--font-barlow' },
  modern: { heading: '--font-manrope', body: '--font-manrope' },
  warm: { heading: '--font-fraunces', body: '--font-dmsans' },
  classic: { heading: '--font-fraunces', body: '--font-manrope' },
  didone: { heading: '--font-bodoni', body: '--font-jost' },
  grotesk: { heading: '--font-bricolage', body: '--font-dmsans' },
  stencil: { heading: '--font-stencil', body: '--font-barlow' },
};

/** Art directions that set small labels (eyebrows, spec keys, indexes) in a monospace face. */
const monoLabels: Direction[] = ['blueprint', 'fieldkit'];
export const labelFont = (dir: Direction): FontVar | undefined => (monoLabels.includes(dir) ? '--font-plexmono' : undefined);

/** cssVariables for <Head fonts>: heading first (it holds the LCP title), then body and label face, deduped. */
export const fontsFor = (pair: FontPair, dir: Direction): FontVar[] =>
  [...new Set([fontPairs[pair].heading, fontPairs[pair].body, labelFont(dir)])].filter((v): v is FontVar => !!v);

import type { FontVar } from '@/lib/fonts';
import type { FontPair } from './types';

/** Font cssVariables registered in astro.config `fonts`. A page loads only its own pair. */
export const fontPairs: Record<FontPair, { heading: FontVar; body: FontVar }> = {
  editorial: { heading: '--font-playfair', body: '--font-dmsans' },
  luxury: { heading: '--font-cormorant', body: '--font-montserrat' },
  athletic: { heading: '--font-barlow-condensed', body: '--font-barlow' },
  modern: { heading: '--font-manrope', body: '--font-manrope' },
  warm: { heading: '--font-fraunces', body: '--font-dmsans' },
  classic: { heading: '--font-fraunces', body: '--font-manrope' },
};

/** cssVariables for <Head fonts>: heading first (it holds the LCP title), body second, deduped. */
export const fontsFor = (pair: FontPair): FontVar[] => [...new Set([fontPairs[pair].heading, fontPairs[pair].body])];

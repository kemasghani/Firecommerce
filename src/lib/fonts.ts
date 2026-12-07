import type { ComponentProps } from 'astro/types';
import type { Font } from 'astro:assets';

/** A cssVariable registered in astro.config `fonts` (typed by Astro from the config). */
export type FontVar = ComponentProps<typeof Font>['cssVariable'];
/** `<Font preload>`: true = every file, or filters such as `[{ weight: 600 }]`. */
export type FontPreload = ComponentProps<typeof Font>['preload'];

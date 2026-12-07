/**
 * Full-length screenshots as stacks of 1200px-tall tiles (made by `npm run tiles`, scripts/tile-shots.mjs).
 * A tall page drawn from tiles decodes a piece at a time, only near the view: one 14000px image would be
 * decoded whole (≈30 MB of bitmap) the moment it appears, which made the homepage stutter while scrolling.
 */
import type { ImageMetadata } from 'astro';

export type FullShot = 'before-mobile-full' | 'after-mobile-full' | 'before-desktop-full' | 'after-desktop-full';

const files = import.meta.glob<ImageMetadata>('/src/assets/pdp/*/tiles/*.jpg', { eager: true, import: 'default' });

/** The tiles of one store's full-length screenshot, top to bottom. Throws if `npm run tiles` hasn't been run. */
export function tilesOf(slug: string, shot: FullShot): ImageMetadata[] {
  const prefix = `/src/assets/pdp/${slug}/tiles/${shot}-`;
  const tiles = Object.keys(files)
    .filter((k) => k.startsWith(prefix))
    .sort()
    .map((k) => files[k]!);
  if (!tiles.length) throw new Error(`No tiles for ${slug}/${shot}: run \`npm run tiles\`.`);
  return tiles;
}

const bars = import.meta.glob<ImageMetadata>('/src/assets/pdp/*/after-mobile-bar.jpg', { eager: true, import: 'default' });

/** Our redesign's sticky buy bar on a phone (390px at 2x), captured from the built PDP. */
export const barOf = (slug: string): ImageMetadata | undefined => bars[`/src/assets/pdp/${slug}/after-mobile-bar.jpg`];

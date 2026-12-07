/**
 * Full-length screenshots as stacks of 1200px-tall tiles (made by `npm run tiles`, scripts/tile-shots.mjs).
 * A tall page drawn from tiles decodes a piece at a time, only near the view: one 14000px image would be
 * decoded whole (≈30 MB of bitmap) the moment it appears, which made the homepage stutter while scrolling.
 */
import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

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
const heads = import.meta.glob<ImageMetadata>('/src/assets/pdp/*/after-mobile-head.jpg', { eager: true, import: 'default' });
/** The redesign's sticky store header (logo row) as it looks once the page has moved; recapture with the bar. */
export const headOf = (slug: string): ImageMetadata | undefined => heads[`/src/assets/pdp/${slug}/after-mobile-head.jpg`];
export const barOf = (slug: string): ImageMetadata | undefined => bars[`/src/assets/pdp/${slug}/after-mobile-bar.jpg`];

export interface TileSource {
  src: string;
  width: number;
  height: number;
}

/**
 * Tiles as single-format webp sources for plain lazy <img>s. A <picture> with three formats per tile (Media)
 * would triple the markup for the 10-20 tiles of one page, and tiles only ever need one format.
 */
export const tileSources = (tiles: ImageMetadata[], maxWidth: number): Promise<TileSource[]> =>
  Promise.all(
    tiles.map(async (t) => {
      const img = await getImage({ src: t, width: Math.min(maxWidth, t.width), format: 'webp', quality: 78 });
      return { src: img.src, width: Number(img.attributes.width ?? t.width), height: Number(img.attributes.height ?? t.height) };
    }),
  );

/**
 * Resolves the per-store image files in src/assets/pdp/<slug>/ so store data files can refer to
 * images by number and screenshots by name, without 20 × N import lines.
 *   img-<n>.(jpg|png|webp)           product images downloaded from the store's Shopify CDN
 *   before-(desktop|mobile)-(fold|full).jpg   screenshots of the live PDP (the "before")
 *   after-(desktop|mobile)-(fold|full).jpg    screenshots of our build (the "after")
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<ImageMetadata>('/src/assets/pdp/*/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });

const bySlug = new Map<string, Map<string, ImageMetadata>>();
for (const [path, meta] of Object.entries(files)) {
  const [, slug, file] = path.match(/\/src\/assets\/pdp\/([^/]+)\/([^/]+)\.\w+$/) ?? [];
  if (!slug || !file) continue;
  if (!bySlug.has(slug)) bySlug.set(slug, new Map());
  bySlug.get(slug)!.set(file, meta);
}

/** Product image n (1-based) for a store. Throws at build time if missing, so a typo never ships. */
export function productImage(slug: string, n: number): ImageMetadata {
  const img = bySlug.get(slug)?.get(`img-${n}`);
  if (!img) throw new Error(`[pdp] missing src/assets/pdp/${slug}/img-${n}.*`);
  return img;
}

export type ShotName = `${'before' | 'after'}-${'desktop' | 'mobile'}-${'fold' | 'full'}`;

/** A screenshot, or undefined if it hasn't been captured yet (the compare view shows a placeholder). */
export function screenshot(slug: string, name: ShotName): ImageMetadata | undefined {
  return bySlug.get(slug)?.get(name);
}

export const imageCount = (slug: string) => [...(bySlug.get(slug)?.keys() ?? [])].filter((k) => k.startsWith('img-')).length;

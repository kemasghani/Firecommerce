/**
 * Store logos: src/assets/pdp/<slug>/logo.png, taken from the store's own header with the client's OK (trimmed,
 * white made transparent, a white-only mark darkened for our light header). Stores whose live header is a text
 * name (no logo file) have none, and their header shows `brand.wordmark` in the brand font instead.
 */
const logos = import.meta.glob<ImageMetadata>('/src/assets/pdp/*/logo.png', { eager: true, import: 'default' });

export const logoOf = (slug: string): ImageMetadata | undefined => logos[`/src/assets/pdp/${slug}/logo.png`];

/**
 * Display height in px (phones) that gives every logo about the same visual weight: a long wordmark gets shorter,
 * a square crest taller, so no store's mark shouts or disappears. Desktop scales this by 1.2.
 */
export const logoHeight = (img: ImageMetadata): number =>
  Math.round(Math.min(44, Math.max(18, Math.sqrt(3400 / (img.width / img.height)))));

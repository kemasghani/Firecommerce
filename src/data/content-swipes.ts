/**
 * Swipe-file gallery items. The first 12 mirror the original's first page; the rest fill out the
 * filters. Items have no detail pages in this clone, so they render as cards, not links.
 */
import type { SwipeDevice, SwipeIndustry, SwipeType } from './content';

export interface SwipeItem {
  brand: string;
  type: SwipeType;
  device: SwipeDevice;
  /** Carts and navigation examples on the original carry no industry. */
  industry?: SwipeIndustry;
}

export const swipes: SwipeItem[] = [
  { brand: 'Rmdy', industry: 'Health & Wellness', device: 'Mobile', type: 'Product Page' },
  { brand: 'Champ', industry: 'Health & Wellness', device: 'Desktop', type: 'Product Page' },
  { brand: 'Quarter', industry: 'Beverage', device: 'Desktop', type: 'Product Page' },
  { brand: 'Cosy House', industry: 'Home', device: 'Mobile', type: 'Product Page' },
  { brand: 'Food52', device: 'Desktop', type: 'Cart' },
  { brand: 'BirchBox', device: 'Desktop', type: 'Cart' },
  { brand: 'Cannuka', industry: 'Personal Care', device: 'Desktop', type: 'Product Page' },
  { brand: 'Game Bytes', industry: 'Lifestyle', device: 'Desktop', type: 'Product Page' },
  { brand: 'Kopari', device: 'Desktop', type: 'Cart' },
  { brand: 'MOB', industry: 'Personal Care', device: 'Mobile', type: 'Collection Page' },
  { brand: 'Uqora', industry: 'Health & Wellness', device: 'Mobile', type: 'Landing Page' },
  { brand: 'Gisou', industry: 'Personal Care', device: 'Mobile', type: 'Product Page' },
  { brand: 'Lovevery', industry: 'Kids', device: 'Desktop', type: 'Homepage' },
  { brand: 'Wild One', industry: 'Pet', device: 'Mobile', type: 'Product Page' },
  { brand: 'Graza', industry: 'Food', device: 'Desktop', type: 'Landing Page' },
  { brand: 'Olipop', industry: 'Beverage', device: 'Mobile', type: 'Homepage' },
  { brand: 'Parachute', industry: 'Home', device: 'Desktop', type: 'Collection Page' },
  { brand: 'Allbirds', industry: 'Apparel', device: 'Desktop', type: 'Navigation' },
  { brand: 'Ridge', industry: 'Lifestyle', device: 'Mobile', type: 'Navigation' },
  { brand: 'Fable Pets', industry: 'Pet', device: 'Desktop', type: 'Landing Page' },
  { brand: 'Kiwico', industry: 'Kids', device: 'Mobile', type: 'Collection Page' },
  { brand: 'Omsom', industry: 'Food', device: 'Mobile', type: 'Product Page' },
  { brand: 'Pangaia', industry: 'Apparel', device: 'Mobile', type: 'Cart' },
  { brand: 'Ritual', industry: 'Health & Wellness', device: 'Desktop', type: 'Homepage' },
];

/** "Rmdy Health & Wellness Mobile Product Page": the original's title format. */
export function swipeTitle(item: SwipeItem): string {
  return [item.brand, item.industry, item.device, item.type].filter(Boolean).join(' ');
}

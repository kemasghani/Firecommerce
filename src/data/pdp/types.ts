/**
 * PDP revamp: the single interface every store file (src/data/pdp/stores/<slug>.ts) satisfies.
 * `PdpPage.astro` renders any `PdpRevamp`; it takes no other input.
 *
 * Honesty rule: anything a shopper would read as a fact (shipping, returns, warranty, ratings,
 * stock, awards) is a `Fact`. `verified: true` only when it was read from the store's own PDP or policy
 * pages; unverified facts render with a "needs confirmation" marker in mockup mode.
 * Reviews are never invented: `reviews.samples` are always rendered labelled as sample copy.
 */
import type { IconName } from '@/components/ui/Icon.astro';

export type Currency = 'USD' | 'AUD' | 'GBP' | 'CAD';
/** Heading + body font pair; see fonts.ts. */
export type FontPair = 'editorial' | 'luxury' | 'athletic' | 'modern' | 'warm' | 'classic';

export interface Fact {
  text: string;
  /** true = read from the store's own site (PDP, policy, FAQ). false = proposed copy to confirm with the client. */
  verified: boolean;
  /** Where it was read (e.g. "/policies/refund-policy"). */
  source?: string;
}

export interface StoreMeta {
  slug: string;
  name: string;
  domain: string;
  pdpUrl: string;
  country: string;
  priority: 'Tinggi' | 'Sedang';
  category: string;
  theme: string;
  revenue?: string;
  /** "Kenapa layak diaudit" from the prospect list. */
  auditNote: string;
}

export interface Brand {
  font: FontPair;
  /** All colours must give ≥4.5:1 text contrast on `bg`/`surface` (ink, muted) and on `cta` (ctaInk). */
  colors: {
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    line: string;
    accent: string;
    cta: string;
    ctaInk: string;
  };
  radius: 'sharp' | 'soft' | 'round';
  /** Text wordmark (we never copy the client's logo file). */
  wordmark: string;
  wordmarkStyle?: 'serif' | 'sans' | 'caps' | 'condensed';
  announcement?: Fact;
  nav: string[];
}

export type ImageRole = 'packshot' | 'lifestyle' | 'detail' | 'scale' | 'in-use' | 'infographic' | 'back' | 'contents';
/**
 * A gallery slot, in display order. Either a real product image by its downloaded index
 * (src/assets/pdp/<slug>/img-<n>.*), or a recommended shot the store doesn't have yet (rendered as a
 * labelled placeholder: part of the pitch). The first slot must be a real image.
 */
export type PdpImage = { n: number; alt: string; role: ImageRole } | { recommend: string; role: ImageRole };

export interface OptionValue {
  label: string;
  /** CSS colour for swatches. */
  swatch?: string;
  /** Image number to show when selected. */
  image?: number;
  badge?: string;
  note?: string;
}
export interface ProductOption {
  name: string;
  display: 'swatch' | 'chip' | 'card';
  values: OptionValue[];
}
export interface Variant {
  /** Option values in the same order as `options`. */
  options: string[];
  price: number;
  compareAt?: number;
  available: boolean;
}

export interface Product {
  title: string;
  /** Collection the product sits in, for the breadcrumb (English, e.g. "Wall ovens"). */
  collection: string;
  /** Short qualifier under the title (model, ref, size, flavour). */
  subtitle?: string;
  vendor?: string;
  currency: Currency;
  images: PdpImage[];
  options: ProductOption[];
  variants: Variant[];
  /** Real rating only (scraped from the live PDP); omit if the store shows none. */
  rating?: { average: number; count: number; source: string };
  /** 3–4 short benefit bullets under the title. */
  highlights: string[];
  /** Short paragraph (from the store's description, tightened). */
  summary: string;
  badges?: string[];
  /** Price context: unit price, "per serving", "was … in-store" etc. */
  priceNote?: Fact;
}

export interface PurchaseMode {
  id: string;
  label: string;
  /** e.g. 0.15 for 15% off; omit for no discount. */
  discount?: number;
  detail?: string;
  badge?: string;
}

export interface BuyBox {
  ctaLabel: string;
  /** Secondary action for high-ticket/consultative products (book a call, make an offer, enquire). */
  secondaryCta?: { label: string; note?: string };
  purchaseModes?: PurchaseMode[];
  quantity?: boolean;
  /** Instalments (Afterpay/Klarna/Affirm/Shop Pay). Price is divided automatically. */
  instalments?: { provider: string; count: number; verified: boolean };
  delivery: Fact;
  returns: Fact;
  guarantee?: Fact;
  /** Trust row under the CTA: 3–4 items. */
  trust: { icon: IconName; label: string; verified: boolean }[];
  /** Low-stock or demand signal. Only real data (e.g. "Only 1 in stock" for a unique pre-owned piece). */
  urgency?: Fact;
  /** Free-shipping threshold in store currency, drives the progress hint. */
  freeShippingOver?: number;
}

export type Module =
  | { kind: 'benefits'; title: string; items: { icon: IconName; title: string; body: string }[] }
  | { kind: 'story'; eyebrow?: string; title: string; body: string; image?: number; imageAlt?: string; reverse?: boolean }
  | { kind: 'stats'; items: { value: string; label: string; verified: boolean }[] }
  | { kind: 'specs'; title: string; groups: { name: string; rows: [string, string][] }[] }
  | { kind: 'sizeGuide'; title: string; unit: string; columns: string[]; rows: string[][]; fitNote?: string; modelNote?: Fact }
  | { kind: 'condition'; title: string; grade: string; gradeScale?: string[]; items: { label: string; value: string }[]; note?: Fact }
  | { kind: 'included'; title: string; items: { label: string; detail?: string }[] }
  /** `proposed`: the process is our suggested copy, not read from the store (renders a confirmation note). */
  | { kind: 'steps'; title: string; intro?: string; proposed?: boolean; items: { title: string; body: string }[] }
  | { kind: 'comparison'; title: string; columns: [string, string]; rows: { label: string; a: string | boolean; b: string | boolean }[] }
  | { kind: 'crossSell'; title: string; mode: 'bundle' | 'addons'; note?: string; items: { title: string; price?: number; detail?: string }[] }
  | { kind: 'reviews'; title: string; samples: { title: string; body: string; name: string; meta?: string; rating: number }[] }
  | { kind: 'ugc'; title: string; body?: string }
  | { kind: 'faq'; title: string; items: { q: string; a: string }[] }
  | { kind: 'cta'; title: string; body: string; label: string };

export interface Change {
  /** Area of the page, e.g. "Buy box", "Gallery", "Above the fold". */
  area: string;
  before: string;
  after: string;
  why: string;
  /** Research backing (grip.tools / Baymard / Spiegel etc.). */
  evidence?: string;
}

export interface PdpRevamp {
  store: StoreMeta;
  brand: Brand;
  product: Product;
  buyBox: BuyBox;
  /** Below-the-fold sections in order. */
  modules: Module[];
  /** The CRO change log shown on the compare page (6–10 items, most impactful first). */
  changes: Change[];
  /** One-line headline of the revamp strategy for the overview. */
  strategy: string;
}

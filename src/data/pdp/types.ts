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
export type FontPair = 'editorial' | 'luxury' | 'athletic' | 'modern' | 'warm' | 'classic' | 'didone' | 'grotesk' | 'stencil';

/**
 * Art direction: the brand's visual language beyond colours. It changes composition, not content:
 * section rhythm, image framing, card vs hairline treatment, numbering, textures (pdp-dir.css).
 *  couture    gowns & occasion wear: arched frames, shimmer, centred ornament headings
 *  vault      luxury watches & jewellery: deep bands, guilloché, gold hairlines, roman numerals
 *  editorial  fashion boutiques: magazine grid, oversized numerals, offset frames
 *  blueprint  appliances: grid paper, mono labels, dimension rules
 *  studio     architecture & furniture: calm, airy, thin rules, material-led
 *  arena      gym, moto, performance: dark, condensed caps, diagonal cuts
 *  fieldkit   military vehicles & surplus: stencil, data plates, hazard tape
 *  homestead  country apparel: paper grain, stamps, double rules
 *  patisserie bakery & gifting: pastel, scalloped edges, gift-card warmth
 *  pop        playful food & snacks: colour blocks, thick outlines, stickers
 */
export type Direction = 'couture' | 'vault' | 'editorial' | 'blueprint' | 'studio' | 'arena' | 'fieldkit' | 'homestead' | 'patisserie' | 'pop';
export interface Art {
  direction: Direction;
  /** Deep brand colour for dramatic bands (signature, stats, final CTA) and the text on it (≥4.5:1). */
  deep: string;
  deepInk: string;
  /** Soft brand tint for alternate section bands (text uses ink/muted on it, ≥4.5:1). */
  tint: string;
}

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
  /** The store's name as set in its header. Alt text of the logo (src/data/pdp/logo.ts), or shown as text when the store has no logo file. */
  wordmark: string;
  wordmarkStyle?: 'serif' | 'sans' | 'caps' | 'condensed';
  art: Art;
  announcement?: Fact;
  nav: string[];
}

export type ImageRole = 'packshot' | 'lifestyle' | 'detail' | 'scale' | 'in-use' | 'infographic' | 'back' | 'contents';
/**
 * A gallery slot, in display order, by image number (src/assets/pdp/<slug>/img-<n>.*).
 * Numbering: 1–99 the product's own photos, 101+ photos of the store's other products, 201+ graphics we
 * designed from the store's own photos and data (`designed: true`, e.g. a dimensions or features card).
 * The first slot must be one of the store's photos.
 */
export interface PdpImage {
  n: number;
  alt: string;
  role: ImageRole;
  designed?: boolean;
}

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
  /**
   * Sibling products picked like an option: flavours or colourways the store sells as separate products (the live
   * PDP's "Choose your flavour"). Real products of the store only: name, image (101+, or 1 for this product) and url
   * from its JSON. Exactly one item is `current`. Rendered above the options; the others link to their live pages.
   */
  siblings?: { label: string; items: { name: string; image: number; url?: string; current?: boolean; tag?: string; note?: string }[] };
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
  /** Business days from order to delivery, from the store's own delivery copy; renders a live
   *  "Arrives Tue 15 – Fri 18 Dec" estimate. Omit for pickup-only or quote-on-request delivery. */
  eta?: { min: number; max: number; verified: boolean };
  /** Express wallet button under the CTA (Shopify dynamic checkout), e.g. "Shop Pay". */
  express?: { label: string; verified: boolean };
}

/**
 * The brand's signature module: one interactive or editorial set piece that answers this product's
 * biggest purchase question in the brand's own voice. Rendered as a full-bleed deep band.
 *  eventPlanner  "Will it arrive in time?": a date → order-by date, from real lead times
 *  fitCheck      "Will it fit?": the shopper's measurements against the product's real cut-out/footprint
 *  dossier       "Is it genuine / what condition?": a provenance or inspection file of verified facts
 *  lookbook      "What does it go with?": a styled photo with hotspots on real store products
 *  giftNote      "Can I send it as a gift?": a live preview of the handwritten card
 *  nutrition     "What's in it?": the real nutrition panel, set like the pack
 */
export type Signature =
  | {
      kind: 'eventPlanner';
      eyebrow: string;
      title: string;
      body: string;
      /** e.g. "Prom date", "Need it by". */
      dateLabel: string;
      /** Business days from order until it is with the shopper (production + transit), from verified copy. */
      leadDays: [number, number];
      /** Days to keep free before the date (alterations, styling) and what they are for. */
      bufferDays?: number;
      bufferLabel?: string;
      source: Fact;
    }
  | {
      kind: 'fitCheck';
      eyebrow: string;
      title: string;
      body: string;
      unit: 'in' | 'cm';
      /** The space the shopper needs, from the spec sheet: their measurement must be ≥ min (and ≤ max if set). */
      dims: { label: string; min: number; max?: number; hint?: string }[];
      source: Fact;
      image?: number;
    }
  | {
      kind: 'dossier';
      eyebrow: string;
      title: string;
      body?: string;
      /** Reference line on the file, e.g. "Ref. 124060 LN · Card dated May 2021". */
      ref: string;
      /** Seal text, e.g. "Authenticated". */
      seal: string;
      fields: { label: string; value: string; verified: boolean }[];
      image?: number;
    }
  | {
      kind: 'lookbook';
      eyebrow: string;
      title: string;
      body?: string;
      /** A styled photo of the product (1–99) or the store's other products (101+). */
      image: number;
      /** Hotspots in % of the image box. Each is a real product of the store (title, price, url from its JSON). */
      spots: { x: number; y: number; title: string; price?: number; url?: string; image?: number }[];
    }
  | {
      kind: 'giftNote';
      eyebrow: string;
      title: string;
      body: string;
      maxLength: number;
      placeholder: string;
      signOff: string;
      image?: number;
    }
  | {
      kind: 'nutrition';
      eyebrow: string;
      title: string;
      body?: string;
      serving: string;
      rows: { label: string; value: string; dv?: string; indent?: boolean; bold?: boolean }[];
      footnote?: string;
      image?: number;
    };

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
  /** Items are real products from the same store (`image` 101+, `url` on the store) or, for a service with no
   *  product photo, a designed card (`image` 201+). Prices are the store's own, in its currency. */
  | {
      kind: 'crossSell';
      title: string;
      mode: 'bundle' | 'addons';
      note?: string;
      items: { title: string; price?: number; detail?: string; image: number; url?: string }[];
    }
  | { kind: 'reviews'; title: string; samples: { title: string; body: string; name: string; meta?: string; rating: number }[] }
  /** Photo wall. Until the store collects customer photos it shows the store's own photos (`images`), labelled as such. */
  | { kind: 'ugc'; title: string; body?: string; images: number[] }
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
  /** Rendered after the first module. */
  signature: Signature;
  /** The CRO change log shown on the compare page (6–10 items, most impactful first). */
  changes: Change[];
  /** One-line headline of the revamp strategy for the overview. */
  strategy: string;
}

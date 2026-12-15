/**
 * Our portfolio: the 20 PDP redesigns, shaped for the marketing site (home, case studies, swipe files,
 * service showcases, logo walls).
 *
 * Everything is derived from src/data/pdp (store, strategy, change log, screenshots, art direction) and from
 * the lab measurements in src/data/pdp/vitals.ts. The only hand-typed data here is the English industry
 * label, so the site can never claim a result we didn't produce. The stores are prospects: these are
 * redesign concepts built on their real products, not launched client work, and the copy says so.
 */
import type { ImageMetadata } from 'astro';
import { revamps } from './pdp';
import { productImage, screenshot, type ShotName } from './pdp/assets';
import { vitals, vitalsMeta, type Vitals } from './pdp/vitals';
import type { Change, Direction, PdpRevamp } from './pdp/types';

export const industries = ['Apparel', 'Footwear', 'Watches & Jewelry', 'Home & Appliances', 'Food', 'Fitness', 'Vehicles'] as const;
export type Industry = (typeof industries)[number];

const industryOf: Record<string, Industry> = {
  'glass-slipper': 'Apparel',
  'body-basics': 'Fitness',
  alsurplus: 'Home & Appliances',
  'alabama-appliance': 'Home & Appliances',
  'affordable-swiss': 'Watches & Jewelry',
  'elsewhere-pods': 'Home & Appliances',
  kachel: 'Apparel',
  oppspot: 'Apparel',
  hayaa: 'Apparel',
  'wicked-gear': 'Footwear',
  kloth: 'Apparel',
  'dovetail-social': 'Food',
  'collectors-watches': 'Watches & Jewelry',
  'fare-dinkum': 'Apparel',
  pinkhill: 'Footwear',
  maddaloni: 'Watches & Jewelry',
  'vsr-imports': 'Vehicles',
  'hella-heels': 'Footwear',
  'really-well-made': 'Home & Appliances',
  lume: 'Food',
};

/** Display names for the art directions (pdp-dir.css), used as a "Style" facet and tag. */
export const styleLabels: Record<Direction, string> = {
  couture: 'Couture',
  vault: 'Vault',
  editorial: 'Editorial',
  blueprint: 'Blueprint',
  studio: 'Studio',
  arena: 'Arena',
  fieldkit: 'Field kit',
  homestead: 'Homestead',
  patisserie: 'Pâtisserie',
  pop: 'Pop',
};

export interface Metric {
  value: string;
  label: string;
}

export interface Work {
  slug: string;
  brand: string;
  product: string;
  country: string;
  industry: Industry;
  style: string;
  /** Brand colours for tinted cards and wordmarks. */
  colors: { deep: string; deepInk: string; tint: string; accent: string };
  strategy: string;
  changes: Change[];
  /** The store's first product photo (cards, backgrounds). */
  photo: ImageMetadata;
  shots: Record<ShotName, ImageMetadata>;
  vitals?: { before: Vitals; after: Vitals };
  /** One-line, honest result for cards: measured numbers only. */
  headline: string;
  metrics: Metric[];
  href: string;
  compareHref: string;
  /** The live store's product page: only its hostname is shown (in a frame's address bar), never linked. */
  storeUrl: string;
}

const shotNames: ShotName[] = ['before', 'after'].flatMap((v) =>
  ['desktop', 'mobile'].flatMap((d) => ['fold', 'full'].map((s) => `${v}-${d}-${s}` as ShotName)),
);

const secs = (n: number) => `${n.toFixed(1)} s`;

function metricsFor(r: PdpRevamp, v?: Work['vitals']): Metric[] {
  const m: Metric[] = [{ value: String(r.changes.length), label: 'CRO changes, each with the reason and research behind it' }];
  if (v) {
    m.push(
      { value: `${v.before.perf} → ${v.after.perf}`, label: 'Lighthouse mobile performance score' },
      { value: `${secs(v.before.lcp)} → ${secs(v.after.lcp)}`, label: 'Largest Contentful Paint (mobile lab)' },
      { value: `${Math.round(v.before.kb).toLocaleString('en-US')} → ${Math.round(v.after.kb).toLocaleString('en-US')} KB`, label: 'Page weight on first load' },
    );
  }
  return m;
}

function toWork(r: PdpRevamp): Work {
  const slug = r.store.slug;
  const industry = industryOf[slug];
  if (!industry) throw new Error(`[work] no industry for ${slug}`);
  const shots = Object.fromEntries(
    shotNames.map((n) => {
      const img = screenshot(slug, n);
      if (!img) throw new Error(`[work] missing screenshot ${slug}/${n}`);
      return [n, img];
    }),
  ) as Record<ShotName, ImageMetadata>;
  const v = vitals[slug];
  const headline = v
    ? `Lighthouse mobile ${v.before.perf} → ${v.after.perf}, LCP ${secs(v.before.lcp)} → ${secs(v.after.lcp)}`
    : `${r.changes.length} CRO changes to the product page`;
  return {
    slug,
    brand: r.store.name,
    product: r.product.title,
    country: r.store.country,
    industry,
    style: styleLabels[r.brand.art.direction],
    colors: { deep: r.brand.art.deep, deepInk: r.brand.art.deepInk, tint: r.brand.art.tint, accent: r.brand.colors.accent },
    strategy: r.strategy,
    changes: r.changes,
    photo: productImage(slug, r.product.images[0]!.n),
    shots,
    vitals: v,
    headline,
    metrics: metricsFor(r, v),
    href: `/case-studies/${slug}/`,
    compareHref: `/pdp-revamp/${slug}/compare/`,
    storeUrl: r.store.pdpUrl,
  };
}

/** All redesigns, in the prospect list's order. */
export const work: Work[] = revamps.map(toWork);

export const workBySlug = (slug: string): Work => {
  const w = work.find((x) => x.slug === slug);
  if (!w) throw new Error(`[work] unknown slug ${slug}`);
  return w;
};

/** The `count` redesigns after `current`, wrapping around. */
export const nextWork = (current: Work, count = 2): Work[] => {
  const i = work.indexOf(current);
  return Array.from({ length: Math.min(count, work.length - 1) }, (_, k) => work[(i + 1 + k) % work.length]!);
};

/** Picks redesigns by slug, in the order given (for hand-curated rows). */
export const pick = (...slugs: string[]): Work[] => slugs.map(workBySlug);

const measured = work.filter((w) => w.vitals);
const avg = (f: (w: Work) => number) => measured.reduce((s, w) => s + f(w), 0) / Math.max(1, measured.length);

/** Portfolio-wide numbers, all counted or measured (see vitalsMeta for how). */
export const portfolio = {
  stores: work.length,
  countries: new Set(work.map((w) => w.country.replace(/\s*\(.*\)$/, ''))).size,
  industries: new Set(work.map((w) => w.industry)).size,
  changes: work.reduce((s, w) => s + w.changes.length, 0),
  measured: measured.length,
  perfBefore: Math.round(avg((w) => w.vitals!.before.perf)),
  perfAfter: Math.round(avg((w) => w.vitals!.after.perf)),
  lcpBefore: avg((w) => w.vitals!.before.lcp),
  lcpAfter: avg((w) => w.vitals!.after.lcp),
  kbBefore: avg((w) => w.vitals!.before.kb),
  kbAfter: avg((w) => w.vitals!.after.kb),
  method: vitalsMeta,
};

/* ------------------------------------------------------------- leak types */

/**
 * Groups the free-text change areas into the leak types a buyer would recognise. Ordered: the first
 * rule that matches wins (so "Title & discount" counts as price, "Specs & size" as sizing).
 */
const leakRules: [string, RegExp][] = [
  ['Delivery, returns & warranty', /deliver|ship|return|refund|pickup|lead time|warrant|guarantee/i],
  ['Price, offer & payment', /price|currency|pay|total cost|\$0|discount|promotion|purchase type/i],
  ['Trust & reviews', /trust|review|social proof|showroom|condition/i],
  ['Images & gallery', /gallery|image|photo/i],
  ['Sizes, variants & stock', /size|fit|variant|colou?r|finish|picker|sold|stock/i],
  ['Mobile layout & clutter', /mobile|overlay|floating|widget|layout|platform|empty|broken/i],
  ['Buy box & calls to action', /cta|buy box|button|announcement|cross-sell/i],
  ['Product info & brand', /title|description|spec|info|copy|facts|nutrition|allergen|benefit|brand|theme|typograph|story|group-wide/i],
];

export const leakTypeOf = (area: string): string => leakRules.find(([, re]) => re.test(area))?.[0] ?? 'Other';

/** Every change we made, counted by leak type, most common first. */
export const leakTypes: { type: string; count: number; share: number }[] = (() => {
  const counts = new Map<string, number>();
  for (const w of work) for (const c of w.changes) counts.set(leakTypeOf(c.area), (counts.get(leakTypeOf(c.area)) ?? 0) + 1);
  const total = portfolio.changes;
  return [...counts]
    .map(([type, count]) => ({ type, count, share: count / total }))
    .sort((a, b) => b.count - a.count);
})();

/** Stores per industry, most first. */
export const industryMix: { industry: Industry; count: number }[] = industries
  .map((industry) => ({ industry, count: work.filter((w) => w.industry === industry).length }))
  .sort((a, b) => b.count - a.count);

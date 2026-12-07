import type { CaseItem, GalleryBlock, Metric, Quote } from './services';
import { pick, portfolio, workBySlug, type Work } from './work';

/** Our redesign's case-study URL (src/data/work.ts); throws on an unknown slug. */
export const workHref = (slug: string): string => workBySlug(slug).href;

/** Gallery cards from our redesigns: first mobile screen, product, honest tag line. */
export const galleryOf = (...slugs: string[]): GalleryBlock['items'] =>
  pick(...slugs).map((w) => ({
    brand: w.brand,
    title: w.product,
    result: `${w.changes.length} CRO changes · ${w.style} style`,
    image: w.shots['after-mobile-fold'],
    href: w.href,
  }));

const metricOf = (w: Work): Metric =>
  w.vitals
    ? { value: `${w.vitals.before.perf} → ${w.vitals.after.perf}`, label: 'Lighthouse mobile score, live page vs our redesign', brand: w.brand }
    : { value: String(w.changes.length), label: 'CRO changes, each with the reason behind it', brand: w.brand };

/**
 * One of our redesigns as a services case study: the strategy, its first three changes and a measured
 * number. No quote and no revenue claim: these are concepts for prospects.
 */
export function caseOf(slug: string): CaseItem {
  const w = workBySlug(slug);
  const top = w.changes.slice(0, 3);
  return {
    brand: w.brand,
    title: `${w.product}: ${w.changes.length} changes to the product page`,
    body: [w.strategy],
    metric: metricOf(w),
    highlights: top.map((c) => c.area),
    callouts: top.map((c) => `**${c.area}.** ${c.after}`),
    image: w.shots['after-desktop-fold'],
    thumbs: ['8%', '30%', '55%'].map((y) => ({ src: w.shots['after-desktop-full'], position: `50% ${y}` })),
    href: w.href,
    linkLabel: `See the ${w.brand} redesign →`,
  };
}

/** Result tiles: lab-measured where we have numbers, counted otherwise. */
export const resultTiles: Metric[] = [
  { value: String(portfolio.stores), label: `Live Shopify product pages redesigned, in ${portfolio.countries} countries` },
  { value: String(portfolio.changes), label: 'CRO changes, each written up with its reason' },
  ...(portfolio.measured
    ? [
        { value: `${portfolio.perfBefore} → ${portfolio.perfAfter}`, label: 'Average Lighthouse mobile score, live vs redesign' },
        { value: `${portfolio.lcpBefore.toFixed(1)} → ${portfolio.lcpAfter.toFixed(1)}`, unit: 's', label: 'Average time to show the main image (LCP)' },
      ]
    : []),
];

/** Quotes reused on several service pages. */
export const quotes = {
  pinto: {
    quote:
      'The team are CRO specialists, reliable and a lot of fun to work with! Over the years, SplitBase helped us optimize our new homepage + bundles flow, amongst other things, which has helped **increase monthly revenue by $800,000+**.',
    name: 'Stephen Pinto',
    role: 'Director of Product Management',
    brand: 'Dr. Squatch',
  },
  bobby: {
    quote:
      'The end-to-end experience of working with the SplitBase team was incredible. The level of attention to detail that went into tests and landing pages is above and beyond.',
    name: 'Bobby M.',
    role: 'VP of Digital',
    brand: 'Laura Geller',
    result: '43% Conversion Rate Increase',
  },
  steph: {
    quote:
      'The SplitBase team are experts in developing clear conversion strategies that will **drive immediate impact for the business.** Along with this their attention to detail and thoughtful approach to the UI and UX of our website helped improve our overall conversions.',
    name: 'Steph Smith',
    role: 'VP of Marketing, Hyperice',
    brand: 'Hyperice',
    result: '78x ROI on CRO',
  },
  anthony: {
    quote:
      '**Working with SplitBase has been a game-changer for us.** Their comprehensive redesign of our main landing page boosted our conversion rate and allowed us to scale to new heights.',
    name: 'Anthony Rumbello',
    role: 'Founder & CEO, NeuroMD',
    brand: 'NeuroMD',
    result: '+55.3% conversion rate',
  },
  pintoShort: {
    quote:
      'The team are CRO specialists, reliable and a lot of fun to work with. SplitBase helped us optimize our new homepage and bundles flow, **which has helped increase monthly revenue by $800,000+.**',
    name: 'Stephen Pinto',
    role: 'Director of Product Management, Dr. Squatch',
    brand: 'Dr. Squatch',
    result: '+$800,000 a month',
  },
  joe: {
    quote:
      'Improvements in subscription and overall site performance have **allowed us to open up top of funnel budgets and invest more in growth.**',
    name: 'Joe Cornfield',
    role: 'CMO, Transparent Labs',
    brand: 'Transparent Labs',
    result: '+73% subscription rate, and more budget for top of funnel',
  },
  sunny: {
    quote:
      "Since working with SplitBase we've seen significant improvements across every metric, including AOV and conversion rate. We also appreciate the rapid turnaround in communication for ad hoc help with any conversion and site-related issues that come up.",
    name: 'Sunny Gosain',
    role: 'COO, Moon Pod',
    brand: 'Moon Pod',
    result: '$3.3M in additional revenue from CRO',
  },
} satisfies Record<string, Quote>;

export const faqDirectory = { text: 'Want more answers first?', link: { label: 'Browse our FAQ directory →', href: '/faqs-directory' } };
export const auditAside = { text: 'Not ready for a program?', link: { label: 'Start with a CRO audit →', href: '/cro-audit' } };

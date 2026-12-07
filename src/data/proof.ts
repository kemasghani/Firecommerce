/**
 * Social proof shared across pages: client logos, testimonials, partners, headline stats.
 * Service pages reuse these lists. Edit them here, not in the markup.
 * Logos and stats come from our own redesigns (src/data/work.ts); testimonials are the clone's originals.
 */
import { portfolio, work } from './work';

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  result?: string;
  /** Brand shown as a logo placeholder at the bottom of the card. */
  brand: string;
}

export interface Stat {
  value: string;
  body: string;
}

export interface Partner {
  name: string;
  /** Short monogram rendered inside the placeholder badge until a real logo exists. */
  mark: string;
}

/** Wordmarks of the stores whose product pages we redesigned (src/data/work.ts). */
export const clientLogos: string[] = work.map((w) => w.brand);

export const testimonials: Testimonial[] = [
  {
    name: 'Robbi Webb',
    role: 'VP of Ecommerce',
    quote:
      '“Their deep understanding of our brand and dedication to innovation have made them a valued extension of our team, consistently delivering meaningful results.”',
    result: '28% increase in conversions',
    brand: 'amika',
  },
  {
    name: 'Stephen Pinto',
    role: 'Director of Product Management',
    quote:
      '“The team are CRO specialists, reliable and a lot of fun to work with! Over the years, SplitBase helped us optimize our new homepage + bundles flow, amongst other things, which has helped increase monthly revenue by $800,000+.”',
    brand: 'Dr. Squatch',
  },
  {
    name: 'Bobby M.',
    role: 'VP of Digital - Laura Geller',
    quote:
      '“The end-to-end experience of working with the SplitBase team was incredible. The level of attention to detail that went into tests and landing pages is above and beyond.”',
    result: '43% Conversion Rate Increase',
    brand: 'Laura Geller',
  },
  {
    name: 'Diego Camejo',
    role: 'Founder & CEO',
    quote:
      '“I think SplitBase is the first agency we’ve worked with that actually delivered on what they promised and had a positive impact on our business.”',
    result: 'Over $100,000 / month in additional revenue generated',
    brand: "She's Waisted",
  },
  {
    name: 'Anthony Rumbello',
    role: 'Founder & CEO, NeuroMD',
    quote:
      '“Working with SplitBase has been a game-changer for us. They boosted our conversion rate and allowed us to scale to new heights”',
    result: '55.3% conversion rate increase',
    brand: 'NeuroMD',
  },
  {
    name: 'Sharon Pak',
    role: 'Co-Founder, INH Hair',
    quote: '“I can’t rave more about the SplitBase team and the value we have gained”',
    result: '6 figures in additional revenue generated',
    brand: 'INH Hair',
  },
];

/** Counted or lab-measured across our redesigns; nothing estimated. */
export const headlineStats: Stat[] = [
  {
    value: `${portfolio.stores} stores`,
    body: `Live Shopify product pages from ${portfolio.countries} countries and ${portfolio.industries} industries, each rebuilt on the store’s own products, copy and photos, with a before & after you can open.`,
  },
  {
    value: `${portfolio.changes} changes`,
    body: 'Every change is written down with what was there before, what we did, and why, so a team can ship it, test it or argue with it.',
  },
  portfolio.measured
    ? {
        value: `${portfolio.perfBefore} → ${portfolio.perfAfter}`,
        body: `Average Lighthouse mobile performance score, live page vs our redesign, across ${portfolio.measured} measured product pages (${portfolio.method.measured}).`,
      }
    : { value: '95+', body: 'Lighthouse mobile performance on every redesign, with no layout shift and under 15 KB of JavaScript.' },
];

export const partners: Partner[] = [
  { name: 'Shopify Plus', mark: 'S+' },
  { name: 'Heatmap.com', mark: 'H' },
  { name: 'Intelligems', mark: 'IG' },
  { name: 'VWO', mark: 'VWO' },
  { name: 'Convert', mark: 'CV' },
];

export const ctaChecklist: string[] = [
  '10+ years of experience',
  'Senior team of conversion strategists, conversion designers, copywriters, developers and data analysts',
  'Programs engineered to increase CVR, AOV & LTV',
];

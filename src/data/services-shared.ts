import type { Quote } from './services';

/** Case studies that exist as their own route. Everything else links to the case-study index. */
const CASE_STUDY_SLUGS = new Set(['riddle-oil', 'dr-squatch', 'hyperice', 'ancestral-supplements', 'laura-geller']);

export function caseHref(slug: string): string {
  return CASE_STUDY_SLUGS.has(slug) ? `/case-studies/${slug}` : '/case-studies';
}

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

/** Headline result tiles shared by the Shopify CRO and CRO audit pages. */
export const resultTiles = [
  { brand: 'Dr. Squatch', value: '+$800,000', unit: '/month', label: 'Additional monthly revenue' },
  { brand: 'Transparent Labs', value: '+73%', label: 'Subscription rate increase that opened up ad budget' },
  { brand: 'Hyperice', value: '78x', label: 'ROI on CRO investment' },
  { brand: 'Moon Pod', value: '+$273,000', unit: '/month', label: 'Added revenue, lower CAC' },
  { brand: 'Snow', value: '+25%', label: 'Meta ROAS increase' },
];

export const faqDirectory = { text: 'Want more answers first?', link: { label: 'Browse our FAQ directory →', href: '/faqs-directory' } };
export const auditAside = { text: 'Not ready for a program?', link: { label: 'Start with a CRO audit →', href: '/cro-audit' } };

/**
 * Social proof shared across pages: client logos, testimonials, partners, headline stats.
 * Service pages reuse these lists. Edit them here, not in the markup.
 */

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

export const clientLogos: string[] = [
  'ButcherBox', 'amika', 'Glamnetic', 'DIFF Eyewear', "Kiehl's", "L'Oréal",
  'Mackage', 'BODi', 'Moon Pod', 'Snow', 'Dr. Squatch', 'Transparent Labs',
  'Grinds', 'Hyperice', 'Oakcha', 'Manduka', 'Once Upon a Farm', 'Pela',
  'Riddle', 'RMS Beauty', 'Collars & Co.', 'Sunday Riley', 'Breeo', "Dr. Harvey's",
  'Ancestral Supplements', 'Legion', "She's Waisted", 'Vyper Industrial', 'Hyperice Pro', 'Renpho',
];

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

export const headlineStats: Stat[] = [
  {
    value: '6–10x ROI',
    body: 'Brands working with SplitBase see an average 6–10x ROI on their investment in CRO (and often, much more) within their first 3 months of optimization. It’s a service that pays for itself.',
  },
  {
    value: '10 Years',
    body: 'SplitBase has been optimizing and redesigning websites of leading 8- and 9-figure brands since 2015. Over a decade of experience you can count on.',
  },
  {
    value: '100%',
    body: 'All of our CRO clients onboarded in 2023, 2024 and 2025 have achieved results leading to a revenue increase within the first 90 days of working together.',
  },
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

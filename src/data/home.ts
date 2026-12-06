/** Homepage copy. Sections receive these objects as props. */

export interface CaseCard {
  brand: string;
  result: string;
  href: string;
  /** Hue (0–360) for the placeholder photo, so each card looks distinct until real photos exist. */
  hue: number;
}

export interface Program {
  icon: 'refresh' | 'tools' | 'cursor';
  tag?: string;
  title: string;
  body: string;
  href: string;
}

export interface Pillar {
  id: 'patterns' | 'perception' | 'proof';
  title: string;
  /** Paragraphs. `**bold**` spans are rendered as <strong>, `_italic_` as <em>. */
  paragraphs: string[];
}

export interface Faq {
  q: string;
  /** Plain text, or HTML for answers that contain links. */
  a: string;
}

export const hero = {
  eyebrow: 'Conversion Rate Optimization (CRO) Agency for Ecommerce',
  title: 'Brand-Aligned CRO Agency for 8 & 9 Figure Ecommerce Brands',
  body: "Your ad spend is growing, but conversion rates aren't keeping up. Somewhere between ad click and checkout, millions in revenue slip away. We help DTC brands convert more of the traffic they're already paying for using our 3Ps Method.",
};

export const caseCards: CaseCard[] = [
  { brand: 'Riddle Oil', result: '7 figures in revenue through CRO and a website redesign', href: '/case-studies/riddle-oil', hue: 18 },
  { brand: 'Dr. Squatch', result: '$800,000+/Month in revenue from conversion optimization', href: '/case-studies/dr-squatch', hue: 95 },
  { brand: 'Hyperice', result: '78x ROI on CRO initiatives', href: '/case-studies/hyperice', hue: 220 },
  { brand: 'Ancestral Supplements', result: '39% Increase in subscriptions', href: '/case-studies/ancestral-supplements', hue: 35 },
  { brand: 'Laura Geller', result: 'Landing pages increased conversions by 43%', href: '/case-studies/laura-geller', hue: 350 },
];

export const outcomes = ['Increase CVR, AOV & LTV', 'Increase Subscriptions', 'Elevate Your Brand'];

export const results = {
  title: 'Results so good 95% of brands keep working with us after 6 months',
  paragraphs: [
    "Surface-level testing delivers surface-level results. We optimize what actually drives revenue: offer strategy, purchasing paths, and product education. That's why winning brands work with SplitBase.",
    'We help brand owners, VPs and Directors of Ecommerce hit their goals.',
  ],
};

export const logosHeading = 'The CRO agency behind the fastest growing brands in ecommerce';

export const method = {
  title: 'Why top DTC brands choose full-business conversion optimization over typical testing',
  body: "Most agencies test elements. We solve scaling problems. Here's our 3Ps methodology that's generated $100M+ / year in additional revenue for brands scaling from $10M to $100M+",
  pillars: [
    {
      id: 'patterns',
      title: 'Patterns',
      paragraphs: [
        'Before we touch your site, we need to understand three types of patterns:',
        '**Behavioral patterns** show us how visitors behave.',
        "**Voice patterns** reveal what's happening in customers' minds.",
        '**Resistance patterns** uncover the friction points blocking purchases.',
      ],
    },
    {
      id: 'perception',
      title: 'Perception',
      paragraphs: [
        'The most overlooked conversion factor?\n**Brand perception.**',
        'Does your narrative resonate with customers? How are you positioned against competitors? How are you perceived?',
        'Sometimes your site works perfectly, but you lose customers because competitors _look_ stronger.',
        'We put brand at the core of our optimization methodology. We help you win.',
      ],
    },
    {
      id: 'proof',
      title: 'Proof',
      paragraphs: [
        'We A/B test the business elements that drive outcomes:',
        '**Offers** (subscriptions, upsells, bundles) to optimize AOV & LTV.',
        '**Pathways** (product discovery, customer journey, landing pages) to guide buyers.',
        '**Experiences** (copy, visuals, layout) that convert your audience.',
      ],
    },
  ] satisfies Pillar[],
};

export const testimonialsHeading =
  'Our programs are responsible for a combined $100M+ per year in additional revenue for our clients';

export const programs = {
  title: '3 ways our CRO agency can grow your brand',
  items: [
    {
      icon: 'refresh',
      tag: 'For $10M+ brands',
      title: 'Full-Site Optimization Program',
      body: 'If your goal is to convert more website visitors into customers with your existing traffic and your current website - we’ll help you reach your goals with an extensive site-wide conversion optimization and A/B testing program.',
      href: '/cro-services',
    },
    {
      icon: 'tools',
      title: 'Conversion-Focused Website Redesign',
      body: 'If you’re looking to redesign and elevate your website but you also want it to be engineered to increase your AOV, conversions, and sales - our Conversion Redesign program will do exactly that.',
      href: '/ecommerce-website-redesign',
    },
    {
      icon: 'cursor',
      tag: 'For $10M+ brands',
      title: 'Landing Page Design & Optimization',
      body: "Optimizing your ads is only half the battle. If your ad's post-click experience is a home page, collection page, or product page, you're leaving money on the table. Reduce Customer Acquisition Costs with custom landing pages.",
      href: '/landing-page-optimization',
    },
  ] satisfies Program[],
};

export const team = {
  title: 'A team of specialists for every project',
  body: 'Only the best: SplitBase’s clients benefit from a team of 7 specialists assigned to each project.',
  size: 12,
};

export const faqs = {
  title: 'Questions brands ask before hiring a CRO agency',
  items: [
    {
      q: 'What does a conversion rate optimization agency do?',
      a: 'A conversion rate optimization (CRO) agency finds out why visitors who could buy don’t, then tests changes that fix it. At SplitBase, every program starts with research: analytics, heatmaps, session recordings and customer surveys. That research becomes a roadmap ranked by revenue impact, and we A/B test what actually drives sales, like offers, purchasing paths and product education. Winning tests get implemented, and every result, win or loss, shapes the next test.',
    },
    {
      q: 'How is SplitBase different from other CRO agencies?',
      a: 'Most CRO agencies test page elements. We start from the business problem, like a best seller that converts poorly or paid traffic that leaves too fast, and test the offers, pathways and messaging that solve it. Your brand stays at the center of every change. It’s why 95% of brands keep working with us after six months.',
    },
    {
      q: 'Who do you work with?',
      a: '8- and 9-figure DTC ecommerce brands, most of them on Shopify, typically doing $10M or more a year. Clients include Dr. Squatch, L’Oréal, Once Upon a Farm, Amika, Beachbody and Transparent Labs.',
    },
    {
      q: 'How much does a CRO agency cost?',
      a: 'Our CRO programs typically run $8,500 to $15,000 a month, depending on your traffic and how many tests and landing pages you need. Larger programs cost more because they run more tests and build more pages, not because the strategy changes.',
    },
    {
      q: 'How long does it take to see results?',
      a: 'Every CRO client we onboarded in 2023, 2024 and 2025 saw a revenue increase within the first 90 days. On average, brands see a 6 to 10x return on their CRO investment within the first three months.',
    },
    {
      q: 'What testing tools do you use?',
      a: 'We’re official partners of Intelligems, VWO, Convert and Heatmap.com, and a Shopify Plus partner. Depending on the test, we run it on-site with a tool like Intelligems, or inside Meta for landing pages that get paid traffic.',
    },
    {
      q: 'Do you only run A/B tests?',
      a: 'No. Besides <a href="/cro-services">full-site testing programs</a>, we design and test <a href="/landing-page-optimization">landing pages for paid traffic</a> and run <a href="/ecommerce-website-redesign">conversion-focused website redesigns</a>.',
    },
  ] satisfies Faq[],
};

export const closingCta = {
  title: 'You can cross fingers hoping what you do next will increase site conversions, or you can work with us',
  body: 'Get in touch with one of our ecommerce growth experts to learn how we can help.',
};

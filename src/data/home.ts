/** Homepage copy. Sections receive these objects as props. Work shown here comes from src/data/work.ts. */
import { pick, portfolio, work, type Work } from './work';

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
  eyebrow: 'Product page CRO for Shopify brands',
  title: 'Product pages that turn paid clicks into revenue',
  body: 'Your ads bring the traffic. The product page decides whether it buys. We audit, redesign and measure Shopify product pages around one job: more visitors reaching checkout. Here are 20 real before & afters.',
};

/* ------------------------------------------------ PDP showcase: product window, data board, steps, film */

/** The hero's product window: an audit thread per store on the left, our redesigns on the right. */
export const studio = {
  label: 'Product page audit',
  threads: pick('lume', 'glass-slipper', 'collectors-watches', 'hella-heels').map((w) => ({
    work: w,
    prompt: `Audit the ${w.brand} product page`,
    findings: w.changes.slice(0, 3),
  })),
  grid: pick('lume', 'glass-slipper', 'collectors-watches', 'hella-heels', 'body-basics', 'kachel', 'vsr-imports', 'dovetail-social'),
};

/** Every redesign as a before/after pair of full-length mobile pages. Biggest speed gap first. */
export const wall = {
  eyebrow: `${portfolio.stores} before & afters`,
  title: 'Every product page, top to bottom',
  body: 'The live page next to our redesign, on a phone, scrolling all the way down. Open any pair to compare it side by side.',
  stores: [...work].sort((a, b) => (a.vitals?.before.perf ?? 100) - (b.vitals?.before.perf ?? 100)),
};

/** The data board: industry research (src/data/research.ts) next to our own numbers. */
export const intel = {
  eyebrow: 'The data',
  title: 'Where the product page loses the sale',
  body: 'Most of what makes shoppers leave can be answered before they ever reach checkout. Here is what that looks like on 20 real stores.',
};

/** Sticky steps: from a leaking product page to one that sells (one store, followed through). */
export const steps = {
  eyebrow: 'How it works',
  title: 'From a leaking product page to one that sells',
  store: 'hella-heels',
  items: [
    {
      title: 'Find where the page leaks',
      body: 'We read the live page the way a first-time buyer does, on a phone, and log every place a question goes unanswered or a promise contradicts the policy.',
      points: ['Mixed promises next to the buy button', 'Sizing, delivery and returns hidden in policies', 'A first image that loads in seconds, not instantly'],
      shot: 'before-desktop-fold',
    },
    {
      title: 'Rebuild it around the buy',
      body: 'The answers move into the buy box: a full size grid with stock per size, a size finder, delivery dates and the real return window, in the brand’s own style.',
      points: ['Every option visible, sold-out sizes marked', 'One clear call to action, repeated on scroll', 'Proof and policies beside the button, not below the fold'],
      shot: 'after-desktop-fold',
    },
    {
      title: 'Explain and measure every change',
      body: 'Each change ships with what was there, what we did and why. Then both pages go through the same Lighthouse lab test.',
      points: ['A written reason and source for each change', 'Before and after, side by side, mobile and desktop', 'Speed measured on both pages, never estimated'],
      shot: 'after-mobile-full',
    },
  ] as const,
};

export const film = {
  title: 'How we rebuild a product page, in 50 seconds',
  body: 'The live LÜME page, the problems we found, the redesign and the lab numbers. No voice-over: it plays muted.',
  src: '/video/firecommerce-pdp.mp4',
  poster: '/video/firecommerce-pdp.webp',
};

/** Redesigns in the hero marquee: a spread of industries and art directions. */
export const outcomes = ['Increase CVR, AOV & LTV', 'Increase Subscriptions', 'Elevate Your Brand'];

/** Three phones in the results panel: our redesigns' first mobile screens. */
export const resultScreens: Work[] = pick('lume', 'glass-slipper', 'body-basics');

export const results = {
  title: `${portfolio.stores} real product pages, rebuilt for conversion`,
  paragraphs: [
    `We took ${portfolio.stores} live Shopify product pages in ${portfolio.countries} countries, kept each store’s own products, policies and photos, and rebuilt them around what makes people buy: clear offers, honest delivery promises, sizing help and proof. ${portfolio.changes} changes in total, each with the reason behind it.`,
    portfolio.measured
      ? `Measured in the lab on the same products: the average mobile Lighthouse score went from ${portfolio.perfBefore} to ${portfolio.perfAfter}, and the main image now shows in ${portfolio.lcpAfter.toFixed(1)} s instead of ${portfolio.lcpBefore.toFixed(1)} s.`
      : 'Every redesign ships under our performance budget: Lighthouse 95+ on mobile and no layout shift.',
  ],
  cta: { label: 'See all 20 before & afters', href: '/case-studies' },
};

export const logosHeading = 'Product pages we have redesigned';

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

export const testimonialsHeading = 'What ecommerce teams say about this way of working';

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

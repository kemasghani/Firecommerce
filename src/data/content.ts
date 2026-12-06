/**
 * Copy and taxonomies for the content-driven routes: case studies, blog, podcast and swipe files.
 * The collection schemas in src/content.config.ts import the taxonomies from here, so a category
 * added here is immediately valid in frontmatter and shows up as a filter.
 */
import type { Link } from './site';

/* ---------------------------------------------------------------- blog */

export const blogCategories = [
  'User Experience & Web Design',
  'Research',
  'Landing Pages',
  'Ecommerce Growth Minutes',
  'CRO & A/B Testing',
  'Case Studies',
] as const;
export type BlogCategory = (typeof blogCategories)[number];

export const authors = {
  'Raphael Paulin-Daigle': { role: 'Founder and CEO of SplitBase' },
} as const satisfies Record<string, { role: string }>;
export type AuthorName = keyof typeof authors;
export const authorNames = Object.keys(authors) as [AuthorName, ...AuthorName[]];

export const blogPage = {
  title: 'Conversion optimization blog',
  description:
    'Conversion optimization, landing pages, A/B testing, copywriting and user experience strategies and processes to increase ecommerce conversions of DTC brands.',
  heading: 'Find out how we create CRO wins for ecommerce businesses, like clockwork.',
  body: 'Sign up below to get our newsletter and new blog posts in your inbox.',
  newsletterSuccess: 'Thanks! This is a demo clone, so you haven’t been subscribed to anything.',
  relatedHeading: 'Other posts you may like',
  postCta: {
    title: 'Want results like these on your site?',
    body: 'Get a research-backed plan for your store, built by the team that has run thousands of ecommerce experiments.',
    cta: { label: 'Get a free proposal', href: '/get-proposal' } satisfies Link,
  },
};

/* --------------------------------------------------------- case studies */

export const caseStudiesPage = {
  title: '20+ CRO Case Studies from 8 Figure DTC Brands',
  description:
    '"We Should\'ve Hired SplitBase Even Sooner!" Discover how we\'ve grown direct-to-consumer ecommerce companies by being their trusted agency partner for landing pages and conversion optimization',
  heading: '20+ CRO Case Studies from 8- & 9-Figure DTC Brands',
  body: 'Our ecommerce clients gain increased insights about their customers and their behaviors, reduced cost of customer acquisition, and exponential revenue lifts.',
  heroCta: { label: 'Book a Free Strategy Call', href: '/get-proposal' } satisfies Link,
  quotesHeading: 'Here’s what our clients say about us',
  /** Slugs whose testimonial is featured above the index, with the badge shown under each quote. */
  featuredQuotes: [
    { slug: 'dr-squatch', badge: '$9.6M+ from Conversion Optimization Program' },
    { slug: 'hyperice', badge: '78x ROI on CRO Program' },
  ],
  indexHeading: 'Ecommerce CRO Case Studies',
  closing: {
    title: 'Ready to join these brands with your own conversion optimization success story?',
    cta: { label: 'Request Your Free Proposal', href: '/get-proposal' } satisfies Link,
  },
};

export const caseStudyDetail = {
  continueLabel: 'Continue Reading',
  sections: { client: 'The Client', challenge: 'The Challenge', approach: 'The Solution', results: 'The Results' },
  closing: {
    body: 'Increase your conversions and AOV too. Request a free proposal.',
    cta: { label: 'Get a free proposal', href: '/get-proposal' } satisfies Link,
  },
  moreHeading: 'More Case Studies',
};

/* -------------------------------------------------------------- podcast */

export const podcastPage = {
  title: 'Minds of Ecommerce Podcast — Growth Strategies From 7, 8 & 9 Figure DTC Brand Leaders',
  description:
    'Hosted by SplitBase founder Raphael Paulin-Daigle, the Minds of Ecommerce podcast features founders and execs from brands like Dr. Squatch, Athletic Greens, and ILIA Beauty sharing the one growth strategy that scaled their DTC brand past 7 figures.',
  heading: 'Minds of Ecommerce Podcast',
  body: 'The podcast where founders and executives of million-dollar ecommerce businesses share in detail 1 key growth strategy that was critical for their success. No BS, no fluff. Actionable insights only.',
  host: 'With Raphael Paulin-Daigle, Founder of SplitBase',
  listen: [
    { label: 'Listen on Apple Podcasts', short: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/minds-of-ecommerce/id1477210651' },
    { label: 'Listen on Spotify', short: 'Spotify', href: 'https://open.spotify.com/show/1gVoOQAmWhXe24siHwyeCo' },
  ],
  episodesHeading: 'Latest Episodes',
};

/* ----------------------------------------------------------- swipe files */

export const swipeTypes = ['Landing Page', 'Navigation', 'Homepage', 'Cart', 'Collection Page', 'Product Page'] as const;
export const swipeIndustries = [
  'Kids',
  'Pet',
  'Food',
  'Health & Wellness',
  'Lifestyle',
  'Personal Care',
  'Home',
  'Apparel',
  'Beverage',
] as const;
export const swipeDevices = ['Desktop', 'Mobile'] as const;

export type SwipeType = (typeof swipeTypes)[number];
export type SwipeIndustry = (typeof swipeIndustries)[number];
export type SwipeDevice = (typeof swipeDevices)[number];

export const swipePage = {
  title: 'Swipe Files: 1,000+ DTC Landing Pages from 465+ Top Brands',
  description:
    'A collection of 1000+ mobile and desktop landing pages, PDPs, collection pages and e-commerce elements from DTC brands across the world.',
  heading: 'DTC Swipes by SplitBase',
  body: 'A collection of 1000+ landing pages, PDPs, collection pages and e-commerce elements from DTC brands across the world.',
  formHeading: 'Get the CRO Experts’ Take',
  formBody: 'Sign up to get free access to weekly teardowns of examples from the swipe file by CRO and landing page experts.',
  formSuccess: 'Thank you! This is a demo clone, so you haven’t been subscribed to anything.',
  filterLabel: 'Filter by',
};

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
  title: '20 Product Page Redesigns, Before and After | FireCommerce',
  description:
    'Twenty Shopify product pages rebuilt for conversion: the live page, our redesign, every change and the reason for it, and lab-measured speed before and after.',
  heading: '20 product pages, rebuilt for conversion',
  body: 'Real stores, real products, real screenshots. Each case shows the live product page, our redesign of it, every CRO change with the reasoning behind it, and Lighthouse numbers measured on both. These are redesign concepts for prospects, not launched client work, so you will find no revenue claims here.',
  heroCta: { label: 'Get a redesign like these', href: '/get-proposal' } satisfies Link,
  statsHeading: 'Across all 20 redesigns',
  indexHeading: 'Product page redesigns',
  closing: {
    title: 'Want your product page in this list, with live numbers next time?',
    cta: { label: 'Request your free proposal', href: '/get-proposal' } satisfies Link,
  },
};

export const caseStudyDetail = {
  continueLabel: 'See what changed',
  sections: { client: 'The store', challenge: 'What was holding the page back', approach: 'What we changed', results: 'What we measured' },
  /** Shown under the hero and in the results panel: these are concepts for prospects. */
  disclaimer:
    'Redesign concept for a prospect, built on the store’s real product, copy and photos. Not launched, so there are no conversion or revenue numbers yet; every number on this page is a lab measurement.',
  closing: {
    body: 'Want the same treatment, measured on your own traffic? Request a free proposal.',
    cta: { label: 'Get a free proposal', href: '/get-proposal' } satisfies Link,
  },
  moreHeading: 'More redesigns',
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

export const swipeDevices = ['Mobile', 'Desktop'] as const;
export type SwipeDevice = (typeof swipeDevices)[number];

export const swipePage = {
  title: 'Swipe File: 40 Redesigned Shopify Product Pages, Mobile & Desktop',
  description:
    'Every product page redesign we have built, as mobile and desktop first screens: 20 Shopify stores across apparel, footwear, watches, appliances, food, fitness and vehicles.',
  heading: 'The FireCommerce swipe file',
  body: 'The first screen of every product page we have redesigned, on mobile and desktop. Filter by industry or visual style, then open any one to see the live page next to ours.',
  formHeading: 'Get the teardown behind each one',
  formBody: 'Sign up for a weekly breakdown of one redesign from this file: what we changed and why.',
  formSuccess: 'Thank you! This is a demo clone, so you haven’t been subscribed to anything.',
  filterLabel: 'Filter by',
};

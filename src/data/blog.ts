/**
 * The blog's topic clusters and page copy. Every post belongs to exactly one cluster (its frontmatter `cluster`);
 * the hub, the topic pages, the breadcrumbs and the related-posts logic all read the clusters from here.
 * `pillar` is the cluster's most complete guide, linked first from its topic page.
 */
import { site, marketsLine } from './site';

export const clusterIds = ['cro', 'ai-commerce', 'cart-recovery', 'customer-experience', 'speed', 'development'] as const;
export type ClusterId = (typeof clusterIds)[number];

export interface Cluster {
  id: ClusterId;
  /** Short label for chips and breadcrumbs. */
  label: string;
  /** H1 of the topic page; carries the topic's head keyword. */
  heading: string;
  seoTitle: string;
  description: string;
  /** One paragraph under the topic page heading. */
  intro: string;
  pillar: string;
}

export const clusters: Record<ClusterId, Cluster> = {
  cro: {
    id: 'cro',
    label: 'CRO & product pages',
    heading: 'Shopify conversion rate optimization',
    seoTitle: 'Shopify CRO Guides: Product Pages, AOV and Testing',
    description:
      'Shopify CRO guides from product page specialists: the anatomy of a converting product page, a 50-point checklist, AOV, bundles, BNPL and mobile.',
    intro:
      'Where the sale is won or lost: the product page, the buy box and the offer. Each guide comes from the same work we do on every product page audit, written down with its sources.',
    pillar: 'shopify-product-page-cro',
  },
  'ai-commerce': {
    id: 'ai-commerce',
    label: 'AI & agentic commerce',
    heading: 'AI and agentic commerce for Shopify',
    seoTitle: 'AI Commerce for Shopify: Agents, AI Search and Sidekick',
    description:
      'How AI shopping agents, ChatGPT, Gemini and Copilot find, recommend and sell Shopify products, and what to fix in your store and product data first.',
    intro:
      'Shoppers now ask an assistant before they open a store. These guides cover what Shopify has shipped for AI agents, how AI search picks its sources, and where AI writing helps or hurts a product page.',
    pillar: 'shopify-agentic-storefronts',
  },
  'cart-recovery': {
    id: 'cart-recovery',
    label: 'Cart recovery',
    heading: 'Abandoned cart and checkout recovery',
    seoTitle: 'Abandoned Cart Recovery Guides for Shopify Stores (2026)',
    description:
      'Abandoned cart emails, flows, SMS and WhatsApp recovery, and the checkout fixes that stop shoppers leaving in the first place, for Shopify stores.',
    intro:
      'Most carts are left behind. Recovery messages win some back; fixing the reasons people leave wins more. These guides cover both, with the consent rules for our markets.',
    pillar: 'shopify-checkout-abandonment',
  },
  'customer-experience': {
    id: 'customer-experience',
    label: 'Customer experience',
    heading: 'Shopify customer experience',
    seoTitle: 'Shopify Customer Experience: Trust, Search, Accounts',
    description:
      'Trust signals, site search and filters, customer accounts and the post-purchase experience: the Shopify CX upgrades that lift conversion and repeat orders.',
    intro:
      'Conversion does not end at the buy button. Trust before the order, search while browsing, and a clear experience after it decide whether a first order becomes a customer.',
    pillar: 'ecommerce-trust-signals',
  },
  speed: {
    id: 'speed',
    label: 'Site speed',
    heading: 'Shopify speed and Core Web Vitals',
    seoTitle: 'Shopify Page Speed and Core Web Vitals Guides for 2026',
    description:
      'Shopify page speed guides: Core Web Vitals explained simply, fixes ranked by impact, app stack audits and what the research says one second is worth.',
    intro:
      'A fast product page is a calmer one to buy from. These guides explain the metrics, rank the fixes by impact, and stay honest about what speed data can and cannot prove.',
    pillar: 'shopify-page-speed',
  },
  development: {
    id: 'development',
    label: 'Development',
    heading: 'Shopify theme development and architecture',
    seoTitle: 'Shopify Theme Development Guides: Horizon to Hydrogen',
    description:
      'Shopify theme development in 2026: CLI and Git workflow, Horizon, custom vs premium themes, Scripts to Functions, Hydrogen vs Liquid and migrations.',
    intro:
      'The build decisions behind a store: how to work on a theme, what to build on, when custom or headless pays off, and what moving platform really involves.',
    pillar: 'shopify-theme-development',
  },
};

export const blogHub = {
  path: '/blog/',
  eyebrow: 'Blog',
  heading: 'The Shopify CRO blog',
  /** The word in the heading the audit mark brackets, and the auditor's note beside it. */
  headingMark: 'CRO',
  headingNote: 'conversion rate optimization',
  seoTitle: 'Shopify CRO Blog: Product Pages, Speed and AI Commerce',
  description:
    'Practical Shopify CRO guides: product pages, checkout and cart recovery, speed, AI commerce and theme development. Sourced numbers, no fluff.',
  body: `Practical guides on product pages, checkout, cart recovery, speed and AI commerce, for Shopify brands in ${marketsLine}. Every number links to its source; every opinion comes from the product pages we audit and rebuild.`,
  topicsHeading: 'Browse by topic',
  startHeading: 'Start here',
  /** The topic whose pillar leads the hub. */
  leadCluster: 'cro' as ClusterId,
  feedTitle: `${site.name} blog`,
  feedPath: '/blog/rss.xml',
};

/** Each topic is a chapter of the blog, numbered in `clusterIds` order: I, II, III... */
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
export const chapterOf = (id: ClusterId) => ROMAN[clusterIds.indexOf(id)] ?? String(clusterIds.indexOf(id) + 1);

/**
 * Search snippets of the topic pages and the hub: a 50-60 character title and a 140-160 character description,
 * the same contract the posts' schema enforces. Checked when this module loads, so a bad edit fails the build.
 */
for (const page of [...Object.values(clusters), blogHub]) {
  if (page.seoTitle.length < 50 || page.seoTitle.length > 60) throw new Error(`blog seoTitle is ${page.seoTitle.length} chars (50-60): ${page.seoTitle}`);
  if (page.description.length < 140 || page.description.length > 160)
    throw new Error(`blog description is ${page.description.length} chars (140-160): ${page.description}`);
}

/** Interface copy shared by the hub, topic pages, post pages and cards. */
export const blogUi = {
  minRead: (n: number) => `${n} min read`,
  shortAnswer: 'Short answer',
  takeaways: 'Key takeaways',
  toc: 'In this guide',
  tocCount: (n: number) => `${n} sections`,
  faq: 'Frequently asked questions',
  sources: 'Sources',
  sourcesNote: 'Figures are quoted from the sources above as published. Numbers labelled as ours come from our own product page audits and lab tests.',
  writtenBy: 'Written by',
  keepReading: 'Keep reading',
  allGuides: 'All guides',
  otherTopics: 'Other topics',
  guidesCount: (n: number) => `${n} ${n === 1 ? 'guide' : 'guides'}`,
  startHere: 'Start here',
  chapter: (n: string) => `Chapter ${n}`,
  openChapter: 'Open the chapter',
  readGuide: 'Read the guide',
  journal: `The ${site.name} journal`,
  edition: (date: Date) => `Updated ${date.toLocaleDateString('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })}`,
  inventory: (guides: number, chapters: number) => `${guides} guides in ${chapters} chapters`,
  chapters: 'Chapters',
  coverStory: 'Cover story',
  chapterOpeners: 'Where each chapter starts',
  guideNo: (n: number) => `No. ${String(n).padStart(2, '0')}`,
  figureTitle: (n: number) => `Where ${n} product page changes landed`,
  figureCaption: 'Every change in our product page redesigns, counted by type. Our own audit data.',
  sourcesCount: (n: number) => `${n} sources`,
  readingLabel: 'Reading time',
  publishedLabel: 'Published',
  updatedLabel: 'Updated',
  authorLabel: 'Written by',
  sourcesLabel: 'Cited',
};

/** Who writes. No named author yet: the studio signs its work, and the JSON-LD author is the Organization. */
export const blogAuthor = {
  name: `The ${site.name} team`,
  bio: 'We audit and redesign Shopify product pages for conversion. Every change we make is written down with what was there, what we changed and why, and these guides come from the same notes.',
  links: [
    { label: 'See our before and afters', href: '/case-studies' },
    { label: 'Send us a product page', href: '/contact' },
  ],
};

export const postCta = {
  title: 'Want a second pair of eyes on your product page?',
  body: 'Send us the link. We read it the way a first-time buyer does, on a phone, and tell you where it leaks.',
  cta: { label: 'Send us a product page', href: '/contact' },
};

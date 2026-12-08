/**
 * Site-wide content: brand, navigation, footer, and shared calls to action.
 * Every layout component reads from here, so a nav change happens in one place.
 */

export interface Link {
  label: string;
  href: string;
}

export const site = {
  name: 'FireCommerce',
  url: 'https://fireecommerce.com',
  defaultTitle: 'Shopify Product Page Redesign for Conversion | FireCommerce',
  defaultDescription:
    'Shopify product page redesign for conversion, for brands in the UAE, Australia, the Philippines and Malaysia. We audit the live page, rebuild the buy box and explain every change.',
  email: 'hello@fireecommerce.com',
  /** Only read by the unpublished pages in src/pages/_*. */
  foundingYear: 2026,
} as const;

/** The markets we sell to. Copy reads `marketsLine`; the Organization JSON-LD lists them as areaServed. */
export const markets = [
  { name: 'United Arab Emirates', code: 'AE' },
  { name: 'Australia', code: 'AU' },
  { name: 'Philippines', code: 'PH' },
  { name: 'Malaysia', code: 'MY' },
] as const;
export const marketsLine = 'the UAE, Australia, the Philippines and Malaysia';

/** Every redesign shown on this site is a concept built from a public product page, not client work. */
export const workDisclaimer =
  'The brands shown are not FireCommerce clients and did not commission or endorse this work. Each redesign is an independent concept built from the store’s public product page; product names, photos and logos belong to their owners.';

export const topBarMessage = { text: `Product page CRO for Shopify brands in ${marketsLine}.`, link: { label: 'See them all', href: '/case-studies' } };

export const mainNav: Link[] = [
  { label: 'Before & afters', href: '/case-studies' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact' },
];

export const ctas = {
  contact: { label: 'Send us a product page', href: '/contact' },
  /** Kept for the unpublished pages in src/pages/_*: every ask on the live site goes to /contact. */
  proposal: { label: 'Send us a product page', href: '/contact' },
} satisfies Record<string, Link>;

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: 'Work',
    links: [
      { label: 'All before & afters', href: '/case-studies' },
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'All guides', href: '/blog/' },
      { label: 'Product page CRO', href: '/blog/shopify-product-page-cro/' },
      { label: 'Shopify CRO checklist', href: '/blog/shopify-cro-checklist/' },
      { label: 'Shopify page speed', href: '/blog/shopify-page-speed/' },
      { label: 'Agentic storefronts', href: '/blog/shopify-agentic-storefronts/' },
    ],
  },
];

export const legalLinks: Link[] = [{ label: 'Privacy Policy', href: '/privacy-policy' }];

/** Absolute URL on this site, for JSON-LD, feeds and llms.txt. */
export const absUrl = (path: string) => new URL(path, site.url).href;

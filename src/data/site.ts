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
    'FireCommerce redesigns Shopify product pages for conversion: we audit the live page, rebuild the buy box and measure both in the same Lighthouse lab. See the before & afters.',
  email: 'hello@fireecommerce.com',
  /** Only read by the unpublished pages in src/pages/_*. */
  foundingYear: 2026,
} as const;

/** Every redesign shown on this site is a concept built from a public product page, not client work. */
export const workDisclaimer =
  'The brands shown are not FireCommerce clients and did not commission or endorse this work. Each redesign is an independent concept built from the store’s public product page; product names, photos and logos belong to their owners.';

export const topBarMessage = { text: 'Real Shopify product pages, rebuilt around the buy. Every change explained.', link: { label: 'See them all', href: '/case-studies' } };

export const mainNav: Link[] = [
  { label: 'Before & afters', href: '/case-studies' },
  { label: 'How it works', href: '/#how-it-works' },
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
];

export const legalLinks: Link[] = [{ label: 'Privacy Policy', href: '/privacy-policy' }];

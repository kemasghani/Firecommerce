/**
 * Site-wide content: brand, navigation, footer, and shared calls to action.
 * Every layout component reads from here, so a nav change happens in one place.
 */

export interface Link {
  label: string;
  href: string;
}

export const site = {
  name: 'SplitBase',
  url: 'https://splitbase-clone.local',
  defaultTitle: 'Ecommerce CRO Agency & Conversion Rate Optimization | SplitBase',
  defaultDescription:
    'SplitBase is a conversion rate optimization (CRO) agency for 8-9 figure DTC brands: research-led A/B testing, landing pages and redesigns. Trusted by Dr. Squatch.',
  foundingYear: 2015,
  email: 'hello@splitbase.example',
} as const;

export const topBarMessage = { text: '20 Shopify product pages rebuilt. Average mobile speed score 54 → 100.', link: { label: 'See them all', href: '/pdp-revamp/' } };

export const serviceLinks: Link[] = [
  { label: 'Full-Site A/B Testing & Conversion Optimization', href: '/cro-services' },
  { label: 'Shopify CRO', href: '/shopify-cro-agency' },
  { label: 'Landing Page Design & Optimization', href: '/landing-page-optimization' },
  { label: 'Website Redesigns', href: '/ecommerce-website-redesign' },
];

export const mainNav: Link[] = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Before/After', href: '/pdp-revamp' },
  { label: 'Podcast', href: '/minds-of-ecommerce-podcast' },
  { label: 'Blog', href: '/blog' },
  { label: 'Swipe Files', href: '/swipe-files' },
  { label: 'Contact', href: '/contact' },
];

export const ctas = {
  proposal: { label: 'Get Proposal', href: '/get-proposal' },
  discovery: { label: 'Book a Free Discovery Call', href: '/diagnostic' },
  diagnostic: { label: 'Book Your 1-1 CRO Diagnostic Call', href: '/diagnostic' },
  contact: { label: 'Get in Touch', href: '/contact' },
  assessment: { label: 'Take the 3-min CRO Assessment →', href: '/assessment' },
} satisfies Record<string, Link>;

export const footerColumns: { title: string; links: Link[] }[] = [
  {
    title: 'Our Services',
    links: [
      { label: 'Landing Page Design & Optimization', href: '/landing-page-optimization' },
      { label: 'Website Redesigns', href: '/ecommerce-website-redesign' },
      { label: 'Full-Site A/B Testing & Conversion Optimization', href: '/cro-services' },
      { label: 'Shopify CRO', href: '/shopify-cro-agency' },
      { label: 'CRO Audit', href: '/cro-audit' },
      { label: 'Website & Landing Page Teardowns', href: '/landing-page-teardowns' },
      { label: 'PDP Before/After (20 Shopify stores)', href: '/pdp-revamp' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'CRO Opportunity Assessment', href: '/assessment' },
      { label: 'Conversion Optimization ROI Calculator', href: '/conversion-optimization-roi-calculator' },
      { label: 'DTC Swipe File', href: '/swipe-files' },
      { label: 'Minds of Ecommerce Podcast', href: '/minds-of-ecommerce-podcast' },
      { label: 'About Us', href: '/about-us' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
      { label: 'AI Info', href: '/ai-llm-info-page' },
      { label: 'FAQs for AI', href: '/faqs-directory' },
    ],
  },
];

export const legalLinks: Link[] = [{ label: 'Privacy Policy', href: '/privacy-policy' }];

/**
 * Pure helpers for the content routes: filter keys, dates, reading time and structured data.
 * No Astro imports, so everything here is trivially testable.
 */
import { site, absUrl } from '@/data/site';
import { offer, offerSeo } from '@/data/offer';

/** "CRO & A/B Testing" → "cro-a-b-testing". Used for filter values on both the controls and the items. */
export function slug(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const dateFormat = new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

/** "September 5, 2026". UTC so the build machine's time zone never shifts the date. */
export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

/** ISO date (YYYY-MM-DD) for <time datetime> and JSON-LD. */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Minutes to read a Markdown body at ~225 wpm (markup and frontmatter-free text is close enough). */
export function readingTime(markdown = ''): number {
  return Math.max(1, Math.round(wordCount(markdown) / 225));
}

export interface Crumb {
  label: string;
  href: string;
}


export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: absUrl(c.href),
    })),
  };
}

export function articleJsonLd(a: {
  type?: 'Article' | 'BlogPosting';
  headline: string;
  description: string;
  path: string;
  /** A person's name; without it the studio (Organization) is the author. */
  author?: string;
  published?: Date;
  modified?: Date;
  section?: string[];
  /** Root-relative or absolute image. */
  image?: string;
  keywords?: string[];
  wordCount?: number;
}) {
  const org = publisherJsonLd();
  return {
    '@context': 'https://schema.org',
    '@type': a.type ?? 'Article',
    headline: a.headline,
    description: a.description,
    mainEntityOfPage: absUrl(a.path),
    url: absUrl(a.path),
    inLanguage: 'en',
    author: a.author ? { '@type': 'Person', name: a.author } : org,
    publisher: org,
    ...(a.image && { image: absUrl(a.image) }),
    ...(a.published && { datePublished: isoDate(a.published) }),
    ...((a.modified ?? a.published) && { dateModified: isoDate((a.modified ?? a.published)!) }),
    ...(a.section && { articleSection: a.section }),
    ...(a.keywords?.length && { keywords: a.keywords.join(', ') }),
    ...(a.wordCount && { wordCount: a.wordCount }),
  };
}

/** The studio as a schema.org Organization, with its raster logo (/logo.png, drawn at build time). */
export function publisherJsonLd() {
  return {
    '@type': 'Organization',
    name: site.name,
    url: site.url,
    email: site.email,
    logo: { '@type': 'ImageObject', url: absUrl('/logo.png'), width: 512, height: 512 },
  };
}

/**
 * The offer (src/data/offer.ts) as a schema.org Product with one Offer at the regular price in USD, never the promo
 * price. Without a checkout link there is nothing to buy, so the Offer is left out. No ratings or reviews: we have
 * none to show. `image` is root-relative or absolute.
 */
export function productJsonLd(image: string) {
  const org = publisherJsonLd();
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: offerSeo.name,
    description: offerSeo.description,
    url: absUrl('/'),
    image: absUrl(image),
    brand: { '@type': 'Brand', name: site.name },
    category: 'Digital product',
    audience: { '@type': 'BusinessAudience', audienceType: offerSeo.audience },
    ...(offer.checkout && {
      offers: {
        '@type': 'Offer',
        url: absUrl('/'),
        price: offer.price.toFixed(2),
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        seller: org,
      },
    }),
  };
}

/** A film on the page as a schema.org VideoObject, so search and AI answers can describe and cite it. */
export function videoJsonLd(v: { name: string; description: string; poster: string; src: string; published: string; seconds: number }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.name,
    description: v.description,
    thumbnailUrl: absUrl(v.poster),
    contentUrl: absUrl(v.src),
    uploadDate: v.published,
    duration: `PT${Math.round(v.seconds)}S`,
    publisher: publisherJsonLd(),
  };
}

/** A page as a schema.org WebPage with the date its content last changed (a freshness signal). */
export function webPageJsonLd(p: { url: string; name: string; description: string; modified: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    url: absUrl(p.url),
    name: p.name,
    description: p.description,
    inLanguage: 'en',
    dateModified: p.modified,
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.url },
  };
}

/** The site itself, for the homepage (lets search engines show the site name). */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: site.url,
    inLanguage: 'en',
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
  };
}

/** Words in a Markdown body (code blocks, link targets and markup left out). */
export function wordCount(markdown = ''): number {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\]\([^)]*\)/g, ']')
    .replace(/[#>*_`[\]|-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
}

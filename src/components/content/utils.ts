/**
 * Pure helpers for the content routes: filter keys, dates, reading time and structured data.
 * No Astro imports, so everything here is trivially testable.
 */
import { site } from '@/data/site';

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
  const words = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 225));
}

export interface Crumb {
  label: string;
  href: string;
}

const abs = (path: string) => new URL(path, site.url).href;

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: abs(c.href),
    })),
  };
}

export function articleJsonLd(a: {
  type?: 'Article' | 'BlogPosting';
  headline: string;
  description: string;
  path: string;
  author?: string;
  published?: Date;
  modified?: Date;
  section?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': a.type ?? 'Article',
    headline: a.headline,
    description: a.description,
    mainEntityOfPage: abs(a.path),
    ...(a.author && { author: { '@type': 'Person', name: a.author } }),
    publisher: { '@type': 'Organization', name: site.name, url: site.url },
    ...(a.published && { datePublished: isoDate(a.published) }),
    ...((a.modified ?? a.published) && { dateModified: isoDate((a.modified ?? a.published)!) }),
    ...(a.section && { articleSection: a.section }),
  };
}

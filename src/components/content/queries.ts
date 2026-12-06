/**
 * The one place that knows how content collections are ordered and related.
 * Pages ask for "case studies", "posts" or "episodes" and never sort or filter themselves.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type CaseStudy = CollectionEntry<'caseStudies'>;
export type Post = CollectionEntry<'blog'>;
export type Episode = CollectionEntry<'podcast'>;

/** Case studies in index order. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  return (await getCollection('caseStudies')).sort((a, b) => a.data.order - b.data.order);
}

/** Posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Episodes, newest (highest number) first. */
export async function getEpisodes(): Promise<Episode[]> {
  return (await getCollection('podcast')).sort((a, b) => b.data.number - a.data.number);
}

export const caseStudyHref = (c: CaseStudy) => `/case-studies/${c.id}`;
export const postHref = (p: Post) => `/blog/${p.id}`;

/** The next `count` case studies after `current` in index order, wrapping around. */
export function nextCaseStudies(all: CaseStudy[], current: CaseStudy, count = 2): CaseStudy[] {
  const i = all.findIndex((c) => c.id === current.id);
  return Array.from({ length: Math.min(count, all.length - 1) }, (_, k) => all[(i + 1 + k) % all.length]!);
}

/** Posts sharing the most categories with `current`, newest first as a tie-break. */
export function relatedPosts(all: Post[], current: Post, count = 3): Post[] {
  const mine = new Set(current.data.categories);
  return all
    .filter((p) => p.id !== current.id)
    .map((p, recency) => ({ p, recency, shared: p.data.categories.filter((c) => mine.has(c)).length }))
    .sort((a, b) => b.shared - a.shared || a.recency - b.recency)
    .slice(0, count)
    .map(({ p }) => p);
}

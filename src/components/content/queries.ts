/**
 * The one place that knows how content collections are ordered and related.
 * Pages ask for "posts" or "episodes" and never sort or filter themselves.
 * Case studies are our PDP redesigns and come from src/data/work.ts, not from a collection.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Episode = CollectionEntry<'podcast'>;

/** Posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Episodes, newest (highest number) first. */
export async function getEpisodes(): Promise<Episode[]> {
  return (await getCollection('podcast')).sort((a, b) => b.data.number - a.data.number);
}

export const postHref = (p: Post) => `/blog/${p.id}`;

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

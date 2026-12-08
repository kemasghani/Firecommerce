/**
 * The one place that knows how content collections are ordered and related.
 * Pages ask for "posts" or "episodes" and never sort or filter themselves.
 * Case studies are our PDP redesigns and come from src/data/work.ts, not from a collection.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { clusterIds, clusters, type ClusterId } from '@/data/blog';

export type Post = CollectionEntry<'blog'>;
export type Episode = CollectionEntry<'podcast'>;

/**
 * Published posts in reading order: by cluster (in the order of `clusterIds`), each cluster's pillar first,
 * then newest first. Drafts never ship.
 */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('blog', (p) => !p.data.draft);
  const rank = (p: Post) => clusterIds.indexOf(p.data.cluster) * 2 + (clusters[p.data.cluster].pillar === p.id ? 0 : 1);
  return all.sort((a, b) => rank(a) - rank(b) || b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || a.data.title.localeCompare(b.data.title));
}

/** Episodes, newest (highest number) first. */
export async function getEpisodes(): Promise<Episode[]> {
  return (await getCollection('podcast')).sort((a, b) => b.data.number - a.data.number);
}

export const postHref = (p: Post | string) => `/blog/${typeof p === 'string' ? p : p.id}/`;
export const clusterHref = (id: ClusterId) => `/blog/topic/${id}/`;

/** Posts of one cluster, in reading order. */
export const postsIn = (all: Post[], id: ClusterId) => all.filter((p) => p.data.cluster === id);

/** Clusters that have at least one published post, in cluster order. */
export const topicsOf = (all: Post[]): ClusterId[] => clusterIds.filter((id) => all.some((p) => p.data.cluster === id));

/** A post's number in reading order (1-based): "No. 07" in the blog's index. */
export const guideNumber = (all: Post[], post: Post) => all.findIndex((p) => p.id === post.id) + 1;

/** Posts newest first (feeds). */
export const newestFirst = (all: Post[]) => all.toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

/** The cluster's pillar post, if it is published. */
export const pillarOf = (all: Post[], id: ClusterId) => all.find((p) => p.id === clusters[id].pillar);

/**
 * Related reading for `current`: posts it links to in its body come first (the author already chose them),
 * then the rest of its cluster, then the other clusters' pillars.
 */
export function relatedPosts(all: Post[], current: Post, count = 3): Post[] {
  const linked = new Set([...(current.body ?? '').matchAll(/\]\(\/blog\/([a-z0-9-]+)\/?\)/g)].map((m) => m[1]));
  const score = (p: Post) =>
    (linked.has(p.id) ? 4 : 0) + (p.data.cluster === current.data.cluster ? 2 : 0) + (clusters[p.data.cluster].pillar === p.id ? 1 : 0);
  return all
    .filter((p) => p.id !== current.id)
    .map((p, order) => ({ p, order, s: score(p) }))
    .sort((a, b) => b.s - a.s || a.order - b.order)
    .slice(0, count)
    .map(({ p }) => p);
}

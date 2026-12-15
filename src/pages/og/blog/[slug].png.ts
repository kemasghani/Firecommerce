/**
 * Share image per blog post (1200×630 PNG), drawn at build time (src/lib/og.ts): the topic, the title on night, the
 * flame and the site name. Used as og:image, twitter:image and the BlogPosting `image`.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { getPosts, type Post } from '@/components/content/queries';
import { clusters } from '@/data/blog';
import { shareCard } from '@/lib/og';

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const post = (props as { post: Post }).post;
  const png = await shareCard({ label: clusters[post.data.cluster].label, title: post.data.title, where: 'fireecommerce.com/blog' });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};

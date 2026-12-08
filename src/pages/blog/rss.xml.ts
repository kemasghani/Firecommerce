/** RSS 2.0 feed of the blog, newest first. Plain XML, no dependency. */
import type { APIRoute } from 'astro';
import { getPosts, postHref } from '@/components/content/queries';
import { blogHub, clusters } from '@/data/blog';
import { site } from '@/data/site';
import { escapeHtml } from '@/lib/text';

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).toSorted((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  const abs = (p: string) => new URL(p, site.url).href;
  const items = posts
    .map(
      (p) => `    <item>
      <title>${escapeHtml(p.data.title)}</title>
      <link>${abs(postHref(p))}</link>
      <guid isPermaLink="true">${abs(postHref(p))}</guid>
      <description>${escapeHtml(p.data.description)}</description>
      <category>${escapeHtml(clusters[p.data.cluster].label)}</category>
      <pubDate>${p.data.pubDate.toUTCString()}</pubDate>
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(site.name)} blog</title>
    <link>${abs(blogHub.path)}</link>
    <atom:link href="${abs('/blog/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${escapeHtml(blogHub.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};

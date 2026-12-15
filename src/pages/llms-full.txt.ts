/**
 * /llms-full.txt: every published blog guide in full, as one Markdown file, so an AI assistant can read the guides
 * in one request (linked from /llms.txt). Each guide keeps what its page shows: the short answer, the takeaways, the
 * body, the FAQ and the sources. Links become absolute and images become their alt text. Drafts never ship
 * (getPosts), and nothing else is included: no unpublished or noindex pages.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref, clusterHref } from '@/components/content/queries';
import { isoDate } from '@/components/content/utils';
import { blogAuthor, clusters } from '@/data/blog';
import { site, absUrl as abs } from '@/data/site';
import { plain } from '@/lib/text';

/** Post Markdown for reading outside the site: images as their alt text, root-relative links made absolute. */
const portable = (md: string) =>
  md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, (_, alt: string) => (alt ? `[Image: ${alt}]` : ''))
    .replace(/\]\((\/[^)\s]*)\)/g, (_, path: string) => `](${abs(path)})`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const guides = posts.map((p) => {
    const d = p.data;
    const c = clusters[d.cluster];
    const updated = d.updatedDate && d.updatedDate > d.pubDate ? `, updated ${isoDate(d.updatedDate)}` : '';
    return `# ${d.title}

URL: ${abs(postHref(p))}
Topic: [${c.heading}](${abs(clusterHref(c.id))})
By ${blogAuthor.name}, published ${isoDate(d.pubDate)}${updated}

> ${d.description}

## Short answer

${d.answer}

## Key takeaways

${d.takeaways.map((t) => `- ${t}`).join('\n')}

${portable(p.body ?? '')}

## FAQ

${d.faq.map((f) => `### ${f.q}\n\n${portable(plain(f.a))}`).join('\n\n')}

## Sources

${d.sources.map((s) => `- [${s.title}](${s.url}), ${s.publisher}`).join('\n')}`;
  });

  const body = `# ${site.name}: every guide in full

> The full text of the ${site.name} blog, one guide after another. Index: ${abs('/llms.txt')}

${guides.join('\n\n---\n\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};

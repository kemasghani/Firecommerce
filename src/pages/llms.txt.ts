/**
 * /llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants and answer engines. Lists who we are,
 * the published pages and every blog guide with its one-line summary. Built from the same data as the pages.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref, clusterHref, postsIn, topicsOf } from '@/components/content/queries';
import { blogHub, clusters } from '@/data/blog';
import { site, marketsLine, absUrl as abs } from '@/data/site';

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const topics = topicsOf(posts)
    .map((id) => {
      const c = clusters[id];
      const list = postsIn(posts, id)
        .map((p) => `- [${p.data.title}](${abs(postHref(p))}): ${p.data.description}`)
        .join('\n');
      return `### [${c.heading}](${abs(clusterHref(id))})\n\n${list}`;
    })
    .join('\n\n');

  const body = `# ${site.name}

> ${site.name} audits and redesigns Shopify product pages for conversion, for brands in ${marketsLine}. Every change is written down with what was there, what changed and why. Contact: ${site.email}.

Our before and after redesigns are concepts built from each store's public product page, not client work.

## Pages

- [Home](${abs('/')}): what we do and how a product page audit works
- [Before and afters](${abs('/case-studies')}): every product page redesign next to the live page, with each change and its reason
- [Contact](${abs('/contact')}): book a consultation, starting from one product page

## Blog

[${blogHub.heading}](${abs(blogHub.path)}): ${blogHub.description}

${topics}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};

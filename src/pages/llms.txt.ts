/**
 * /llms.txt (llmstxt.org): a plain-Markdown map of the site for AI assistants and answer engines. Leads with what we
 * sell (the offer in src/data/offer.ts: what is in it, the price, how to buy, the consultation), then the published
 * pages and every blog guide with its one-line summary, and links /llms-full.txt (every guide's full text).
 * Built from the same data as the pages. Only published, indexable pages: never /pdp-revamp or src/pages/_*.
 * The promo code is left out on purpose: it ends, and this file must stay true until the next build.
 */
import type { APIRoute } from 'astro';
import { getPosts, postHref, clusterHref, postsIn, topicsOf } from '@/components/content/queries';
import { blogHub, clusters } from '@/data/blog';
import { contactPage } from '@/data/contact';
import { offer, offerSeo, money } from '@/data/offer';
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

  const g = offer.guarantee;
  const buy = offer.checkout
    ? `How to buy:

${offerSeo.howToBuy.map((s, i) => `${i + 1}. ${s}`).join('\n')}

Checkout: ${offer.checkout}`
    : 'The checkout is not open yet; book a consultation in the meantime.';

  const body = `# ${site.name}

> ${site.about}

## What we sell

**${offerSeo.name}**: ${money(offer.price)} (US dollars), one payment through Polar's secure checkout. Sold on the homepage: ${abs('/')}

What is included:

${offerSeo.includes.map((s) => `- ${s}`).join('\n')}

Who it is for: ${offerSeo.audience}, in ${marketsLine}.

${buy}

Guarantee: ${g.lead} ${g.promise.join(' ')} ${g.adjust.ask} ${g.adjust.answer} ${g.support.title}: ${g.support.body}

The other way to work with us: [book a consultation](${abs('/contact/')}). ${contactPage.body} Contact: ${site.email}.

Our before and after redesigns are concepts built from each store's public product page, not client work.

## Pages

- [Home](${abs('/')}): the offer (Claude skills + playbook guide, ${money(offer.price)}), before and after product pages, and how a product page audit works
- [Before and afters](${abs('/case-studies/')}): every product page redesign next to the live page, with each change and its reason
- [About](${abs('/about/')}): who FireCommerce is, what we sell, how we work and what we do not claim
- [Contact](${abs('/contact/')}): book a consultation, starting from one product page
- [Privacy policy](${abs('/privacy-policy/')}): what the site collects and how buying works

## Blog

[${blogHub.heading}](${abs(blogHub.path)}): ${blogHub.description}

The full text of every guide, in one Markdown file: [llms-full.txt](${abs('/llms-full.txt')})

${topics}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};

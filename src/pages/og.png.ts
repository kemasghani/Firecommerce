/**
 * The site's share image (/og.png, 1200×630), drawn at build time (src/lib/og.ts) from the offer in
 * src/data/offer.ts: what we sell, and what is in it. The default og:image of every page without its own, and the
 * Product `image` on the homepage. No counts of stores or pages, no scores: only what the offer says.
 */
import type { APIRoute } from 'astro';
import { offer } from '@/data/offer';
import { shareCard } from '@/lib/og';

export const GET: APIRoute = async () => {
  const png = await shareCard({
    label: 'Shopify product pages',
    title: offer.title,
    sub: offer.includes.map((i) => (i.mark === 'claude' ? `${i.title} ${i.body}` : `the ${i.title.toLowerCase()}`)).join(' + '),
    where: 'fireecommerce.com',
  });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};

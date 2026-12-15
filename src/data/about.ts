/**
 * /about: who FireCommerce is, from facts the owner already gave us (the offer, the markets, the contact address) and
 * from the work itself (counted changes, lab-measured speed in src/data/work.ts). No founder, team, founding story,
 * clients, testimonials or revenue claims: add a person here only with the facts the owner supplies.
 */
import type { DocSection } from './companyBlocks';
import { offer, offerSeo, money } from './offer';
import { site, marketsLine, workDisclaimer } from './site';
import { contactPage } from './contact';
import { portfolio } from './work';

export const about = {
  seo: {
    /** 50-60 characters. */
    title: 'About FireCommerce: Claude Skills for Shopify Product Pages',
    /** 140-160 characters. */
    description: 'Who FireCommerce is: Claude skill files and a playbook for rebuilding Shopify product pages for conversion. What we sell, how we work, what we do not claim.',
  },
  eyebrow: 'About',
  title: 'About FireCommerce',
  intro: site.about,
  sections: [
    {
      id: 'what-we-sell',
      title: 'What we sell',
      blocks: [
        { type: 'p', text: `**${offerSeo.name}**, sold on [the homepage](/) for ${money(offer.price)}, paid once through Polar’s secure checkout. It includes:` },
        { type: 'list', items: [...offerSeo.includes] },
        { type: 'p', text: `It is built for ${offerSeo.audience}.` },
      ],
    },
    {
      id: 'consultations',
      title: 'Consultations',
      blocks: [{ type: 'p', text: `${contactPage.body} [Book a consultation](/contact/).` }],
    },
    {
      id: 'how-we-work',
      title: 'How we work',
      blocks: [
        {
          type: 'list',
          items: [
            'We start from the store’s live product page and keep its own products, photos and policies.',
            `Every change is written down with its reason: ${portfolio.changes} changes across ${portfolio.industries} industries in ${portfolio.countries} countries, all on [the before and afters](/case-studies/).`,
            `Speed is measured, never estimated: ${portfolio.method.tool} runs on the live page and on our build (${portfolio.method.preset}). Average mobile score: ${portfolio.perfBefore} on the live pages, ${portfolio.perfAfter} on ours.`,
            'We write down what we learn in [our guides](/blog/), with the sources we used.',
          ],
        },
      ],
    },
    {
      id: 'where',
      title: 'Where we work',
      blocks: [{ type: 'p', text: `We work with Shopify brands and agencies in ${marketsLine}.` }],
    },
    {
      id: 'what-we-do-not-claim',
      title: 'What we do not claim',
      blocks: [
        { type: 'p', text: workDisclaimer },
        { type: 'p', text: 'So this site shows no client logos, testimonials or conversion results: only work you can check for yourself.' },
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      blocks: [{ type: 'p', text: `Email [${site.email}](mailto:${site.email}) or use [the contact form](/contact/).` }],
    },
  ] satisfies DocSection[],
};

if (about.seo.title.length < 50 || about.seo.title.length > 60) throw new Error(`about.seo.title is ${about.seo.title.length} characters (50-60)`);
if (about.seo.description.length < 140 || about.seo.description.length > 160)
  throw new Error(`about.seo.description is ${about.seo.description.length} characters (140-160)`);

import type { ServicePage } from './services';

/**
 * The original is one long sales letter. The copy below keeps its structure and headings
 * but condenses the body text.
 */
export const landingPageTeardowns: ServicePage = {
  path: '/landing-page-teardowns',
  name: 'Website & Landing Page Teardowns',
  title: 'Website & Landing Page Teardowns for Ecommerce',
  description:
    "Conversions not increasing? Find out what's working and what's not working with your ecommerce site by getting a website and landing page teardown from our ecommerce conversion optimization experts.",
  blocks: [
    {
      kind: 'prose',
      sections: [
        {
          as: 'h1',
          title: 'Do you know what’s stopping people from buying from you?',
          body: [
            'Your website is getting traffic, but sales are lacking. You’ve read post after post about conversion optimization and tried making changes, but the results never materialized.',
            'Scaling an ecommerce store is hard. We help multi-million dollar brands figure it out, so if you’re in the early stages, don’t be too hard on yourself. Every great brand once faced your situation.',
            'There’s no shortage of strategies and ideas out there. So much, in fact, that many teams end up feeling like they’re doing everything and nothing at the same time.',
          ],
        },
        {
          title: 'What’s standing between your current situation, and where you want to be is often a lack of clarity.',
          body: [
            'Out of the hundreds of tactics or website changes you could work on, the real challenge is identifying which ones will create the biggest impact.',
            'You know your homepage and product pages can be improved, but you don’t have an unlimited budget to do everything. What’s working? What’s not? What’s the most important thing to change now to increase conversions?',
            'If those questions feel overwhelming and you want answers right away…',
          ],
        },
        {
          title: 'Get a complete website and landing page teardown to get instant clarity on what to do next to grow your ecommerce sales.',
          body: [
            'Our team has added millions of dollars in sales for some of the world’s leading brands through conversion optimization: we built the CRO program at L’Oréal Canada, added six figures per month in subscription revenue for Dr. Squatch, and increased conversions 55% for DIFF Eyewear.',
            'For 10+ years we’ve helped ecommerce stores of all sizes find what’s turning customers away and what to do about it. If you don’t have the patience for months of trial and error, a teardown is the fastest way to know what needs to change.',
          ],
        },
        {
          title: 'The teardown will point out your top website opportunities and areas to improve, based on the 7 core pillars of conversions:',
          ordered: true,
          list: [
            '**Relevance** (Does your messaging, visuals and experience match your traffic sources, audience and products?)',
            '**Trust** (Is your website doing enough to earn your audience’s trust?)',
            '**Orientation** (How’s the flow of your site, the navigation, and the path to purchase?)',
            '**Stimulation** (Do you have the right calls to action, emotions and information to motivate a purchase?)',
            '**Security** (Do people feel safe buying from your website?)',
            '**Convenience** (Are you making the experience overly complicated?)',
            '**Confirmation** (Is your website set up to get people to come back and buy again?)',
          ],
          after: ['With the teardown, we’ll also give you advice on your marketing strategy and recommendations for your entire website, so you get the clarity you need to scale your sales.'],
        },
        {
          title: 'How it Works',
          ordered: true,
          list: [
            'Book your website teardown using the button below.',
            'We’ll reach out with a pre-call questionnaire and a link to book a time directly on our calendar.',
            'We’ll hop on a 1h video call with you and your team for the full teardown.',
            'After the call, you’ll receive the recording to rewatch as you wish.',
          ],
        },
        {
          title: '100% Money Back Guarantee',
          body: ['The landing page teardowns come with a 100% Money Back Guarantee. If we can’t find recommendations to improve your website, we’ll give you your money back.'],
        },
      ],
      price: '$950 USD',
      cta: { label: 'Book Your Teardown', href: '/contact/' },
      note: 'We’ll confirm your booking and send the pre-call questionnaire by email.',
    },
  ],
};

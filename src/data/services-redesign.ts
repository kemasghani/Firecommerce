import type { ServicePage } from './services';
import { caseHref, faqDirectory } from './services-shared';

const proposal = { label: 'Get a Free Proposal', href: '/get-proposal' };

export const ecommerceWebsiteRedesign: ServicePage = {
  path: '/ecommerce-website-redesign',
  name: 'Ecommerce Website Redesign',
  title: 'Ecommerce Website Redesign Agency for DTC Brands | SplitBase',
  description:
    'CRO-led Shopify website redesigns and conversion-focused web design for $10M+ DTC brands, built on customer research and validated before launch.',
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'A CRO-led redesign agency for $10M+ Shopify brands',
      title: 'Ecommerce website redesigns that look better and sell more',
      lead: 'Conversion-focused web design for Shopify brands, tested before launch.',
      body: [
        'Most redesigns are led by a designer and judged on looks. Ours are led by both a CRO strategist and design lead. We research your customers, keep what already converts and elevate your brand, then validate the big decisions before launch through A/B and usability testing.',
      ],
      primary: { label: 'Book Free Discovery Call', href: '/get-proposal' },
    },
    {
      kind: 'gallery',
      items: [
        { brand: 'Transparent Labs', title: '+73% subscription rate after the Transparent Labs rebuild' },
        { brand: 'Grinds', title: 'Grinds, elevated with no performance dip at launch' },
        { brand: 'Riddle', title: '$2.4M+ annual impact from CRO and the Riddle redesign' },
        { brand: 'Fontana Candle Co.', title: '+11.3% conversion rate after the Fontana relaunch' },
        { brand: 'Renpho', title: 'Renpho, one system for dozens of products' },
        { brand: 'Vyper', title: 'Vyper, a $625 shop chair made an easy yes' },
      ],
    },
    { kind: 'logos', heading: 'Leading 8- & 9-Figure Ecommerce Brands that Trust SplitBase' },
    {
      kind: 'split',
      panel: true,
      reverse: true,
      title: 'Most redesigns look better. Few sell more.',
      body: [
        'The new site sails through design review and looks great, launches, and the conversion rate drops. When this happens, it’s usually due to 3 things:',
        '**Designed on taste.** Layouts come from a mood board and the team’s favorite sites, not from what your customers need to see before they buy.',
        '**Rebuilt from scratch.** The buy box, copy and offers that were converting get thrown out with the old theme.',
        '**Launched all at once.** Everything changes on the same day, so nobody can tell what helped, what hurt or what to fix.',
      ],
      figure: {
        type: 'list',
        title: 'The problem we often hear',
        marker: 'quote',
        items: [
          '“We just rebuilt our website with an agency. It looks great, but we didn’t see a conversion rate lift.” (Self-care brand, after an agency rebuild)',
          '“We had a completely different website built by a design agency, and the conversion rate just tanked.” (DTC brand, 4.5% to 2.9% conversion rate)',
          '“I was expecting a pretty dramatic change when we redesigned our store, but I don’t think the agency we worked with understood CRO. We’re back to square one.” (Pet brand, the week after launch)',
        ],
      },
    },
    {
      kind: 'cta',
      title: 'Conversion-focused web design, not a redesign for its own sake',
      body: 'A conversion-focused web design starts with how shoppers decide, not with a new look. We use customer research, analytics and the tests already on your Shopify store to decide what to keep, what to change and what to rebuild. Hire us for a full redesign, or for conversion-focused design work on the pages that leak revenue. Either way, the big decisions are tested before they go live.',
      cta: proposal,
    },
    {
      kind: 'pillars',
      title: 'How we decide what goes into your new site',
      body: 'A redesign changes your whole site at once, and you can’t A/B test every change on its own. So every design decision needs evidence that supports it. We use our 3Ps Method, the same Patterns, Perception and Proof process behind every SplitBase test.',
      items: [
        {
          title: 'Patterns',
          intro: 'Before we design anything, we find out what already works on your current site, and why:',
          points: [
            '**Behavioral patterns** show where shoppers buy, stall and leave.',
            '**Voice patterns** tell us what shoppers need to hear, in their own words.',
            '**Resistance patterns** uncover what blocks the purchase, from slow pages to confusing choices.',
          ],
        },
        {
          title: 'Perception',
          intro: 'A redesign changes how shoppers see your brand, so we decide that on purpose:',
          points: [
            '**Positioning** shows how you stack up against the brands shoppers compare you to.',
            '**Narrative** checks whether the site tells the story your best customers tell about you.',
            '**Look and feel** keeps every page on-brand, from the homepage to the cart.',
          ],
        },
        {
          title: 'Proof',
          intro: 'Wherever your timeline allows, we validate the big decisions before launch:',
          points: [
            '**Usability tests** show whether shoppers can find and buy what they came for.',
            '**Card sorting** shapes your navigation around how shoppers group your products.',
            '**A/B tests on your current site** check new sections and layouts before the rebuild.',
          ],
          outro: 'Once the new site is live, testing continues.',
        },
      ],
      cta: proposal,
    },
    {
      kind: 'cases',
      title: 'Some of our recent data-driven redesign projects',
      body: 'From brands that didn’t want to compromise on aesthetics or performance.',
      style: 'showcase',
      items: [
        {
          brand: 'Transparent Labs',
          title: 'A year of CRO and a redesign built from test results',
          body: ['The site had grown in layers on an aging theme. We ran their CRO program first, then rebuilt the site on what the tests proved.'],
          highlights: ['+73% subscription rate', 'A 40% faster site', 'A clean theme, years of app bloat removed'],
          callouts: [
            '**The subscription-first buy box** that won a year of A/B tests, deployed in a new PDP template.',
            '**An interactive Starter Kit** that unlocks the moment shoppers choose Subscribe.',
            '**Product comparisons** built and tested from customer feedback.',
          ],
          quote: {
            quote: 'Improvements in subscription and overall site performance have allowed us to open up top of funnel budgets and invest more in growth.',
            name: 'Joe Cornfield',
            role: 'CMO, Transparent Labs',
            result: '+73% subscription rate (22% to 38%+), +12% average conversion rate and a 40% faster site',
          },
          href: caseHref('transparent-labs'),
          linkLabel: 'Read the case study →',
        },
        {
          brand: 'Grinds',
          title: 'More flavors, clearer choices and bigger orders',
          body: ['Grinds kept adding flavors and product lines, but the old site didn’t keep up. Shoppers couldn’t tell the products apart, and nothing nudged them toward bigger packs.'],
          highlights: ['A pack-size and subscribe buy box', 'A bundle builder and cross-sells', 'Pages that finally match the brand'],
          callouts: [
            '**A pack-size buy box** where the per-can price drops as the pack grows.',
            '**A build-your-own bundle flow** to mix favorite flavors into one pack.',
            '**Brand-aligned feature sections** for each product’s selling points.',
          ],
          quote: {
            quote: 'We’ve worked with SplitBase on a bunch of projects (landing pages, CRO, site redesign and navigation), and they’ve crushed it every time.',
            name: 'Patrick Pezet',
            role: 'CEO, Grinds',
            result: 'Elevated brand, with no performance dip after launch',
          },
          href: caseHref('grinds'),
          linkLabel: 'Read the case study →',
        },
        {
          brand: 'Renpho',
          title: 'One clear system for dozens of product categories',
          body: ['Every Renpho product has its own features, so they needed one product page system that could flex for all of them and still convert.'],
          highlights: ['One master product page template', 'Flexible product feature boxes for each product type', 'Problem-first storytelling from customer data'],
          callouts: [
            '**Modular benefit sections** that adapt to each product’s features.',
            '**Unique collection pages** that help customers find the right product.',
            '**Problem-first education** to increase adds to cart and conversions.',
          ],
        },
        {
          brand: 'Riddle',
          title: 'A routine-based website to convert new and existing shoppers',
          body: ['The layering system confused first-time shoppers. We tested key elements on the old site first, then carried every winner into the redesign.'],
          highlights: ['“How to Riddle” routine on every product page', 'Offer testing to accelerate new customer acquisition', '$2.4M+ annual impact'],
          callouts: [
            '**The How to Riddle routine**, explaining the 3-step layering system.',
            '**A Riddle vs. traditional perfume comparison** of oils and sprays.',
            '**A sample-kit-first offer** that gives shoppers a low-risk first order.',
          ],
          quote: {
            quote: 'They redesigned our website using insights from the testing we conducted together, resulting in a site that is both visually beautiful and highly functional for our customers.',
            name: 'Chelsea Voge-Venzke',
            role: 'Founder & CEO, Riddle',
            result: '7x ROI in the first three months and $2.4M+ annual impact from CRO and the redesign',
          },
          href: caseHref('riddle-oil'),
          linkLabel: 'Read the case study →',
        },
        {
          brand: 'Vyper',
          title: 'A site that makes a $625 shop chair an easy yes',
          body: ['Vyper is building a lifestyle brand, not just selling shop chairs. The site had to convey the brand’s story while making their products the clear choice.'],
          highlights: ['Problem-to-solution storytelling', 'Side-by-side chair comparisons', 'Proof from the pros, in photos and video'],
          callouts: [
            '**A “Your problems, our solution” section** that starts with the pains every mechanic knows.',
            '**Side-by-side chair comparisons** of heights, lifts and specs.',
            '**A CRO-led product page strategy** that plans the order of every section.',
          ],
        },
        {
          brand: 'Fontana Candle Co.',
          title: 'A cleaner, faster store that lifted conversion and AOV',
          body: ['Mobile shoppers needed four taps to reach a best-seller, and bare PDPs and tech conflicts hurt performance. Customer research became the backbone of the redesign.'],
          highlights: ['Bundle-first strategy that increased AOV', 'Product education to clarify the value propositions', 'Re-imagined navigation based on how customers shopped'],
          callouts: [
            '**A bundle-forward strategy** that raised average order value by $8.25.',
            '**Navigation built on analytics and heatmap data**: one or two taps instead of four.',
            '**Product pages built around purchase triggers**, right in the buy box.',
          ],
          quote: {
            quote: 'Thanks to SplitBase, we now have a website that not only supports our growth but also delivers a seamless, enjoyable shopping experience for our customers.',
            name: 'Katie Roering',
            role: 'Co-Founder, Fontana Candle Co.',
            result: '+11.3% conversion rate (4.88% to 5.43%) and +$8.25 average order value',
          },
          href: caseHref('fontana'),
          linkLabel: 'Read the case study →',
        },
      ],
    },
    {
      kind: 'versus',
      title: 'Our redesign process vs. a typical design agency’s',
      body: 'Most of what makes a redesign perform happens before anyone opens Figma. Our methodology heavily focuses on a conversion optimization strategy as the backbone of your redesign.',
      ours: {
        title: 'SplitBase',
        subtitle: '16 steps, from research to testing after launch',
        groups: [
          {
            title: 'Research',
            items: [
              'Brief, goals and your current numbers',
              'Analytics review: what converts today and what doesn’t',
              'Heatmaps and session recordings on your key pages',
              'Usability tests on your current site',
              'On-site polls on shoppers’ questions and objections',
              'Customer surveys and review mining',
              'Competitor and positioning review',
            ],
          },
          {
            title: 'Strategy',
            items: ['Keep, remove, change, add and test decisions for every page', 'Site map, navigation and wireframes', 'Conversion copy from voice-of-customer research'],
          },
          { title: 'Creative direction and design', items: ['Mood board approval', 'Desktop and mobile design, homepage and product page first'] },
          { title: 'Validation', items: ['Usability tests, card sorting or A/B tests on your current site, wherever your timeline allows'] },
          {
            title: 'Build and launch',
            items: ['A custom Shopify theme, QA’d on every device, or Figma file delivered to your dev team', 'Launch, performance is measured against your old baseline'],
          },
          { title: 'After launch', items: ['Keep A/B testing for ongoing revenue lifts'] },
        ],
      },
      theirs: {
        title: 'Typical design agency',
        subtitle: '7 steps, from brief to launch',
        groups: [
          { title: 'Kickoff', items: ['Brief', 'Creative brainstorming and personas'] },
          { title: 'Design', items: ['Wireframes', 'Mood board', 'Adding content', 'Final design'] },
          { title: 'Build and launch', items: ['Build and launch'] },
        ],
        skipped: {
          title: 'What a typical agency skips',
          items: [
            'Customer research and analytics on your current site',
            'Keep, remove, change and test decisions from quant & qual data',
            'Validation before launch',
            'Testing after launch',
          ],
        },
      },
    },
    {
      kind: 'cards',
      title: 'Three ways to redesign with SplitBase',
      columns: 3,
      style: 'plain',
      items: [
        { title: 'CRO first, then rebuild', body: 'Start with a testing program on your current site. When the tests hit the limits of your theme, we rebuild on what they proved. How our biggest redesigns started, including Transparent Labs and Riddle.' },
        { title: 'Full redesign', body: 'We research, design, build and launch your new Shopify site, then keep testing on top of it. Best when you’re replatforming, rebranding or have outgrown your theme.' },
        { title: 'Redesign guidance', body: 'Your designers or agency build the site. We bring the research, strategy, design reviews and the tests that de-risk launch. Best when you have an in-house team or a redesign already underway.' },
      ],
      aside: { text: 'After launch, most clients stay on a CRO program so the new site keeps improving.', link: proposal },
    },
    {
      kind: 'quotes',
      items: [
        {
          quote: 'We had zero dips in conversion rates after re-launching, and we made more sales from day one. The data we learned became our go-to resource for guiding our new direction.',
          name: 'Vanessa Roberts',
          role: 'COO, Primal Pit Paste',
          result: '+21% conversion rate',
        },
        {
          quote: 'How the design would communicate our brand value and premium feel was probably one of my biggest concerns in the beginning, but it was not an issue at all. And with the improvements we saw, they get it.',
          name: 'Angela L.',
          role: 'Pellu (formerly Nudu)',
          result: '+191% mobile add-to-cart rate',
        },
        {
          quote: 'We’re making smarter decisions about why we are embarking on any new project. Our new initiatives are based on research, data and educated insights.',
          name: 'Alice Millard',
          role: 'Marketing, Haute Hijab',
          result: '+26.8% conversion rate',
        },
      ],
    },
    {
      kind: 'fit',
      title: 'Do you need a redesign, or better tests?',
      quote: {
        quote:
          'If the goal is fixing performance, most brands should be A/B testing and elevating the site inside a testing program. A redesign makes sense for a rebrand, a perception problem, or a site that’s fallen behind what the market expects.',
        name: 'Raphael Paulin-Daigle',
        role: 'Founder of SplitBase',
      },
      yes: {
        title: 'A redesign makes sense when',
        items: [
          'You’ve hit a plateau and the site can’t carry the brand to the next stage',
          'You’re replatforming to Shopify or rebranding',
          'Your theme is slow and patched, so every new idea is expensive to ship',
          'Your site looks cheaper than your products',
        ],
      },
      no: {
        title: 'Optimize instead when',
        items: [
          'The site works and only some pages leak revenue',
          'You need results fast, from the site you already have',
          'You need a lift before peak season',
          'You want a new look, but don’t want to risk current performance',
        ],
      },
      aside: { text: 'Not sure which one you need?', link: { label: 'Get a free proposal and we’ll tell you.', href: '/get-proposal' } },
    },
    {
      kind: 'split',
      tone: 'soft',
      title: 'What a full redesign includes',
      body: [
        'Scope depends on your brand: how many page templates you need, how much creative direction, whether we build on your current theme or a new one, and any migration.',
        'Tell us where you are and we’ll send a proposal built around your goals.',
      ],
      cta: proposal,
      figure: {
        type: 'list',
        marker: 'check',
        items: [
          'A dedicated team, led by a CRO strategist',
          'Customer, analytics and competitor research',
          'Redesign strategy, site map and wireframes',
          'Creative direction and conversion copywriting',
          'Desktop and mobile design, in a Figma design system',
          'A fully custom Shopify theme, QA’d on every device',
          'Tracking checks and a 90-day testing roadmap',
        ],
      },
    },
    {
      kind: 'faq',
      title: 'Website redesign questions, answered',
      body: 'Can’t find yours? Ask us in the proposal form.',
      cta: proposal,
      asides: [{ ...faqDirectory, text: 'More redesign questions?' }],
      items: [
        { q: 'What does an ecommerce website redesign agency do?', a: 'An ecommerce website redesign agency rebuilds your store’s design, structure and code. SplitBase is a CRO-led redesign agency for $10M+ DTC brands on Shopify: a CRO strategist leads every project, we decide what to keep, change and test, then design, build and launch the new site, and keep testing after it goes live.' },
        { q: 'How much does an ecommerce website redesign cost?', a: 'Every redesign is priced to its scope, so we don’t publish prices. What drives it: how many unique page templates you need, how much creative direction the brand needs, whether we build on your current theme or a new one, and any migration.' },
        { q: 'How long does a Shopify website redesign take?', a: 'It depends on how many templates you need, how much creative direction the brand needs, any migration, and your launch date. We plan the phases around your date in the proposal. Creative direction and design usually take longer than the build.' },
        { q: 'Will a redesign hurt our conversion rate?', a: 'It can, because a redesign changes everything at once. We lower the risk by keeping what already converts, validating the big decisions before launch, leaving price and offer changes out of the launch, and measuring the new site against your old baseline.' },
        { q: 'Should we redesign or optimize our current site?', a: 'If the site works and only some pages leak revenue, optimize: it’s faster and cheaper. Redesign when you’ve hit a plateau, you’re replatforming or rebranding, or your theme makes every change slow and expensive.' },
        { q: 'Do you build custom Shopify themes or use templates?', a: 'Fully custom. We start from a Shopify-approved base theme for speed and stability, so it never looks like a template, and build one flexible product page template your team can edit without a developer.' },
        { q: 'Can you move us to Shopify from Magento, BigCommerce or Salesforce Commerce Cloud?', a: 'Yes. A replatform is the best moment for a redesign, since the site is being rebuilt anyway. Primal Pit Paste moved from BigCommerce to Shopify Plus with our redesign guidance and saw a 21% conversion lift.' },
        { q: 'Will a redesign hurt our SEO?', a: 'Not the way a replatform can. On Shopify, a redesign is a new theme: your URLs, titles and meta descriptions live in Shopify, so they stay as they are. We keep the content and headings your key pages rank for and strip out app bloat. If you’re also replatforming, we plan URL changes with your SEO team.' },
        { q: 'Do you do branding, logos or photography?', a: 'No. We design websites for brands, including brands in the middle of a rebrand, using your brand guidelines and imagery. We’ll tell you early if you need new photography.' },
        { q: 'Can you work with our in-house designers or design agency?', a: 'Yes. With redesign guidance, your team or agency designs and builds, and we bring the research, strategy, design reviews and tests.' },
        { q: 'Another agency already designed our new site. Can you test it before launch?', a: 'Yes. We review the design against your customer research and data, and depending on your timeline, validate the riskiest changes with usability tests or A/B tests on your current site before you switch over.' },
        { q: 'What happens after launch?', a: 'That’s when the real work starts. We measure the new site against your old baseline, and most clients keep a CRO program running, about four tests a month, starting with the changes we kept out of launch.' },
        { q: 'How do you measure whether a redesign worked?', a: 'Revenue per visitor first, then conversion rate, average order value, subscription rate and add-to-cart rate by device, compared with the same period before launch.' },
        { q: 'Who is a SplitBase redesign for?', a: 'DTC brands doing $10M+ a year on Shopify or Shopify Plus, or moving to it. If the site works and only some pages leak revenue, a CRO program on your current site is usually the better first step.' },
      ],
    },
    {
      kind: 'cta',
      tone: 'tan',
      title: 'Planning a redesign? Get a second opinion first.',
      body: 'Tell us what you’re planning. On a free 30-minute call, we’ll give you an honest second opinion, then propose a few ways to move forward.',
      cta: proposal,
    },
  ],
};

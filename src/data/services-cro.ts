import type { ServicePage } from './services';
import { caseHref, quotes, faqDirectory, auditAside } from './services-shared';

export const croServices: ServicePage = {
  path: '/cro-services',
  name: 'Ecommerce CRO Services',
  title: 'Ecommerce Conversion Rate Optimization Services | SplitBase',
  description:
    'Ecommerce conversion rate optimization (CRO) services for 8-9 figure DTC brands: customer research and A/B testing that grow revenue without more ad spend.',
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'ATTN: 8 & 9-FIGURE ECOMMERCE BRANDS',
      title: 'Ecommerce CRO services that grow revenue without more ad spend',
      lead: 'SplitBase runs CRO programs for 8 and 9-figure DTC brands. Our team researches your customers, runs A/B tests in your testing tool, and builds the winners into your site. On average, clients see a 6–10x ROI in their first three months.',
      body: [
        '**Feel like you’re not yet reaching the conversion rate and revenue numbers you want?**',
        'You get a full team assigned to your brand: CRO strategists, conversion-trained designers, test developers, data analysts and conversion copywriters. We’ve run this program for leading DTC brands since 2015.',
      ],
      primary: { label: 'Book Your Free Discovery Call', href: '#proposal-form' },
    },
    {
      kind: 'logos',
      tone: 'soft',
      heading: 'Trusted by 8 & 9-figure ecommerce brands',
      logos: ['amika', 'Sunday Riley', "Kiehl's", 'Hyperice', 'Dr. Squatch', 'Manduka', 'Glamnetic', 'ButcherBox'],
    },
    { kind: 'quotes', items: [quotes.pinto, quotes.bobby] },
    {
      kind: 'form',
      id: 'proposal-form',
      title: 'Talk to a CRO strategist',
      body: 'We only have 3 spots this month for new brands to join our client roster. Fill out the form below to book a call about your goals, your numbers and your store, and find out if SplitBase is the right fit.',
      asideTitle: 'Find out what’s holding your conversion rate back',
      asideBody: 'Book a call and we’ll talk through your numbers, your goals and where your store is losing sales:',
      submitLabel: 'Book My Discovery Call',
    },
    {
      kind: 'split',
      tone: 'soft',
      title: 'What our A/B tests help you ==decide==',
      figure: {
        type: 'list',
        marker: 'question',
        items: [
          'What’s the best shipping threshold to increase conversions and AOV?',
          'Should we default to subscription, or to one-time purchase?',
          'How should we approach bundling?',
          'How can we effectively educate customers without drowning them in information?',
          'Is page layout A better than page layout B?',
          'Which product feature should we talk about most?',
          'Which marketing angle is best for conversion?',
          'Which customer persona should we double down on for optimal acquisition costs?',
        ],
      },
      after: [
        '**Those are just a few of the questions we can help you find the answer to.**',
        'Stop guessing. A/B tests, usability tests and copy tests show you what works before you roll it out to every visitor.',
        'Through A/B testing, usability testing, copy testing, and other optimizations, we ensure that your website is relevant to your customers and equipped to convert.',
        'They also catch changes that would have cost you sales before they go live.',
      ],
    },
    {
      kind: 'quotes',
      tone: 'soft',
      items: [
        { ...quotes.steph, role: 'VP of Marketing', result: '78X ROI on SplitBase’s services' },
        { ...quotes.sunny, role: 'COO' },
      ],
    },
    {
      kind: 'split',
      eyebrow: 'The 3Ps method: Patterns, Perception, Proof',
      title: 'Our CRO process starts with your customers, ==not best-practice lists==',
      body: [
        'Every test idea comes out of our 3Ps method. **Patterns:** we study how visitors behave, what customers say and where they get stuck. **Perception:** we look at how your brand is seen next to competitors. **Proof:** we A/B test the offers, pathways and experiences that drive revenue.',
        'When brands don’t see results from conversion optimization and A/B testing, it’s not because of a lack of effort, but rather due to the wrong approach: copying competitors, lists of best practices and test ideas, or what’s worked for other brands. Those will only take you so far.',
        'SplitBase clients see needle-moving results fast, because test ideas come directly from quantitative and qualitative customer insights, not random best practices.',
        'Our method doesn’t chase cheap conversion tricks. It uses your customers’ behavior and psychology as the lever for growth.',
      ],
      figure: { type: 'media', label: 'The Testing Trifecta research process', ratio: '1 / 1', variant: 'screen' },
    },
    {
      kind: 'quotes',
      items: [
        {
          quote:
            "Working with SplitBase was a game-changer. They executed numerous hypothesis-driven tests, while also setting up robust event tracking to ensure we understood each test's impact. Their qualitative reports provided deeper insights into our customer base as our product line expanded and diversified.",
          name: 'Chris K.',
          role: 'Head of Growth',
          brand: 'Birthdate Co.',
        },
        {
          quote:
            'We were having a hard time scaling our revenue optimization efforts before partnering with SplitBase. Working together quickly resulted in impactful revenue per visitor growth and the confidence to scale our brand into new channels.',
          name: 'Josh Elizetxe',
          role: 'Founder & CEO',
          brand: 'Snow',
        },
      ],
    },
    {
      kind: 'cards',
      tone: 'soft',
      title: 'What’s included in our ecommerce CRO services',
      body: 'One team owns the whole program, from research to the winning code on your site. Be as hands-on or hands-off as you like.',
      columns: 3,
      items: [
        { title: 'Customer research', body: 'Analytics, heatmaps, session recordings, surveys and review mining show why shoppers leave without buying.' },
        { title: 'Strategy and test roadmap', body: 'Every idea is ranked by likely revenue impact, so the biggest bets run first.' },
        { title: 'Design, copy and development', body: 'Our designers, copywriters and developers build every test variation to your brand guidelines.' },
        { title: 'QA, launch and analysis', body: 'Tests run in your A/B testing tool, such as Intelligems, and every result is broken down by device.' },
        { title: 'Winners built into your site', body: 'Our developers ship the winning versions, so your team doesn’t have to.' },
        { title: 'Reporting you can follow', body: 'A live dashboard, a report for every test, weekly calls and a private Slack channel.' },
      ],
    },
    {
      kind: 'cards',
      title: 'How our CRO program works',
      columns: 4,
      items: [
        { label: 'Weeks 1–2', title: 'Research and roadmap', body: 'We dig into your data and your customers to find what stops people from buying, then rank test ideas by likely impact.' },
        { label: 'Week 2', title: 'First test live', body: 'Your first A/B test usually launches by the end of week two.' },
        { label: 'Months 1–3', title: 'Test, learn, ship', body: 'New tests launch every month. You get a report on every result, and we build the winners into your site.' },
        { label: 'Month 3 on', title: 'Full speed', body: 'Each result feeds the next round of tests. On average, clients see a 6–10x ROI by month three, and most stay 18 months or more.' },
      ],
    },
    {
      kind: 'split',
      tone: 'tan',
      title: 'What you gain from working with SplitBase',
      points: [
        { title: 'Actionable customer insights', body: 'Our 3Ps method shows what gets your customers buying and what stops them in their tracks, so you see exactly what’s holding you back.' },
        { title: 'Data-driven decisions', body: 'Gain clarity into which changes to make on your website to improve performance. No more guessing or relying on gut feelings: a scientific approach to website optimization, made for ecommerce.' },
        { title: 'Make more money', body: 'We exist to help you make more money. By helping you increase conversions, AOV and even LTV, you’ll increase the ROI of your ad spend and, as a result, improve profitability.' },
      ],
      figure: { type: 'media', label: 'Collage of landing pages and tests we designed', ratio: '4 / 3', variant: 'screen' },
      cta: { label: 'Get Your Free Proposal', href: '/get-proposal' },
    },
    {
      kind: 'fit',
      title: 'Who our CRO services are for',
      body: 'Our programs work best for a specific kind of brand. Here’s how to tell if that’s you.',
      yes: {
        title: 'A good fit if you:',
        items: [
          'Sell DTC and do $10M+ a year online, with 3,000+ orders a month',
          'Grow mainly through paid media, and rising acquisition costs cap how much you can spend',
          'Want one partner to own research, testing and execution',
        ],
      },
      no: {
        title: 'Not the right fit if you:',
        items: ['Are under $10M a year or 3,000 orders a month', 'Want ad management in the same retainer', 'Run a B2B or lead-gen site'],
      },
      aside: { text: 'Selling on Shopify or Shopify Plus?', link: { label: 'See how our Shopify CRO agency works', href: '/shopify-cro-agency' } },
    },
    {
      kind: 'cards',
      tone: 'soft',
      title: 'CRO for beauty, supplement and personal care brands',
      body: 'We’ve run CRO and landing page programs for brands in your category. A few results:',
      columns: 3,
      style: 'card',
      items: [
        {
          label: 'Beauty and skincare',
          stats: [
            { value: '~$1.6M', label: 'added revenue for Kiehl’s after we reduced checkout drop-off', href: caseHref('kiehls') },
            { value: '+26%', label: 'conversions for INH Hair from product page tests', href: caseHref('inh-hair') },
            { value: '406% ROI', label: 'in three months for a celebrity-led beauty brand', href: caseHref('celebrity-beauty-brand') },
          ],
        },
        {
          label: 'Supplements and wellness',
          stats: [
            { value: '22% → 38%+', label: 'subscription take rate for Transparent Labs', href: caseHref('transparent-labs') },
            { value: '+39%', label: 'subscription conversions from Ancestral Supplements’ landing pages', href: caseHref('ancestral-supplements') },
          ],
        },
        {
          label: 'Personal care and subscriptions',
          stats: [
            { value: '+$800K/mo', label: 'estimated added monthly revenue from Dr. Squatch’s CRO program', href: caseHref('dr-squatch') },
            { value: 'Up to 25%', label: 'higher Meta ROAS for Snow Teeth Whitening', href: caseHref('snow') },
          ],
        },
      ],
    },
    {
      kind: 'cases',
      title: 'CRO case studies from DTC brands',
      style: 'rows',
      items: [
        {
          brand: 'Dr. Squatch',
          metric: { value: '+$800,000', unit: '/ month', label: 'Revenue Through Conversion Optimization' },
          title: 'Dr. Squatch Adds $800,000+/Month in Revenue Through Conversion Optimization',
          body: [
            'Dr. Squatch’s CEO hired SplitBase when the brand was still in the low 8-figures. With significant Meta and YouTube budgets (and, later, a Super Bowl ad), converting visitors at the lowest possible acquisition cost was critical.',
            'Ongoing customer research fed hundreds of A/B tests and landing pages across the subscription flow, bundles, quiz and navigation. The program generated $9.6M in annualized revenue through CRO.',
          ],
          href: caseHref('dr-squatch'),
          linkLabel: 'Read the Dr. Squatch case study',
        },
        {
          brand: 'INH Hair',
          metric: { value: '+26%', label: 'Conversions from product page optimizations' },
          title: 'Product Page Optimizations Increased INH Hair’s Conversions by 26%',
          body: [
            'Research showed shoppers didn’t know the product category or how to use the products. We tested how-to videos, GIFs, new page sections and clearer descriptions.',
            'Conversions increased by 26%, adding over six figures in revenue.',
          ],
          href: caseHref('inh-hair'),
          linkLabel: 'Read the INH Hair case study',
        },
        {
          brand: 'Hyperice',
          metric: { value: '78x', unit: 'ROI', label: 'From Conversion Optimization and Landing Page Efforts' },
          title: 'Hyperice gets 78x ROI from Conversion Optimization and Landing Page Efforts',
          body: [
            'Hyperice had strong organic traffic but few landing pages and a site that wasn’t fully optimized for paid scale.',
            'We designed brand-aligned landing pages and A/B tests with their brand, web and media teams: a 78x ROI and an additional $934,000/month in revenue.',
          ],
          href: caseHref('hyperice'),
          linkLabel: 'Read the Hyperice case study',
        },
      ],
    },
    {
      kind: 'quotes',
      items: [
        {
          quote: 'I can’t rave more about the SplitBase team and the value we have gained.',
          name: 'Sharon Pak',
          role: 'Co-Founder',
          brand: 'INH Hair',
          result: '6 figures in additional revenue generated',
        },
        {
          quote: 'Working with SplitBase has been a game-changer for us. They boosted our conversion rate and allowed us to scale to new heights.',
          name: 'Anthony Rumbello',
          role: 'Founder & CEO',
          brand: 'NeuroMD',
          result: '55.3% conversion rate increase',
        },
      ],
    },
    {
      kind: 'cta',
      tone: 'soft',
      title: 'Ready to break through your conversion plateau?',
      body: 'Book a call to talk through your numbers, your goals and your store, and find out whether a CRO program can pay for itself for your brand.',
      cta: { label: 'Get your free proposal', href: '/get-proposal' },
    },
    {
      kind: 'faq',
      title: 'Ecommerce CRO services, answered',
      body: 'Can’t find yours? Bring it to a free call with our team.',
      cta: { label: 'Book a Call', href: '/get-proposal' },
      asides: [auditAside, faqDirectory],
      items: [
        { q: 'How much do your ecommerce CRO services cost?', a: 'Programs start at $8,500 a month. Your price depends on your traffic and scope: the more orders you get, the faster tests reach a result and the more we can run each month. We charge a monthly retainer and only take on brands where we see a path to at least a 3x ROI.' },
        { q: 'Who are your CRO services for?', a: 'DTC brands doing $10M+ a year online and at least 3,000 orders a month, many of them in beauty, skincare, supplements and personal care. We work with Shopify and Shopify Plus brands, and with brands on other ecommerce platforms.' },
        { q: 'What results can we expect, and how soon?', a: 'Most programs launch their first test in week two. Expect early wins and clear learnings within one to two months, and a 6–10x ROI on average by the end of month three. Over a full year, clients typically add six to seven figures in revenue.' },
        { q: 'Is there a minimum commitment?', a: 'Yes. Programs start with a minimum term so tests have time to reach reliable results and build on each other. We share the exact term in your proposal. Most clients stay with us for 18 months or more.' },
        { q: 'What can you A/B test?', a: 'Anything that affects whether someone buys: product pages, bundles, subscription options, quizzes, navigation, landing pages, checkout steps, pricing presentation, offers and free-shipping thresholds. We test changes big enough to move revenue, not just copy tweaks.' },
        { q: 'Which A/B testing tool do you use?', a: 'We run tests in your A/B testing tool, such as Intelligems, VWO or Convert, and we’re official partners of all three. Our developers build each test, and our analysts break down every result by device and other key segments.' },
        { q: 'Do you implement the winning tests?', a: 'Yes. Our developers build the winners straight into your theme, so you don’t need your own developers to ship them.' },
        { q: 'What do reporting and support look like?', a: 'You get a live dashboard with every test that’s planned, running or finished, plus a full report for each one. Our optimization managers run weekly or bi-weekly calls, and your team gets a private Slack channel with ours.' },
        { q: 'Should we hire an in-house CRO specialist or work with an agency?', a: 'One hire covers one role, but a CRO program needs research, strategy, design, copy, development and analysis. With SplitBase you get strategists, designers, developers, analysts and copywriters from day one, plus what we’ve learned running CRO for DTC brands since 2015.' },
        { q: 'How is SplitBase different from other CRO agencies?', a: 'Test ideas come from research on your customers, not best-practice lists. We’re judged on revenue, profit and LTV, not just conversion rate. And we build the winners into your site, so results don’t stall in a slide deck.' },
      ],
    },
  ],
};

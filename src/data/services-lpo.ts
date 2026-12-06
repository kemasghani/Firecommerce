import type { ServicePage } from './services';
import { caseHref, faqDirectory, auditAside } from './services-shared';

export const landingPageOptimization: ServicePage = {
  path: '/landing-page-optimization',
  name: 'Landing Page Optimization',
  title: 'Landing Page Optimization Agency & Design Services | SplitBase',
  description:
    'SplitBase is a landing page optimization agency for 8-9 figure DTC brands. We design, build and A/B test pages that convert. Trusted by Dr. Squatch and Amika.',
  blocks: [
    {
      kind: 'hero',
      eyebrow: 'Landing Page Design & Optimization Service for Ecommerce',
      title: 'Landing page optimization that allows 8 & 9 figure DTC brands to scale acquisition.',
      lead: 'To increase conversion rates, AOV, MER, ROAS, and all other metrics you care about, you need landing pages that bridge the gap between your ads and your products. Lucky for you, that’s exactly what we do.',
      primary: { label: 'Get a Free Proposal →', href: '/get-proposal' },
    },
    {
      kind: 'gallery',
      items: [
        { brand: 'Grinds', title: 'Listicle landing page' },
        { brand: 'Oakcha', title: 'Hero landing page' },
        { brand: 'amika', title: 'Press-led hero page' },
        { brand: 'Hyperice', title: 'Problem-first hero page' },
        { brand: 'Birthdate Co.', title: 'Gifting landing page' },
        { brand: 'Laura Geller', title: 'Advertorial landing page' },
      ],
    },
    {
      kind: 'metrics',
      items: [
        { brand: 'Primally Pure', value: '+46%', label: 'Conversion Rate Increase' },
        { brand: 'Dr. Squatch', value: '+$800,000', unit: '/ month', label: 'Additional Revenue' },
        { brand: 'DIFF Eyewear', value: '+55%', label: 'Conversion Rate Increase' },
      ],
    },
    {
      kind: 'split',
      id: 'lp-pages',
      tone: 'soft',
      title: 'Optimizing your ads is only ==half the battle.==',
      lead: 'People are clicking… but you need those clicks to turn into purchases.',
      body: [
        'We’ve spent 10+ years refining our CRO methodology and generating a combined $100,000,000+ in additional revenue for leading DTC brands through landing pages and conversion optimization.',
        'It’s time to generate more from your existing paid spend.',
      ],
      cta: { label: 'Get Started with Landing Pages →', href: '/get-proposal' },
      figure: { type: 'media', label: 'NeuroMD landing page matched to its Facebook ad', ratio: '5 / 4', variant: 'screen' },
    },
    {
      kind: 'cards',
      title: 'Why brands hire SplitBase as their landing page optimization agency',
      columns: 3,
      style: 'divided',
      items: [
        { title: 'We build landing pages personalized to your ads.', body: 'Unlike most agencies that build pages off templates and best practices, we make sure your potential customers see what they need to see in order to buy. Through extensive user research, we create landing pages that educate and address your customers’ top questions.' },
        { title: 'Conversion Optimization is at our core.', body: 'We’re not just a landing page agency, we’re a conversion optimization agency first, with CRO strategists, copywriters, designers, developers and analysts working together to create landers that elevate your brand and convert your users.' },
        { title: 'What’s best to test? We’ll let you know.', body: 'Not sure what type of landing page you need? An advertorial, a listicle, a quiz, or a hero-style page? We’ll analyze your ad library, analytics, and customer segments to determine the best landing page type for your acquisition strategy.' },
      ],
    },
    {
      kind: 'accordion',
      items: [
        { title: 'A/B testing & optimization of existing landing pages', body: 'You already have landing pages but you’re unsure how to improve them, what to test, or simply don’t have time to do it in-house? We help brands create and run experimentation programs that improve the performance of their landing pages, month-over-month.' },
        { title: 'Strategy & build of new landing pages', body: 'You know you need landing pages, and you want a team of experts to build them on your behalf? We take care of the entire process from research and strategy to launch. Building landing pages that convert is what we do best.' },
        { title: 'Built so marketing teams can easily make edits', body: 'Whether we code your landing pages directly in your Shopify theme or build them in Replo, marketing teams can easily update text, images or products, update pages during sales, or duplicate them to create A/B test variants.' },
      ],
      figure: { label: 'Laundry Sauce advertorial and listicle landing pages', ratio: '1 / 1', variant: 'screen' },
      reverse: true,
    },
    {
      kind: 'cases',
      title: 'Landing page case studies',
      style: 'quotes',
      items: [
        {
          brand: 'Laura Geller',
          title: 'Laura Geller',
          quote: {
            quote:
              'The end to end experience of working with the SplitBase team was incredible. The level of **attention to detail** that went into making this landing page is above and beyond. They also worked really well with our internal brand marketing teams to make sure we were creating a landing page based on brand performance marketing principles.',
            name: 'Bobby M.',
            role: 'VP of Digital, Laura Geller',
          },
          metric: { value: '43%', label: 'Increase in conversion rate' },
          href: caseHref('laura-geller'),
          linkLabel: 'Read the Laura Geller case study →',
        },
        {
          brand: 'NeuroMD',
          title: 'NeuroMD',
          quote: {
            quote:
              'Working with SplitBase has been a game-changer for us. Their comprehensive redesign of our main landing page **boosted our conversion rate and allowed us to scale to new heights**. They always have tests in the pipeline and really feel like they are part of our team.',
            name: 'Anthony Rumbello',
            role: 'Founder & CEO, NeuroMD',
          },
          metric: { value: '55.3%', label: 'Increase in conversion rate' },
          href: caseHref('landing-pages-neuromd'),
          linkLabel: 'Read the NeuroMD case study →',
        },
        {
          brand: 'Birthdate Co.',
          title: 'Birthdate Co.',
          quote: {
            quote:
              'Working with SplitBase was **a game-changer**. They executed numerous hypothesis-driven tests, while also setting up robust event tracking to ensure we understood each test’s impact. Thanks to SplitBase, we now have a clearer path to growth and a deeper connection to our customers.',
            name: 'Chris Kalamchi',
            role: 'Head of Growth, Birthdate Co.',
          },
          metric: { value: '$2M+', label: 'Annualized Revenue Impact' },
          href: caseHref('birthdate-co'),
          linkLabel: 'Read the Birthdate Co. case study →',
        },
      ],
    },
    {
      kind: 'ctaBand',
      title: 'Landing pages engineered to grow every metric you care about',
      body: 'Landing pages built from customer research, designed to your brand and tested every month.',
      checklist: ['Increase Conversion Rate', 'Increase AOV', 'Lower CAC'],
      cta: { label: 'Get Your Proposal', href: '/get-proposal' },
    },
    {
      kind: 'accordion',
      tone: 'soft',
      title: 'Landing pages we design and optimize',
      body: 'Different goals call for different landing pages because there isn’t a one-size-fits-all approach. In combination with your business goals and what we uncover about your customers in our research process, we’ll recommend one or more of the following landing pages.',
      items: [
        { title: 'Hero', body: 'This is probably what you think of when you think of a landing page. It’s focused on **compelling the reader to take one action**, usually add to cart, for one product or one collection of products.' },
        { title: 'Quiz', body: 'An interactive approach that both educates and engages people with your brand and products. It’s a fun and effective sales tool that generates leads and builds relationships.' },
        { title: 'Advertorial & Listicle', body: 'This type of landing page incites curiosity, and is an effective tool in driving conversions. It’s focused on educating and answering questions about your product without directly selling it.' },
      ],
      figure: { label: 'Examples of hero, quiz and advertorial landing pages', ratio: '4 / 3', variant: 'screen' },
    },
    {
      kind: 'cards',
      title: 'Our landing page optimization ==process==',
      body: 'Here’s our proven process tailored specifically for DTC brands',
      columns: 4,
      style: 'numbered',
      items: [
        { title: 'Quantitative Research', body: 'We dig into your analytics to **identify problems and opportunities**, so we can eliminate what doesn’t work and double down on what does.' },
        { title: 'Qualitative Research', body: 'We put ourselves in users’ shoes through usability testing, customer polls, surveys, and interviews to **understand customer needs, wants and desires.**' },
        { title: 'Testing Trifecta Strategy', body: 'Using insights from our quantitative and qualitative research, we **build a landing page strategy** that’s tailored to your brand, ad strategy, and customers.' },
        { title: 'Copywriting', body: 'Our conversion copywriters take this to the next level by **defining the tone, and writing copy** that resonates with your audience.' },
        { title: 'UX & Design', body: 'Our CRO-trained UX/UI designers use research insights, usability best practices and behavioral design to **design a landing page that will sell**, while matching your brand standards.' },
        { title: 'Development & QA', body: 'Our developers bring the page to life, coded directly in your Shopify theme or built in Replo, and **integrate it seamlessly** with your store, analytics and tech stack.' },
        { title: 'Launch & Reporting', body: 'We work alongside your marketing team so your ads, creatives and audiences are optimized for the pages we’ve built, and that **tracking is set up correctly**.' },
        { title: 'Test & Optimize', body: 'Month-over-month, we help you **create new landers and improve your existing ones**, so you’re always sending traffic to top performing pages.' },
      ],
    },
    {
      kind: 'pricing',
      style: 'card',
      title: 'Start converting more ad clicks into buyers.',
      name: 'Managed Landing Page Program',
      price: 'Starts at $8,500/month',
      includesTitle: 'Includes:',
      includes: [
        'Multiple landing pages & variants each quarter',
        'Ideation, customer research, strategy, copywriting, design + Figma file, development & QA, tech integration & tracking',
        'Ongoing A/B testing & optimization',
      ],
      bestFor: [
        'Brands who want to benefit from landing pages and ongoing CRO but don’t have the resources to do it in-house',
        'Brands with a minimum of 3,000 orders per month',
      ],
      cta: { label: 'Request Your Free Proposal →', href: '/get-proposal' },
      aside: auditAside,
    },
    {
      kind: 'cards',
      tone: 'soft',
      title: 'How we test landing pages: in Meta or in your A/B testing tool',
      body: 'Not every page change should be an A/B test. It depends on one question: could it change who Meta shows your ads to?',
      columns: 2,
      items: [
        {
          label: 'New pages, offers or angles',
          title: 'Launched as new ads in Meta',
          body: 'New pages, personas or offers launch as new ads in Meta. Your media buyer sets them up in your ad account, we measure the results.',
          list: [
            '**Duplicate, don’t replace.** The top ad, plus other ads with the same message, is duplicated in the existing campaign with the new URL. The originals keep running.',
            '**Match the scent.** We build the page around one ad’s message: the headline matches its hook, and the images and persona stay consistent.',
            '**Let the algorithm allocate.** No minimum budgets or forced spend. Meta decides how much goes to the new page.',
            '**Judge the campaign, not the page.** The goal is more total campaign spend at the same or better efficiency.',
          ],
        },
        {
          label: 'Iterations on existing pages',
          title: 'A/B tested in your testing tool',
          body: 'Changes that don’t affect who you reach are split-tested on your site in your testing tool, such as Intelligems, and judged on revenue per session, AOV, adds to cart and conversion rate. Typical tests:',
          list: ['New headlines and buy box changes', 'Section order and shoppable sections', 'Sending visitors to the PDP or checkout', 'New upselling / cross-selling features'],
        },
      ],
    },
    {
      kind: 'testimonials',
      heading: 'Here’s what our clients say about us',
      items: [
        {
          quote: "“Since working with SplitBase we've seen significant improvements across every metric, including AOV and conversion rate. We also appreciate the rapid turnaround in communication for ad hoc help with any conversion and site-related issues that come up.”",
          name: 'Sunny Gosain',
          role: 'COO, Moon Pod',
          brand: 'Moon Pod',
        },
        {
          quote: '“I truly can’t overstate how great a partner SplitBase has been to us and how strongly I recommend them. If you are an ecommerce brand struggling to optimize your store and compete with the big players in the space, SplitBase is the key to your success.”',
          name: 'Alice Millard',
          role: 'Associate Director of Marketing, Haute Hijab',
          brand: 'Haute Hijab',
        },
        {
          quote: '“From optimizing high traffic paid landing pages to testing complex features, SplitBase has been very valuable to our ecommerce website strategy. The team knows how to drive actionable insights, striking the right balance of qualitative & quantitative analysis.”',
          name: 'Stephen Pinto',
          role: 'Director of Product Management, Dr. Squatch',
          brand: 'Dr. Squatch',
        },
      ],
    },
    {
      kind: 'faq',
      tone: 'soft',
      title: 'Landing page optimization questions, answered',
      body: 'Can’t find yours? Bring it to a free call with our team.',
      cta: { label: 'Book a Call', href: '/get-proposal' },
      asides: [{ ...faqDirectory, text: 'More landing page questions?' }],
      items: [
        { q: 'Which tools do you use to build your landing pages?', a: 'We prefer to code your landing pages directly into your Shopify theme. We can also build them in Replo (we’re Replo partners), which makes it easy for your marketing team to edit sections, text, images or products, and to duplicate pages in a few clicks. We don’t recommend Unbounce if you’re on Shopify, as it lacks a solid integration.' },
        { q: 'Do you only help brands that use Shopify? What if I’m on BigCommerce, Magento, Salesforce, etc…', a: 'Shopify landing pages are the most common, but we can help no matter which ecommerce platform you use. If you’re not on Shopify, we’ll discuss how you’d like those pages coded on your site. Book a call with us to discuss your needs.' },
        { q: 'Do we own the landing pages SplitBase creates for us?', a: '100%. Once the project is complete, we’ll send you all the files and you will own all the rights. Pages coded in your theme or built in Replo live in your own store and accounts.' },
        { q: 'How long does it take from start to finish?', a: 'A landing page program is not a one-off page build. You get your first landing page within Month 1, and following iterations happen every 2-4 weeks. We start by sending a customer survey to your existing customers; the sooner it goes out, the sooner your first page is ready.' },
        { q: 'Is it possible to get a Figma file of the design so our team can code it in our theme?', a: 'Yes, we’ll send you the Figma file of the landing page and all design assets no matter what. The file is developer-ready and pixel-perfect for any dev team to follow.' },
        { q: 'Will you follow our brand design and voice guidelines?', a: 'Yes. Our clients are DTC brands with very specific brand guidelines, so our team knows how to work with those. As soon as we kick off, we’ll ask for your brand design and voice guidelines, plus any preferences or restricted language to keep in mind.' },
        { q: 'By how much should I see my conversion rate increase?', a: 'We frequently see ~20% increases versus traffic sent to product pages, but the impact varies from brand to brand and we can’t guarantee an increase. Laura Geller saw a 43% increase in conversions and DIFF Eyewear +55%. Success generally comes through a few iterations. Our ongoing program clients see a 6–10x ROI on average within the first 3 months.' },
        { q: 'How much does a landing page optimization agency cost?', a: 'Our Managed Landing Page Program starts at $8,500/month. It includes customer research, strategy, copywriting, design, development and QA, tracking setup, and ongoing A/B testing, with multiple landing pages and variants each quarter.' },
        { q: 'Should we hire a landing page agency, a freelancer or do it in-house?', a: 'A freelancer can design or build a page, but rarely covers the research, copywriting, development and testing a page needs to keep improving. An in-house team makes sense once you can staff every role. An agency gives you that whole team from the first month.' },
        { q: 'How do you test landing pages for Meta traffic?', a: 'It depends on whether the change could affect who Meta shows your ads to. New page types, personas, offers or price points are launched as new ads. Changes that keep the same audience, like a new headline or section order, are A/B tested on your site and judged on revenue per session.' },
      ],
    },
  ],
};

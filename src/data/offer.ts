/**
 * The product sold on the homepage: Claude skill files (.md) plus the full playbook guide (automating a marketing team), through a Polar checkout.
 * Copy here only states what the owner told us.
 * Pricing: the product costs `price` ($199) in Polar. The promo code is a real Polar discount, and the countdown on the
 * page runs to `promo.endsAt`, which must equal that discount's `ends_at` in Polar: change both together. Never a
 * timer that restarts per visitor or a code that keeps working after the timer ends (fake urgency is misleading under
 * Australian Consumer Law and in the other markets). After `endsAt` the page shows $199 and no code, even before a
 * rebuild.
 */
export const offer = {
  title: 'Rebuild your product pages with our Claude skills',
  includes: [
    { mark: 'claude', title: 'Claude skill files', body: '(.md)' },
    { mark: 'playbook', title: 'Full playbook guide', body: 'to automate your whole marketing team and bring in more money' },
  ] as { mark: 'claude' | 'playbook'; title: string; body: string }[],
  label: 'What you get',
  /** The product's price in Polar, in US dollars. */
  price: 199,
  promo: {
    code: 'WELCOME99',
    /** price with the code: Polar discount "Welcome offer: $100 off" */
    price: 99,
    endsAt: '2026-12-31T23:59:00Z',
    label: 'Code',
    endsIn: 'Code ends in',
    copy: 'Copy code',
    copied: 'Copied',
    failed: 'Copy failed',
    /** The burst over the hero film (PromoBurst.astro): the flame grows, bursts and leaves this card. */
    burst: {
      label: 'Welcome offer',
      claim: 'Claim at checkout',
      ends: 'Ends',
      close: 'Close the offer and watch the film',
    },
  },
  /**
   * The line under the headline. Source: the owner (10 Dec 2026): 200,000+ people have bought the brand's products
   * offline before this online launch; the three photos are real buyers who agreed to be shown.
   */
  trust: {
    lead: 'Trusted by',
    count: '200,000+',
    who: 'ecom players & agencies',
  },
  /** The Polar checkout link (https://buy.polar.sh/…). Empty: no buy button is shown. */
  checkout: 'https://buy.polar.sh/polar_cl_jkism1JTFK6NGHPWibMRs0YpTMlNdONk1C39t3wSzDW',
  buy: 'Get the skills + playbook',
  /** the button while the code is on */
  buyPromo: 'Get it for $99',
  soon: 'Checkout opens soon',
  secure: 'Secure checkout',
  /** follows `secure`; hidden on phones so the countdown and the lock share one line */
  secureBy: 'by Polar',
  /**
   * The guarantee (Guarantee.astro, and one line in the offer card). Source: the owner (11 Dec 2026): the product page
   * comes out exactly as the buyer wants, they tell us if they need an adjustment, and support runs 24 hours.
   * No refund, response time or number of adjustments was promised, so never add one here.
   */
  guarantee: {
    eyebrow: 'Guaranteed',
    lead: 'Your product page,',
    /** two lines on phones, one on wide screens, so the selection always hugs the words */
    promise: ['exactly the way', 'you want it.'],
    adjust: { ask: 'Need an adjustment?', answer: 'Just tell us.' },
    support: {
      title: '24/7 customer support',
      body: 'Day or night, we are here to help.',
      /** SupportFilm.astro: a HyperFrames loop, one day of requests getting done. The chat is illustrative: never present it as a real customer's. */
      film: {
        src: { sm: '/video/support-247-720.mp4', lg: '/video/support-247-1080.mp4' },
        poster: '/video/support-247.webp',
        /** For VideoObject structured data: first published (git), length. */
        published: '2026-12-11',
        seconds: 16,
        label:
          'Animation: customer support, 24/7. Our flame, wearing a headset, answers requests through a whole day and makes each change on the page: the button moves up, the photo gets bigger, the title fits on one line. At 02:14 someone writes "Still there? It’s 2 am." and the reply is "Always here. What’s next?"',
        caption: 'One day of support.',
      },
    },
    /** the line in the offer card */
    card: { lead: 'Guaranteed:', body: 'exactly the page you want' },
  },
  /** /thanks/: where Polar sends the buyer after paying (the checkout link's success URL). */
  thanks: {
    eyebrow: 'Payment received',
    title: 'Thank you. You are in.',
    body: 'Polar has emailed your receipt. Your skill files and the playbook guide go to the same email address. Nothing there? Check spam, then write to us.',
    home: 'Back to the homepage',
  },
  /**
   * Under the hero: what happens from the buy button to the files and the playbook. Keep step 3 true to how delivery
   * really works (today: we email the files and the playbook guide; when they are attached to the product in Polar,
   * say they are in the Polar customer portal and the email).
   */
  steps: {
    eyebrow: 'After you buy',
    title: 'From checkout to your first skill in Claude',
    /** `scene` picks the motion graphic in AfterYouBuy.astro; `promo` is a sentence shown only while the code runs. */
    items: [
      { scene: 'checkout', title: 'Open the checkout', body: 'The button opens Polar’s secure checkout.', promo: 'WELCOME99 is already filled in.' },
      { scene: 'pay', title: 'Pay once', body: 'Pay by card, in US dollars. Polar emails your receipt straight away.' },
      { scene: 'inbox', title: 'Get the files and the playbook', body: 'The skill files and the full playbook guide go to the email you paid with.' },
      { scene: 'claude', title: 'Load them into Claude', body: 'Add the .md skill files to Claude, then follow the playbook to automate your marketing team.' },
    ] as { scene: 'checkout' | 'pay' | 'inbox' | 'claude'; title: string; body: string; promo?: string }[],
    /** words inside the motion graphics (decorative; the step text says it all) */
    art: { secure: 'Secure checkout', product: 'Skills + playbook', code: 'Code', total: 'Total', pay: 'Pay', paid: 'Paid', confirmed: 'Payment confirmed', receipt: 'Receipt', files: 'Skill files', playbook: 'Playbook', mail: 'Your files and playbook', claude: 'Claude' },
  },
};

/** `$99`: no decimals for whole amounts. */
export const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

/**
 * How search engines and AI answers describe the offer: the homepage <title>, meta description, Open Graph and
 * Twitter text, the Product structured data and the top of /llms.txt. Facts only from `offer` above and site data.
 * Always the regular price (never the promo price): the promo ends, and the snippet must stay true after it.
 */
export const offerSeo = {
  /** 50-60 characters. */
  title: 'Claude Skills for Shopify Product Page CRO | FireCommerce',
  /** 140-160 characters. */
  description: `Claude skill files (.md) to rebuild Shopify product pages for conversion, plus the full playbook guide. ${money(offer.price)}, one payment via Polar, or book a consultation.`,
  /** The product's name in structured data and llms.txt. */
  name: 'Claude skills + playbook for Shopify product pages',
  /** Who it is for (offer.trust.who, in plain words). */
  audience: 'Shopify brands, ecommerce teams and agencies',
  /** Each item of `offer.includes` as one plain sentence. */
  includes: [
    'Claude skill files (.md) for rebuilding Shopify product pages for conversion',
    'The full playbook guide to automate your whole marketing team and bring in more money',
  ],
  /** How buying works (offer.steps), in order. */
  howToBuy: [
    'Open the checkout from the buy button on the homepage (Polar, secure checkout).',
    `Pay once by card, in US dollars (${money(offer.price)}). Polar emails the receipt.`,
    'The skill files and the full playbook guide go to the email address you paid with.',
    'Add the .md skill files to Claude, then follow the playbook.',
  ],
};

/**
 * The homepage FAQ (Faq.astro, with FAQPage structured data): the questions a buyer asks before paying, answered only
 * with facts already stated in `offer`, `offerSeo` and site data. No promo price (it ends, and the answer must stay
 * true without a rebuild), no refund or response time (never promised), no Claude plan or version (not stated).
 */
export const offerFaq = {
  eyebrow: 'Before you buy',
  title: 'Questions about the skills and the playbook',
  items: [
    {
      q: 'What do I get?',
      a: `${offerSeo.includes[0]}, and ${offerSeo.includes[1].charAt(0).toLowerCase()}${offerSeo.includes[1].slice(1)}.`,
    },
    {
      q: 'Who is it for?',
      a: `${offerSeo.audience} who want product pages that sell more, and a marketing team that runs on Claude.`,
    },
    {
      q: 'How much does it cost?',
      a: `${money(offer.price)}, paid once by card in US dollars through Polar’s secure checkout. Polar emails your receipt straight away.`,
    },
    {
      q: 'How do I get the files after I pay?',
      a: 'The skill files and the full playbook guide go to the email address you paid with. Nothing there? Check spam, then <a href="/contact/">write to us</a>.',
    },
    {
      q: 'How do I use them?',
      a: 'Add the .md skill files to Claude, then follow the playbook to rebuild your product pages and automate your marketing team.',
    },
    {
      q: 'What is guaranteed?',
      a: `${offer.guarantee.lead} ${offer.guarantee.promise.join(' ')} ${offer.guarantee.adjust.ask} ${offer.guarantee.adjust.answer} ${offer.guarantee.support.title}: ${offer.guarantee.support.body.charAt(0).toLowerCase()}${offer.guarantee.support.body.slice(1)}`,
    },
    {
      q: 'Can I talk to you before I buy?',
      a: 'Yes. <a href="/contact/">Book a consultation</a> and start with one product page: we reply by email with where it loses shoppers and what we would change first.',
    },
    {
      q: 'Are the before and afters on this site client work?',
      a: 'No. Each redesign is an independent concept built from the store’s public product page. The brands are not our clients and did not commission or endorse the work.',
    },
  ],
};

// The same snippet contract the blog enforces (src/content.config.ts): a bad edit fails the build.
if (offerSeo.title.length < 50 || offerSeo.title.length > 60) throw new Error(`offerSeo.title is ${offerSeo.title.length} characters (50-60)`);
if (offerSeo.description.length < 140 || offerSeo.description.length > 160)
  throw new Error(`offerSeo.description is ${offerSeo.description.length} characters (140-160)`);

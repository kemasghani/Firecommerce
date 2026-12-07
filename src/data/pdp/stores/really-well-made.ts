import type { PdpRevamp } from '../types';

/**
 * Really Well Made, Fritz Hansen Clam Portable Lamp (White / Nine Grey / Dusk Blue).
 * Sources: /products/clam-portable-lamp(.json) (description, finishes); GBP prices from /products/clam-portable-lamp.js
 * and the PDP fetched with a GB locale (the stored JSON and screenshots were geo-priced in IDR); PDP accordions
 * (Technical Information, Materials/Construction, Made to Order), "Reasons to shop with us", "no reviews yet",
 * footer (Peckham showroom, Clearpay), /policies/shipping-policy, /policies/refund-policy. Captured 7 Dec 2026.
 */
const PRICE = 189;

const reallyWellMade: PdpRevamp = {
  store: {
    slug: 'really-well-made',
    name: 'Really Well Made',
    domain: 'reallywellmade.co.uk',
    pdpUrl: 'https://reallywellmade.co.uk/products/clam-portable-lamp',
    country: 'UK (London)',
    priority: 'Sedang',
    category: 'Furnitur & homewares',
    theme: 'Dawn 7.0.0',
    revenue: '$3.9M',
    auditNote: 'Font custom, tapi struktur layout Dawn 2022 standar.',
  },
  strategy:
    'Sell a made-to-order design lamp with confidence: one swatch picker, the 3–4 week timeline and returns beside the CTA, size and battery life readable on the page, and the Clam collection as the cross-sell.',
  brand: {
    font: 'classic',
    colors: {
      bg: '#f7f5f1',
      surface: '#ffffff',
      ink: '#15123a',
      muted: '#55526b',
      line: '#e4e0d8',
      accent: '#b4536b',
      cta: '#15123a',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'really well made',
    wordmarkStyle: 'sans',
    art: { direction: 'studio', deep: '#1d1a4a', deepInk: '#f7f5f1', tint: '#eeeae2' },
    announcement: { text: 'Independent London design retailer since 2012 · found it cheaper? We price match', verified: true, source: 'PDP “Reasons to shop with us”' },
    nav: ['Furniture', 'Lighting', 'Homewares', 'Textiles & rugs'],
  },
  product: {
    collection: 'Lighting',
    title: 'Clam Portable Lamp',
    subtitle: 'Fritz Hansen · designed by Ahm & Lund · cordless, IP44',
    vendor: 'Fritz Hansen',
    currency: 'GBP',
    images: [
      { n: 2, alt: 'Fritz Hansen Clam Portable Lamp in White, front view on a white background', role: 'packshot' },
      { n: 6, alt: 'White Clam Portable Lamp on a wooden desk beside an office chair and bookshelf, showing its small size', role: 'scale' },
      { n: 1, alt: 'White Clam Portable Lamp glowing on a desk by a window', role: 'in-use' },
      { n: 5, alt: 'Light grey Clam Portable Lamp lit on a wooden table with glassware', role: 'lifestyle' },
      { n: 4, alt: 'Clam Portable Lamp in Dusk Blue on a wooden deck against a timber wall', role: 'lifestyle' },
      { n: 3, alt: 'Dark blue-grey Clam Portable Lamp on a walnut dining table beside a red tray', role: 'lifestyle' },
      { n: 201, alt: 'Graphic: Clam Portable Lamp with its size marked, 31 cm tall with a 17 cm shade, plus the 3-step touch dimmer and 12.5-hour battery', role: 'infographic', designed: true },
      { n: 202, alt: 'Graphic: what you receive: the Clam Portable Lamp in your finish, its replaceable LED and a 100 cm USB-C charging cable', role: 'contents', designed: true },
    ],
    options: [
      {
        name: 'Finish',
        display: 'swatch',
        values: [
          { label: 'White Clam', swatch: '#d9d6d0', image: 2 },
          { label: 'Nine Grey Clam', swatch: '#8a8780', image: 5 },
          { label: 'Dusk Blue Clam', swatch: '#5d6a82', image: 4 },
        ],
      },
    ],
    variants: [
      { options: ['White Clam'], price: PRICE, available: true },
      { options: ['Nine Grey Clam'], price: PRICE, available: true },
      { options: ['Dusk Blue Clam'], price: PRICE, available: true },
    ],
    highlights: [
      'Cordless: up to 12.5 hours at full brightness',
      'Touch dimmer with 3 brightness levels',
      'IP44: fine for the terrace or balcony',
      'Matt finish that hides fingerprints',
    ],
    summary:
      'Inspired by a seashell hiding a pearl, the Clam Portable by Ahm & Lund casts a soft, warm light. Cordless, so it moves from bedside to dining table to balcony.',
    badges: ['Made to order', 'Fritz Hansen'],
    priceNote: { text: 'Same price in all three finishes · authentic original design', verified: true, source: '/products/clam-portable-lamp.js + PDP “Reasons to shop with us”' },
  },
  buyBox: {
    ctaLabel: 'Add to basket',
    quantity: true,
    express: { label: 'Shop Pay', verified: false },
    instalments: { provider: 'Clearpay', count: 4, verified: true },
    delivery: {
      text: 'Made to order for you: about 3–4 weeks to produce, plus transit. We email tracking as soon as it ships; delivery options and costs are shown at checkout.',
      verified: true,
      source: 'PDP “Made to Order” + /policies/shipping-policy',
    },
    returns: {
      text: 'Request a return within 30 days of delivery (a £7.50 return-shipping fee is deducted). Made-to-order items carry special terms.',
      verified: true,
      source: '/policies/refund-policy + PDP “Made to Order”',
    },
    guarantee: { text: 'Found it cheaper? We price match.', verified: true, source: 'PDP “Reasons to shop with us”' },
    trust: [
      { icon: 'home', label: 'Independent London retailer since 2012', verified: true },
      { icon: 'badge-check', label: 'Authentic original designs only', verified: true },
      { icon: 'refresh', label: 'Price match promise', verified: true },
      { icon: 'truck', label: 'Tracked, reliable delivery', verified: true },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Light that moves with you',
      items: [
        { icon: 'zap', title: 'Cordless all evening', body: 'About 12.5 hours at full brightness, 24.5 hours at 50% and 54 hours at 20% on one charge.' },
        { icon: 'sparkle', title: 'Three moods, one touch', body: 'Tap the top of the shade to switch between three brightness levels.' },
        { icon: 'globe', title: 'Indoors and out', body: 'IP44-rated for temporary outdoor use on a terrace or balcony; store it indoors.' },
        { icon: 'leaf', title: 'Built to last', body: 'Replaceable LED and battery, polycarbonate shade and steel body with a fingerprint-resistant matt finish.' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Scale & placement',
      title: '31 cm of soft light, wherever you need it',
      body: 'At 31 cm tall with a 17 cm shade, the Clam Portable sits comfortably on a bedside table, a desk or a bookshelf, and is light enough to carry to the dining table at dinner.\n\nIt joins the Clam pendants, table and floor lamps by Ahm & Lund, so you can light a whole room in one family.',
      image: 6,
      imageAlt: 'White Clam Portable Lamp on a desk next to an office chair',
    },
    {
      kind: 'specs',
      title: 'The details',
      groups: [
        {
          name: 'Size & light',
          rows: [
            ['Dimensions', 'Ø 17 cm × H 31 cm'],
            ['Light source', 'LED (included, replaceable)'],
            ['Dimming', '3-step touch dimmer'],
            ['Light output ratio', '100%'],
            ['IP rating', 'IP44 (indoor and temporary outdoor use)'],
          ],
        },
        {
          name: 'Battery & charging',
          rows: [
            ['Battery life', 'Approx. 12.5 h at 100%, 24.5 h at 50%, 54 h at 20%'],
            ['Charging time', 'Approx. 9.5 h with a 5 V / 2.5 A power supply'],
            ['Cable', 'USB-C charging cable, 100 cm'],
            ['Battery', 'Replaceable'],
            ['Electrical', '230 V, 50–60 Hz, insulation class III'],
          ],
        },
        {
          name: 'Materials',
          rows: [
            ['Top shade', 'Wet-painted polycarbonate'],
            ['Bottom shade', 'Polycarbonate'],
            ['Body', 'Steel with wet-painted polycarbonate covers'],
            ['Designers', 'Ahm & Lund for Fritz Hansen'],
            ['Made in', 'China'],
          ],
        },
      ],
    },
    {
      kind: 'included',
      title: 'What’s in the box',
      items: [
        { label: 'Clam Portable Lamp', detail: 'In your chosen finish, LED included' },
        { label: 'USB-C charging cable', detail: '100 cm' },
        { label: 'Power adapter', detail: 'Not listed: confirm whether a plug is supplied' },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'Made to order, step by step',
      items: [
        { title: 'Order', body: 'Your lamp is ordered from Fritz Hansen in your chosen finish as soon as you check out.' },
        { title: 'Made for you', body: 'Production takes about 3–4 weeks. This estimate does not include transit from the supplier.' },
        { title: 'Shipped with tracking', body: 'We email a tracking link the moment it ships; delivery options and costs are shown at checkout.' },
        { title: 'Charge and enjoy', body: 'Charge it with the USB-C cable (about 9.5 hours), then take it wherever the evening goes.' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Complete the Clam collection',
      mode: 'addons',
      note: 'The lamp’s own family, as Shopify recommends it for this product, instead of the current outdoor-furniture suggestions.',
      items: [
        { title: 'Clam Pendant Lamp', price: 879.2, detail: 'Ahm & Lund for Fritz Hansen', image: 101, url: 'https://reallywellmade.co.uk/products/clam-pendant-lamp' },
        { title: 'Clam Table Lamp', price: 879.2, detail: 'Ahm & Lund for Fritz Hansen', image: 102, url: 'https://reallywellmade.co.uk/products/clam-table-lamp' },
        { title: 'Clam Floor Lamp', price: 1279.2, detail: 'Ahm & Lund for Fritz Hansen', image: 103, url: 'https://reallywellmade.co.uk/products/clam-floor-lamp' },
      ],
    },
    {
      kind: 'reviews',
      title: 'Be the first to review the Clam Portable',
      samples: [
        { title: 'Lives on the dining table now', body: 'Soft, warm light and the battery easily lasts a week of dinners. The matt Nine Grey looks lovely.', name: 'Sample reviewer', meta: 'Nine Grey Clam', rating: 5 },
        { title: 'Worth the wait', body: 'Took about a month as it was made to order, but the tracking emails kept me informed.', name: 'Sample reviewer', meta: 'Dusk Blue Clam', rating: 5 },
        { title: 'Smaller than I pictured', body: 'At 31 cm it suits a bedside table rather than a sideboard. Beautifully made though.', name: 'Sample reviewer', meta: 'White Clam', rating: 4 },
      ],
    },
    {
      kind: 'faq',
      title: 'Good to know',
      items: [
        { q: 'How big is it?', a: '31 cm tall with a 17 cm diameter shade, a good size for a bedside table, desk or shelf.' },
        { q: 'How long does the battery last?', a: 'About 12.5 hours at full brightness, 24.5 hours at 50% and 54 hours at 20%. A full charge takes about 9.5 hours with a 5 V / 2.5 A supply via USB-C.' },
        { q: 'Can I use it outside?', a: 'Yes, temporarily: it is IP44-rated for a terrace or balcony, but it is not for permanent outdoor installation and should be stored indoors.' },
        { q: 'When will it arrive?', a: 'It is made to order: about 3–4 weeks to produce, plus transit and delivery. You get tracking by email as soon as it ships.' },
        { q: 'Can I return it?', a: 'You can request a return within 30 days of delivery; a £7.50 return-shipping fee is deducted. Made-to-order items carry special terms, and UK consumers keep their 14-day cancellation right.' },
        { q: 'Found it cheaper elsewhere?', a: 'Tell us: we price match.' },
      ],
    },
  ],
  signature: {
    kind: 'eventPlanner',
    eyebrow: 'Made for you',
    title: 'When will my Clam arrive?',
    body: 'Fritz Hansen makes each lamp to order. Tell us when you need it and we will show the last day to order, with time kept back for transit from the supplier.',
    dateLabel: 'Need it by',
    leadDays: [15, 20],
    bufferDays: 5,
    bufferLabel: 'for transit from Fritz Hansen',
    source: {
      text: 'Made to order: about 3–4 weeks to produce; this estimate does not include transit from the supplier or delivery to you.',
      verified: true,
      source: 'PDP “Made to Order” + /policies/shipping-policy',
    },
  },
  changes: [
    {
      area: 'Lead time & delivery',
      before: '“Made to Order for you in 3–4 weeks” sits under the price with “Shipping calculated at checkout”; a collapsed box adds that lead times exclude transit. There is no delivery estimate or tracking promise.',
      after: 'The made-to-order timeline, tracking and checkout delivery options sit beside the CTA, with a 4-step “how made to order works” section below.',
      why: 'A 3–4 week wait is acceptable when it is explained; an unexplained wait makes shoppers buy an in-stock lamp elsewhere.',
      evidence: '2019 JMR study: each business day cut from delivery time raised online sales 1.45%.',
    },
    {
      area: 'Finish picker',
      before: 'The finish is chosen twice: a “White Clam” dropdown and, under it, three large unlabelled colour circles for the same choice.',
      after: 'One labelled swatch row (White, Nine Grey, Dusk Blue) that switches the main image to that finish.',
      why: 'Two controls for one decision add friction and doubt about which one counts, especially on mobile.',
    },
    {
      area: 'Specs & size',
      before: 'Dimensions, battery life, charging and IP rating are hidden in collapsed “Technical Information” and “Materials/Construction” accordions as one run-on paragraph, plus a PDF fact sheet.',
      after: 'Battery life, dimmer and IP44 as highlights; a readable specs table; and a scale story (31 cm × 17 cm) with the desk-and-chair image second in the gallery.',
      why: '“How big is it and how long does it last?” are the two questions for a portable lamp. Answering them on the page beats a PDF.',
      evidence: 'Baymard via grip.tools: 37% of sites lack in-scale images.',
    },
    {
      area: 'Returns',
      before: 'No return information on the PDP; the 30-day window and £7.50 return fee are only in the refund policy, and “special terms” for made-to-order items are not explained.',
      after: 'Returns stated beside the CTA and in the FAQ, including the UK 14-day cancellation right.',
      why: 'For a £189 lamp that takes a month to arrive, the return path is a key objection.',
      evidence: 'Baymard via grip.tools: 44% of sites don’t show the return policy on the PDP.',
    },
    {
      area: 'Empty block',
      before: 'A full-width black block about 400 px tall (an unloaded video or media section) sits between the buy box and “May we also suggest”.',
      after: 'Removed; that space now holds benefits and the scale story.',
      why: 'A blank black panel looks broken and breaks the scroll on the page that should be selling.',
    },
    {
      area: 'Cross-sell',
      before: '“May we also suggest” shows outdoor furniture: Pelagus Extendable Table (from £2,799.20), Virkelyst Low Table and Virkelyst Sofa.',
      after: '“Complete the Clam collection” with the store’s own Clam pendant (£879.20), table (£879.20) and floor (£1,279.20) lamps, each with its photo and link.',
      why: 'Relevant add-ons from the same family raise basket value; a £2,800 table under a £189 lamp is noise.',
    },
    {
      area: 'Payment options',
      before: 'Clearpay is only visible as a small logo in the footer payment row.',
      after: 'A “4 interest-free payments with Clearpay” line under the price.',
      why: 'Showing the instalment amount where the price is read lowers the perceived cost of a considered purchase.',
    },
    {
      area: 'Reviews',
      before: '“Customer Reviews: This product hasn’t received any reviews yet” at the bottom of the page.',
      after: 'A reviews section ready for post-delivery review requests, framed around the made-to-order experience.',
      why: 'Even a handful of reviews changes buying behaviour, and made-to-order buyers want reassurance from people who waited too.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
    {
      area: 'Gallery',
      before: '24 images in a slider with large dark arrow buttons over the photo; the order mixes all three finishes without a clear sequence.',
      after: 'Packshot first (eager-loaded), then scale, in use and one lifestyle per finish, closing with two on-brand graphics built from the store’s packshot and spec sheet: a size card (31 cm × Ø 17 cm, dimmer, battery) and a “what you receive” list.',
      why: 'The first image carries the most weight; a deliberate order answers “what, how big, how it looks lit” in three swipes.',
      evidence: 'grip.tools: first image carries the most weight. Baymard: 31% lack an “included accessories” image.',
    },
  ],
};

export default reallyWellMade;

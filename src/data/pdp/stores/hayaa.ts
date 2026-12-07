import type { PdpRevamp } from '../types';

/**
 * HAYAA, Jameela Abaya (black), sizes 8–24. All sizes sold out at capture.
 * Sources: /products/jameela-abaya-plus-sizes(.json) (no description), live PDP text + JSON-LD (OutOfStock per size, AUD),
 * announcement carousel, before-* screenshots, product images. No shipping or refund policy page exists.
 * Captured 7 Dec 2026.
 */
const hayaa: PdpRevamp = {
  store: {
    slug: 'hayaa',
    name: 'HAYAA',
    domain: 'hayaa.com.au',
    pdpUrl: 'https://hayaa.com.au/products/jameela-abaya-plus-sizes',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Modest fashion',
    theme: 'Dawn 13.0.1',
    auditNote: "Masih ada teks default 'Welcome to our store', blok teks hitam polos, featured collection belum termuat.",
  },
  strategy:
    'Give a sold-out bestseller a page that still works: real product copy, a size and length guide from 8 to 24, on-model photos, and a restock alert that captures every visitor.',
  brand: {
    font: 'luxury',
    colors: {
      bg: '#f3eee8',
      surface: '#fbf8f4',
      ink: '#1c1815',
      muted: '#5e544b',
      line: '#e3d9cd',
      accent: '#8c6a2f',
      cta: '#1c1815',
      ctaInk: '#f3eee8',
    },
    radius: 'sharp',
    wordmark: 'HAYAA',
    wordmarkStyle: 'serif',
    art: { direction: 'couture', deep: '#2b2118', deepInk: '#f3eee8', tint: '#ebe2d6' },
    announcement: { text: 'Shipping worldwide · Sizes 8 to 24', verified: true, source: 'Announcement carousel + size selector' },
    nav: ['New arrivals', 'Abaya', 'Formal wear', 'Shawls & caps'],
  },
  product: {
    collection: 'Abayas',
    title: 'Jameela Abaya',
    subtitle: 'Black · Sizes 8–24, including plus sizes',
    vendor: 'HAYAA',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Jameela Abaya in black on a dress form: mandarin collar, front zip with gold pull, lace-trim waist and full A-line skirt', role: 'packshot' },
      { n: 2, alt: 'Close-up of the black lace trim with triangle points around the waist', role: 'detail' },
      { n: 202, alt: 'Graphic: zoomed detail of the mandarin collar and gold diamond zip pull on the front zip', role: 'detail', designed: true },
      { n: 203, alt: 'Graphic: zoomed detail of the full sleeve gathering into a frilled cuff', role: 'detail', designed: true },
      { n: 201, alt: 'Graphic: Jameela Abaya features, mandarin collar with front zip, lace-trim waist, frilled cuffs, sizes 8 to 24', role: 'infographic', designed: true },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: '8' },
          { label: '10' },
          { label: '12' },
          { label: '14' },
          { label: '16' },
          { label: '18' },
          { label: '20' },
          { label: '22' },
          { label: '24' },
        ],
      },
    ],
    variants: [
      { options: ['8'], price: 90, available: false },
      { options: ['10'], price: 90, available: false },
      { options: ['12'], price: 90, available: false },
      { options: ['14'], price: 90, available: false },
      { options: ['16'], price: 90, available: false },
      { options: ['18'], price: 90, available: false },
      { options: ['20'], price: 90, available: false },
      { options: ['22'], price: 90, available: false },
      { options: ['24'], price: 90, available: false },
    ],
    highlights: [
      'Mandarin collar with full-length front zip',
      'Lace-trim waist and gathered, frilled cuffs',
      'Flowing A-line skirt to the ankle',
      'Nine sizes, 8 through 24',
    ],
    summary:
      'A full-length black abaya with quiet detail: a mandarin collar and front zip with a gold diamond pull, a lace-trimmed waist and a skirt that falls in soft, generous folds.',
    badges: ['Plus sizes', 'Modest wear'],
    priceNote: { text: 'Tax included', verified: true, source: 'PDP' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    secondaryCta: {
      label: 'Notify me when my size is back',
      note: 'Every size is sold out right now. Leave your email and size and we’ll message you once, on restock.',
    },
    delivery: { text: 'Dispatched from Australia within 2 business days, with tracked shipping worldwide.', verified: false },
    returns: { text: 'Exchange unworn items with tags attached within 14 days of delivery.', verified: false },
    trust: [
      { icon: 'globe', label: 'Shipping worldwide', verified: true },
      { icon: 'ruler', label: 'Sizes 8 to 24', verified: true },
      { icon: 'heart', label: 'Designed for modest dressing', verified: true },
      { icon: 'lock', label: 'Secure checkout', verified: true },
    ],
    express: { label: 'Shop Pay', verified: false },
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Thoughtful details, full coverage',
      items: [
        { icon: 'sparkle', title: 'Gold diamond zip pull', body: 'A full-length front zip under a neat mandarin collar: easy to put on and take off.' },
        { icon: 'scissors', title: 'Lace-trim waist', body: 'A band of black lace with triangle points defines the waist without a belt.' },
        { icon: 'heart', title: 'Gathered cuffs', body: 'Full sleeves gather into frilled cuffs that stay in place at the wrist.' },
        { icon: 'layers', title: 'Generous A-line skirt', body: 'Falls in soft folds to the ankle for ease of movement and full coverage.' },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'Size and length, 8 to 24',
      unit: 'cm',
      columns: ['AU size', 'Bust', 'Waist', 'Hip', 'Abaya length'],
      rows: [
        ['8', '84', '66', '92', '137'],
        ['10', '88', '70', '96', '138'],
        ['12', '93', '75', '101', '139'],
        ['14', '98', '80', '106', '140'],
        ['16', '103', '85', '111', '141'],
        ['18', '109', '91', '117', '142'],
        ['20', '115', '97', '123', '143'],
        ['22', '121', '103', '129', '144'],
        ['24', '127', '109', '135', '145'],
      ],
      fitNote:
        'Proposed chart on standard AU sizing; HAYAA to confirm garment lengths. Choose by bust: the A-line skirt is roomy through the hip. Length is measured from the shoulder to the hem.',
      modelNote: {
        text: 'Currently photographed on a dress form. On-model photos with height and size worn are recommended.',
        verified: true,
        source: 'Product images',
      },
    },
    {
      kind: 'specs',
      title: 'Fabric & care',
      groups: [
        {
          name: 'Fabric',
          rows: [
            ['Colour', 'Black'],
            ['Fabric', 'To confirm: fibre content (matte, fluid drape in photos)'],
            ['Opacity', 'To confirm: fully opaque, unlined'],
            ['Trims', 'Black lace at the waist; gold-tone zip pull'],
          ],
        },
        {
          name: 'Care (to confirm)',
          rows: [
            ['Wash', 'Cool, gentle cycle, inside out, zip closed'],
            ['Dry', 'Hang to dry in the shade'],
            ['Iron', 'Low heat on the reverse; avoid the lace'],
          ],
        },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Styling',
      title: 'From the masjid to every day',
      body: 'Wear the Jameela on its own with flats for errands and school runs, or add a lace shawl and heels for Eid, weddings and family gatherings.\n\nThe front zip makes it simple to put on over everyday clothes, and the lace waist gives shape without clinging. Every size, from 8 to 24, is cut with the same full, flowing skirt.',
      image: 2,
      imageAlt: 'Lace trim detail at the waist of the Jameela Abaya',
      reverse: true,
    },
    {
      kind: 'crossSell',
      title: 'Complete the Jameela look',
      mode: 'addons',
      note: 'A lace shawl and leggings to wear with it, all in stock. The same Jameela cut is also available in camel.',
      items: [
        { title: 'Lace Modal Shawl (Black/White)', price: 25, detail: 'Black modal, white lace edge', image: 101, url: 'https://hayaa.com.au/products/lace-modal-shawl-black-white-1' },
        { title: 'Lace Modal Shawl (Black)', price: 25, detail: 'Black lace edge, matches the waist trim', image: 102, url: 'https://hayaa.com.au/products/lace-modal-shawl-black' },
        { title: 'HAYAA Leggings', price: 20, detail: 'Black, to layer underneath', image: 103, url: 'https://hayaa.com.au/products/hayaa-leggings' },
        { title: 'Jameela Abaya (Camel)', price: 90, detail: 'Same cut, in stock in camel', image: 104, url: 'https://hayaa.com.au/products/jameela-abaya-camel' },
      ],
    },
    {
      kind: 'reviews',
      title: 'From women who wear it',
      samples: [
        { title: 'Finally fits in a size 22', body: 'Plenty of room through the hips and the length is right for me at 165 cm. The zip makes it so easy.', name: 'Sample reviewer', meta: 'Size 22', rating: 5 },
        { title: 'Simple but special', body: 'The lace at the waist is subtle and the gold pull looks expensive. I wore it to Eid with a shawl.', name: 'Sample reviewer', meta: 'Size 12', rating: 5 },
        { title: 'Lovely drape', body: 'Flows nicely when walking. I’d love a long-sleeve petite length too.', name: 'Sample reviewer', meta: 'Size 10', rating: 4 },
      ],
    },
    {
      kind: 'faq',
      title: 'Questions on the Jameela',
      items: [
        { q: 'Which size should I choose?', a: 'Choose by your bust measurement in the size guide. The skirt is A-line, so there is plenty of room through the hip.' },
        { q: 'How long is the abaya?', a: 'It is designed to fall to the ankle. Exact lengths per size are in the size guide (to be confirmed by HAYAA).' },
        { q: 'When will my size be back?', a: 'Every size is currently sold out. Tap “Notify me” and we’ll email you once, when your size is restocked.' },
        { q: 'Do you ship outside Australia?', a: 'Yes, HAYAA ships worldwide.' },
        { q: 'Can I exchange for another size?', a: 'Proposed policy: exchanges on unworn items with tags within 14 days. HAYAA has no published returns page yet.' },
      ],
    },
    { kind: 'cta', title: 'Be first when the Jameela returns', body: 'Restock alerts go out by size. One email, no spam.', label: 'Notify me' },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'The details',
    title: 'Quiet detail, collar to hem',
    body: 'Four touches that make the Jameela more than a plain black abaya.',
    image: 1,
    spots: [
      { x: 50, y: 13, title: 'Mandarin collar, gold diamond zip pull' },
      { x: 50, y: 31, title: 'Lace-trim waist' },
      { x: 68, y: 51, title: 'Gathered, frilled cuffs' },
      { x: 50, y: 75, title: 'Full A-line skirt to the ankle' },
    ],
  },
  changes: [
    {
      area: 'Sold-out state',
      before: 'All nine sizes are struck through, a “SOLD OUT” badge sits beside the price and the add-to-cart button is greyed out. There is no way to ask for a restock.',
      after: 'A “Notify me when my size is back” secondary CTA and a closing restock block, while the page still sells the product with full details.',
      why: 'A sold-out bestseller still gets search and social traffic. Capturing size-specific demand tells HAYAA what to reorder and turns lost visits into future sales.',
    },
    {
      area: 'Product description',
      before: 'There is no description at all: no fabric, length, fit, care or styling information, just title, price and sizes.',
      after: 'A summary, four highlights from the visible design details, a fabric & care table (flagged for HAYAA to confirm) and styling copy.',
      why: 'Modest-wear shoppers check fabric opacity, length and care before buying. With no copy, the only answer is to leave or message the store.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX.',
    },
    {
      area: 'Title',
      before: '“JAMEELA ABAYA (PLUS SIZES AVAILABLE)” in large serif caps wraps over four lines on desktop and pushes price and sizes below the fold.',
      after: '“Jameela Abaya” as the title, with “Black · Sizes 8–24, including plus sizes” as the subtitle.',
      why: 'Price, size and CTA should be visible without scrolling. The plus-size message still lands, in a line that is easier to read.',
    },
    {
      area: 'Gallery',
      before: 'Two images only, both on a dress form (front and a waist close-up). No on-model, plus-size, back or styled image.',
      after: 'Front first and the lace detail second, then two designed close-ups cropped from the store’s photo (collar and zip pull, frilled cuff) and a features graphic of the visible design details.',
      why: 'Shoppers zoom in to judge finish and detail; the crops and features card answer that from the photos HAYAA already has. Length, drape and fit on a size 20 still can’t be judged from a dress form, so an on-model shoot across sizes is the next step.',
      evidence: 'Baymard: 23% of sites lack on-model images for wearables; Nightjar 2026: typical Shopify store shows 4 photos, Amazon recommends ≥6.',
    },
    {
      area: 'Size guide',
      before: 'Nine size chips (8–24) with no size guide, no measurements and no length information.',
      after: 'A size & length table from 8 to 24 with bust, waist, hip and abaya length, plus choose-by-bust guidance.',
      why: 'With nine sizes and plus-size shoppers, a size guide is the main tool to prevent wrong-size orders and returns.',
    },
    {
      area: 'Announcement bar',
      before: 'The rotating bar opens with the default text “WELCOME TO OUR STORE”; the useful message (“SHIPPING WORLDWIDE”) is on a later slide.',
      after: 'One static line: “Shipping worldwide · Sizes 8 to 24”.',
      why: 'The announcement bar is prime space on every page. Default theme copy signals an unfinished store.',
    },
    {
      area: 'Delivery & returns',
      before: 'No shipping policy and no refund policy page exist; the PDP says nothing about delivery time or returns.',
      after: 'Delivery and exchange lines beside the CTA (proposed, flagged for HAYAA to confirm and publish as policies).',
      why: 'Not knowing whether you can exchange a size is a deal-breaker for clothing, especially across sizes 8–24.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Social proof',
      before: 'No reviews, ratings or customer photos.',
      after: 'A reviews section with size worn on every review.',
      why: 'Reviews that mention size and height are the best substitute for trying on.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
  ],
};

export default hayaa;

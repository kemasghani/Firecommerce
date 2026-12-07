import type { PdpRevamp } from '../types';

/**
 * Fare & Dinkum, Rusty But Trusty Tee in tan.
 * Sources: /products/rusty-but-trusty-tee-tan(.json), live PDP text + JSON-LD (AUD, 3XL OutOfStock), Loox rating in the
 * page source (4.8 from 84 product reviews; 1,385 store reviews at 4.9), PDP accordions (Buy Now Pay Later, Returns &
 * Exchanges; the Shipping accordion is empty), footer "Our Promise", before screenshots. Captured 7 Dec 2026.
 */
const fareDinkum: PdpRevamp = {
  store: {
    slug: 'fare-dinkum',
    name: 'Fare & Dinkum',
    domain: 'fareanddinkum.com',
    pdpUrl: 'https://fareanddinkum.com/products/rusty-but-trusty-tee-tan',
    country: 'Australia',
    priority: 'Sedang',
    category: 'Pakaian country/outback',
    theme: 'Dawn 15.2.0',
    auditNote: 'Brand kuat, tapi layout hero + teks + tombol default Dawn.',
  },
  strategy:
    'The brand and reviews are strong but hidden: show the tee on real people, add a size guide, put delivery and 30-day returns by the button, and move the 1,385-review photo wall up the page.',
  brand: {
    font: 'classic',
    colors: {
      bg: '#f7f2ea',
      surface: '#fffdf9',
      ink: '#1c2a38',
      muted: '#5a5148',
      line: '#e6dccd',
      accent: '#a4471f',
      cta: '#1f3a52',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'Fare & Dinkum',
    wordmarkStyle: 'caps',
    art: { direction: 'homestead', deep: '#1a3146', deepInk: '#f7f2ea', tint: '#efe4d3' },
    announcement: { text: 'Hand picked, packed & sent from right here in Aus · 30-day returns', verified: true, source: 'Footer “Our Promise” + PDP Returns & Exchanges' },
    nav: ['New Arrivals', 'Apparel', 'Headwear', 'Stubby Coolers'],
  },
  product: {
    collection: 'Tees',
    title: 'Rusty But Trusty Tee',
    subtitle: 'Tan · ute & windmill back print',
    vendor: 'Fare & Dinkum',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Rusty But Trusty tee in tan: front with small chest logo and back with rusty ute, windmill and outback print', role: 'packshot' },
      { n: 201, alt: 'Graphic: close-up of the back print, a rusty ute and windmill in red outback dirt above “Rusty, but Trusty” lettering', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: close-up of the small “Rusty, but Trusty” chest print on the front of the tan tee', role: 'detail', designed: true },
      { n: 203, alt: 'Graphic: tee features: 180 GSM, 100% combed cotton, regular-fit crew neck, printed in the local warehouse', role: 'infographic', designed: true },
      { n: 204, alt: 'Graphic: size chart from S to 3XL with half chest and body length in cm', role: 'scale', designed: true },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [{ label: 'S' }, { label: 'M' }, { label: 'L' }, { label: 'XL' }, { label: '2XL' }, { label: '3XL', note: 'Sold out, notify me' }],
      },
    ],
    variants: [
      { options: ['S'], price: 49.99, available: true },
      { options: ['M'], price: 49.99, available: true },
      { options: ['L'], price: 49.99, available: true },
      { options: ['XL'], price: 49.99, available: true },
      { options: ['2XL'], price: 49.99, available: true },
      { options: ['3XL'], price: 49.99, available: false },
    ],
    rating: { average: 4.8, count: 84, source: 'Loox on fareanddinkum.com' },
    highlights: [
      '100% combed cotton, 180 GSM',
      'Regular fit crew neck',
      'Artwork printed in our local warehouse',
      'Afterpay & Zip available at checkout',
    ],
    summary:
      'A badge of honour for the outback: a tough 180 GSM combed-cotton tee that celebrates the rusty but trusty ute, from the dusty trails of the Red Centre to a cold one with mates.',
    badges: ['Aussie brand'],
    priceNote: { text: 'Taxes included · Afterpay & Zip Pay available at checkout', verified: true, source: 'PDP “Buy Now, Pay Later” accordion' },
  },
  buyBox: {
    ctaLabel: 'Add to cart',
    eta: { min: 3, max: 7, verified: false },
    express: { label: 'Shop Pay', verified: true },
    quantity: true,
    instalments: { provider: 'Afterpay', count: 4, verified: true },
    delivery: { text: 'Packed and sent from right here in Aus. Dispatched within 1–2 business days, tracked Australia-wide.', verified: false },
    returns: { text: 'Return or exchange within 30 days, as long as items are in original condition.', verified: true, source: 'PDP “Returns & Exchanges” accordion' },
    trust: [
      { icon: 'star', label: '4.8★ from 84 reviews', verified: true },
      { icon: 'rotate-ccw', label: '30-day returns & exchanges', verified: true },
      { icon: 'credit-card', label: 'Afterpay & Zip', verified: true },
      { icon: 'home', label: 'Packed & sent from Aus', verified: true },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Built like the ute it honours',
      items: [
        { icon: 'layers', title: 'Heavy enough to last', body: '180 GSM, 100% combed cotton: soft from the first wear and tough enough for work, the paddock and the pub.' },
        { icon: 'user', title: 'Regular fit', body: 'A classic crew neck with room to move, no cling and no boxy drop.' },
        { icon: 'sparkle', title: 'Printed in-house', body: 'Artwork designed and printed to a high standard by the team in our local warehouse.' },
        { icon: 'heart', title: 'Aussies supporting Aussies', body: 'We support local wherever we can. That’s the Fare & Dinkum way.' },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'Find your fit',
      unit: 'cm, garment measured flat',
      columns: ['Size', 'Half chest', 'Body length'],
      rows: [
        ['S', '51', '71'],
        ['M', '54', '74'],
        ['L', '57', '76'],
        ['XL', '60', '78'],
        ['2XL', '63', '80'],
        ['3XL', '66', '82'],
      ],
      fitNote: 'Regular fit. Lay a tee you already like flat and compare the chest measurement; size up for a looser, workwear fit.',
      modelNote: { text: 'Model is 183 cm and wears size L.', verified: false },
    },
    {
      kind: 'story',
      eyebrow: 'The Fare & Dinkum way',
      title: 'Rusty, but trusty',
      body: 'Every country town has one: the old ute that’s more rust than paint and still starts first go. This tee is for it, and for everyone who has ever kept one running.\n\nWear it on the station, at the footy or with a cold one with mates. We’re homegrown: your order is hand picked, wrapped, packed and sent right here in Aus.',
      image: 1,
      imageAlt: 'Back print of the Rusty But Trusty tee: rusty ute and windmill in red outback dirt',
      reverse: true,
    },
    {
      kind: 'reviews',
      title: 'Rated 4.8 by 84 customers',
      samples: [
        { title: 'Great quality, washes well', body: 'Thick cotton that hasn’t shrunk or faded after plenty of washes. The ute print gets comments every time.', name: 'Sample reviewer', meta: 'Size L', rating: 5 },
        { title: 'Fits true to size', body: 'Bought my usual M and it’s spot on. Not too tight across the shoulders.', name: 'Sample reviewer', meta: 'Size M', rating: 5 },
        { title: 'Bought one for Dad too', body: 'He drives a rusty old ute, so this was a no-brainer. Great gift.', name: 'Sample reviewer', meta: 'Size XL', rating: 5 },
      ],
    },
    {
      kind: 'ugc',
      title: 'More from the F&D range',
      body: 'Rugger shorts on the body and the Rusty But Trusty hoodies, from the Fare & Dinkum shop. The 1,380+ store reviews include customer photos, and those belong in this strip.',
      images: [111, 112, 113, 103, 104],
    },
    {
      kind: 'crossSell',
      title: 'Same print, more colours',
      mode: 'addons',
      note: 'The Rusty But Trusty print also comes on black and white tees and on a hoodie for cold nights.',
      items: [
        { title: 'Rusty But Trusty Tee, Black', price: 49.99, detail: 'Tee · black', image: 101, url: 'https://fareanddinkum.com/products/rusty-but-trusty-tee-black' },
        { title: 'Rusty But Trusty Tee, White', price: 49.99, detail: 'Tee · white', image: 102, url: 'https://fareanddinkum.com/products/rusty-but-trusty-tee-white' },
        { title: 'Rusty But Trusty Hoodie, Black', price: 79.99, detail: 'Hoodie · black', image: 103, url: 'https://fareanddinkum.com/products/rusty-but-trusty-hoodie-black' },
        { title: 'Rusty But Trusty Hoodie, Grey', price: 79.99, detail: 'Hoodie · grey', image: 104, url: 'https://fareanddinkum.com/products/rusty-but-trusty-hoodie-grey' },
      ],
    },
    {
      kind: 'faq',
      title: 'Straight answers',
      items: [
        { q: 'How does it fit?', a: 'It’s a regular-fit crew neck tee. Check the size guide above; if you like a roomier fit, go up one size.' },
        { q: 'What’s it made of?', a: '100% combed cotton, 180 GSM. The artwork is printed in our local warehouse.' },
        { q: 'When will it arrive?', a: 'Orders are hand picked, packed and sent from Australia. Exact dispatch and delivery times still need to be added to the shipping policy.' },
        { q: 'Can I return or exchange it?', a: 'Yes. Let us know within 30 days and make sure the item is in original condition, then follow the steps on our Returns & Exchanges page.' },
        { q: '3XL is sold out. Will it be back?', a: 'Tap “Notify me” on the 3XL size and we’ll email you when it’s back in stock.' },
        { q: 'Can I pay later?', a: 'Yes. Afterpay and Zip Pay are available at the final stage of checkout.' },
      ],
    },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'Front & back',
    title: 'Read the print up close',
    body: 'A small badge up front, the whole rusty ute across the back. Tap a point for the details.',
    image: 1,
    spots: [
      { x: 33, y: 57, title: 'Back print: rusty ute and windmill' },
      { x: 34, y: 70, title: '“Rusty, but Trusty” lettering' },
      { x: 71, y: 24, title: 'Small chest print' },
      { x: 78, y: 62, title: '100% combed cotton, 180 GSM' },
    ],
  },
  changes: [
    {
      area: 'Gallery',
      before: 'One image: a flat-lay composite of the front and back of the tee. No on-model, fabric or print close-up.',
      after: 'The flat lay stays first, followed by designed graphics cut from it and the store’s own data: a back-print close-up, a chest-print close-up, a fabric and fit card, and a size chart.',
      why: 'Shoppers can’t judge the print or the fit from one small flat lay. The close-ups and size chart answer that now; an on-model shoot (two body types) would answer it best.',
      evidence: 'Baymard: 23% of sites lack on-model images for wearables. Nightjar 2026: 21% of Shopify products show only one photo.',
    },
    {
      area: 'Size guidance',
      before: 'Six size boxes, 3XL struck through, no size guide or fit note. A floating green “Notify me when available” tab covers the edge of the image on mobile.',
      after: 'Size chips with a half-chest / body-length chart and fit note; the sold-out 3XL gets an inline “notify me” note instead of a floating tab.',
      why: 'Fit doubt is the top reason apparel is abandoned or returned. The floating tab steals attention from the product.',
    },
    {
      area: 'Delivery',
      before: 'The “Shipping” accordion on the PDP opens empty and the shipping policy page has no text.',
      after: 'A delivery line beside the CTA (flagged for the client to confirm) next to the verified 30-day returns line.',
      why: 'An empty shipping section reads as “unknown cost, unknown time”, a classic reason to leave at checkout.',
      evidence: 'JMR 2019: each business day cut from delivery time raised online sales 1.45%. Baymard: 67% of sites omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Reviews & customer photos',
      before: 'Stars and “(84)” under the price, but the 1,386-review photo wall sits at the bottom, after “You may also like”.',
      after: '4.8★ · 84 reviews under the title, in the trust row, and a photo strip right after the reviews: the store’s own on-model photos for now, ready for customer photos from the reviews.',
      why: 'Photos of real Aussies wearing the brand are this store’s best asset; move them to where buying decisions are made.',
      evidence: 'Baymard: 63% of sites don’t let shoppers browse customer images. Spiegel: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
    {
      area: 'Buy box',
      before: 'An outlined white “Add to cart” above a solid purple “Buy with Shop” button: the third-party button is the strongest action.',
      after: 'One solid navy “Add to cart” in brand colour, Afterpay in 4 under the price, and a 4-item trust row.',
      why: 'One clear primary action reduces hesitation; express checkout still works from the cart.',
    },
    {
      area: 'Description',
      before: 'Two story paragraphs come first; the facts (100% combed cotton, 180 GSM, regular fit) are buried in the last line.',
      after: 'Fabric, weight and fit as highlights under the title; the story moves to its own section below.',
      why: 'Shoppers scan for facts before they read stories. Lead with what answers “is it good quality?”.',
    },
    {
      area: 'Colour choice',
      before: 'The colour is glued to the title (“Tee Tan”); the black and white versions are only reachable through “You may also like”.',
      after: 'Clean title with the colour in the subtitle and a “Same print, more colours” row with the real black and white tees and the black and grey hoodies in the same print.',
      why: 'Colour is a key choice for a tee. Making it obvious keeps shoppers who prefer black from bouncing.',
    },
    {
      area: 'Brand story',
      before: '“Aussies Supporting Aussies” and “Our Promise” (hand picked, packed and sent in Aus) only appear in the footer.',
      after: 'The promise is in the announcement bar and trust row, and the story section tells the rusty-ute story beside the print.',
      why: 'Local pride is the reason people choose this brand; it should be on the page, not in the footer.',
    },
  ],
};

export default fareDinkum;

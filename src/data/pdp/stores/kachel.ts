import type { PdpRevamp } from '../types';

/**
 * KACHEL, Cecilia Maxi Dress (Cedar Mirage).
 * Sources: /products/womens-ceclia-dress-multicolor-605ka005(.json), live PDP text + JSON-LD (stock per size, AUD),
 * /policies/shipping-policy, /policies/refund-policy, footer "Our Story", before-* screenshots. Captured 7 Dec 2026.
 */
const kachel: PdpRevamp = {
  store: {
    slug: 'kachel',
    name: 'Kachel',
    domain: 'kachel.com.au',
    pdpUrl: 'https://kachel.com.au/products/womens-ceclia-dress-multicolor-605ka005',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Fashion wanita',
    theme: 'Dawn 15.5.0',
    auditNote: 'Layout Dawn default: banner sale, judul koleksi, grid. Tidak ada storytelling brand.',
  },
  strategy:
    'Let the print sell itself: lead with the on-model front, put fit, length and the real sale-return terms beside one bold CTA, and bring the Jana Kachel story out of the footer.',
  brand: {
    font: 'warm',
    colors: {
      bg: '#fbf5f2',
      surface: '#ffffff',
      ink: '#23161b',
      muted: '#6b5a60',
      line: '#f0dcd8',
      accent: '#b8325a',
      cta: '#8f1d42',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'KACHEL',
    wordmarkStyle: 'caps',
    art: { direction: 'editorial', deep: '#5e1029', deepInk: '#fbf5f2', tint: '#f4e4e3' },
    announcement: { text: 'Free delivery for all orders over $300', verified: true, source: 'Announcement bar + /policies/shipping-policy' },
    nav: ['New arrivals', 'Dresses', 'Occasion wear', 'Sale'],
  },
  product: {
    collection: 'Dresses',
    title: 'Cecilia Maxi Dress',
    subtitle: 'Cedar Mirage floral print · Collared, belted maxi',
    vendor: 'KACHEL',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Model in the Cecilia Maxi Dress, front view, full length, pink patchwork floral print with matching belt', role: 'packshot' },
      { n: 7, alt: 'Close-up of the collar, chest pocket flap and covered belt buckle in the Cedar Mirage print', role: 'detail' },
      { n: 5, alt: 'Model with hand on hip showing the collared neckline and belted waist', role: 'detail' },
      { n: 3, alt: 'Side profile of the maxi length on a 180 cm model wearing size 10', role: 'scale' },
      { n: 6, alt: 'Model with hands in the front pockets, belt cinched at the waist', role: 'in-use' },
      { n: 2, alt: 'The Cecilia Maxi Dress worn outdoors on a sunny European piazza', role: 'lifestyle' },
      { n: 4, alt: 'Back view of the Cecilia Maxi Dress showing the full skirt and print', role: 'back' },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: '6' },
          { label: '8' },
          { label: '10', note: 'Model wears' },
          { label: '12' },
          { label: '14' },
          { label: '16' },
        ],
      },
    ],
    variants: [
      { options: ['6'], price: 245.95, compareAt: 379, available: true },
      { options: ['8'], price: 245.95, compareAt: 379, available: true },
      { options: ['10'], price: 245.95, compareAt: 379, available: true },
      { options: ['12'], price: 245.95, compareAt: 379, available: false },
      { options: ['14'], price: 245.95, compareAt: 379, available: true },
      { options: ['16'], price: 245.95, compareAt: 379, available: true },
    ],
    highlights: [
      'Maxi length: 141.5 cm in size 10',
      'Removable, adjustable belt to cinch the waist',
      'Collared neckline with button-down front',
      'Front pockets',
    ],
    summary:
      'Your throw-on-and-go maxi: short sleeves, a classic collar and a button-down front in Kachel’s Cedar Mirage floral, with a belt you can cinch or leave off.',
    badges: ['35% off', 'Wedding guest edit'],
    priceNote: { text: 'Sale price, 35% off the $379 RRP · Style 605KA005', verified: true, source: 'PDP' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    quantity: false,
    instalments: { provider: 'Afterpay', count: 4, verified: true },
    delivery: {
      text: 'Dispatched from Melbourne within 48 hours (order before 12pm Friday); standard delivery 3–7 business days. Free over $300. Australia only.',
      verified: true,
      source: '/policies/shipping-policy',
    },
    returns: {
      text: 'Sale item: exchange or store credit within 14 days, unworn with tags attached. Refunds apply to full-price items and faulty goods.',
      verified: true,
      source: '/policies/refund-policy',
    },
    trust: [
      { icon: 'truck', label: 'Free delivery over $300', verified: true },
      { icon: 'clock', label: 'Dispatched within 48 hours', verified: true },
      { icon: 'credit-card', label: 'Afterpay or Zip at checkout', verified: true },
      { icon: 'sparkle', label: 'Australian label since 2007', verified: true },
    ],
    freeShippingOver: 300,
    eta: { min: 4, max: 9, verified: true },
    express: { label: 'Shop Pay', verified: true },
  },
  modules: [
    {
      kind: 'sizeGuide',
      title: 'Find your Cecilia size',
      unit: 'cm',
      columns: ['AU size', 'Bust', 'Waist', 'Hip'],
      rows: [
        ['6', '80', '62', '88'],
        ['8', '84', '66', '92'],
        ['10', '88', '70', '96'],
        ['12', '93', '75', '101'],
        ['14', '98', '80', '106'],
        ['16', '103', '85', '111'],
      ],
      fitNote:
        'Body measurements follow standard AU sizing; confirm against Kachel’s own size guide. The adjustable belt lets you fine-tune the waist, so choose by bust if you’re between sizes. Size 10 measures 141.5 cm from shoulder to hem.',
      modelNote: {
        text: 'Our model is 180 cm (5′11″) tall with a 91 cm bust, 74 cm waist and 102 cm hips, and wears size 10 AU.',
        verified: true,
        source: 'PDP description',
      },
    },
    {
      kind: 'benefits',
      title: 'Made to be worn, often',
      items: [
        { icon: 'sparkle', title: 'Art-led print', body: 'Cedar Mirage patchworks blooms in pink, plum and marigold, so one piece does the work of an outfit.' },
        { icon: 'ruler', title: 'Belt it or don’t', body: 'The removable, adjustable belt cinches the waist for occasions and comes off for an easy, relaxed shape.' },
        { icon: 'heart', title: 'Everyday details', body: 'Short sleeves, a classic collar, a button-down front and front pockets keep it practical.' },
        { icon: 'calendar', title: 'Weddings to weekends', body: 'Dress it up with heels for a wedding or long lunch, or wear it flat with sandals on holiday.' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Our story',
      title: 'Born of vintage markets, 2007',
      body: 'KACHEL is the creation of Jana Kachel: an Australian brand that fuses art and fashion. Every collection starts with trips to hidden vintage markets and distant corners of the world.\n\nThat’s why you’ll find billowing blouses, swishy skirts and flared dresses doused in paisley motifs, feminine blooms and colour-pop prints, like the Cecilia.',
      image: 2,
      imageAlt: 'The Cecilia Maxi Dress worn outdoors in the sun',
    },
    {
      kind: 'crossSell',
      title: 'Layer it for cooler evenings',
      mode: 'addons',
      note: 'Knits and outerwear from the same occasion-wear range, picked to sit over a short-sleeve maxi. Adding one takes the order past the $300 free-delivery threshold.',
      items: [
        { title: 'Audrey Knitted Cardigan', price: 161.95, detail: 'Pink crochet-flower knit · was $249', image: 101, url: 'https://kachel.com.au/products/womens-audrey-knitted-cardigan-pink-605ka003' },
        { title: 'Audrey Knitted Cardigan', price: 161.95, detail: 'Black crochet-flower knit · was $249', image: 102, url: 'https://kachel.com.au/products/womens-audrey-knitted-cardigan-black-605ka003' },
        { title: 'Dee Coat', price: 278.95, detail: 'Animal-print faux fur · was $429', image: 103, url: 'https://kachel.com.au/products/womens-dee-coat-black-605ka001' },
        { title: 'Marilyn Jacket', price: 329, detail: 'Pink teddy jacket · new season', image: 104, url: 'https://kachel.com.au/products/womens-marilyn-jacket-pink-625ka103' },
      ],
    },
    {
      kind: 'reviews',
      title: 'How the Cecilia fits',
      samples: [
        { title: 'The belt makes it', body: 'I wore it belted to a garden wedding and without the belt on holiday. The print gets compliments every time.', name: 'Sample reviewer', meta: 'Size 10', rating: 5 },
        { title: 'Long enough for a tall frame', body: 'I’m 176 cm and it still hits at the ankle. Pockets deep enough for a phone.', name: 'Sample reviewer', meta: 'Size 12', rating: 5 },
        { title: 'True to size', body: 'Went with my usual size. The collar sits nicely and the buttons don’t gape.', name: 'Sample reviewer', meta: 'Size 8', rating: 4 },
      ],
    },
    {
      kind: 'ugc',
      title: 'Styled by Kachel',
      body: 'The Cecilia and its sister maxis, shot on location in Europe. Tag @kachelclothing so we can add how you wear yours.',
      images: [2, 105, 106, 107, 5],
    },
    {
      kind: 'faq',
      title: 'Before you order the Cecilia',
      items: [
        { q: 'How long is the dress?', a: 'Size 10 measures 141.5 cm. Our model is 180 cm tall and wears size 10, so it falls to the ankle on her.' },
        { q: 'When will my order arrive?', a: 'Orders placed Monday to Thursday, or before 12pm Friday, are dispatched from Melbourne within 48 hours. Standard shipping takes 3–7 business days and is free over $300. We don’t ship internationally yet.' },
        { q: 'Can I return a sale item?', a: 'Sale items can be exchanged or returned for online store credit within 14 days, unworn with all tags attached. Refunds apply to full-priced items, or to sale items deemed faulty.' },
        { q: 'Can I pay in instalments?', a: 'Yes. Choose Afterpay or Zip at checkout.' },
        { q: 'Size 12 is sold out. What should I do?', a: 'The adjustable belt gives you room to play with the waist, so check the size guide for size 10 or 14, or contact info@kachel.com.au about restocks.' },
      ],
    },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'The Cecilia, styled',
    title: 'One print does the whole outfit',
    body: 'Collar, belt and Cedar Mirage print: the three details that take it from a garden wedding to a long lunch.',
    image: 2,
    spots: [
      { x: 50, y: 34, title: 'Classic collar, button-down front' },
      { x: 50, y: 45, title: 'Removable, adjustable belt' },
      { x: 56, y: 63, title: 'Cecilia Maxi Dress, Cedar Mirage', price: 245.95, url: 'https://kachel.com.au/products/womens-ceclia-dress-multicolor-605ka005' },
    ],
  },
  changes: [
    {
      area: 'Product information',
      before: 'The buy box holds only title, price, style code, swatch, sizes and two collapsed tabs (Materials, Care). The description, model measurements and dress length sit below the 7-image gallery, roughly 2,800 px down on desktop.',
      after: 'Summary and four highlights (length, belt, collar, pockets) inside the buy box, the model note beside the size picker, and a full size guide straight after.',
      why: 'Shoppers decide on fit and length before they add to bag. Information they have to scroll past the gallery to find often goes unread.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX, and mobile is worse (62% vs 52%).',
    },
    {
      area: 'Returns (sale item)',
      before: 'Returns are a small text link under the buy box. The policy says sale items get credit or exchange only, within 14 days, sender pays postage, but the page’s structured data advertises free 30-day returns.',
      after: 'The real sale-item terms sit beside the CTA, and the structured-data return policy is flagged to be corrected to match.',
      why: 'Sale shoppers need to know they can exchange before they commit. A mismatch between Google-facing data and policy also risks disputes and Merchant Center warnings.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page (via grip.tools).',
    },
    {
      area: 'Primary CTA',
      before: 'An outlined “Add to cart” button competes with a solid purple “Buy with Shop” button that is visually louder; a quantity stepper sits above both.',
      after: 'One solid, brand-coloured “Add to bag” with the live price; express checkout stays in the cart. Quantity removed (one dress per size).',
      why: 'The primary action should be the most prominent element. A louder third-party button pulls attention away and skips the bag, where cross-sells happen.',
    },
    {
      area: 'Delivery promise',
      before: 'Free delivery over $300 appears only in the announcement bar. The 48-hour dispatch from Melbourne and the 3–7 day delivery window live on the policy page.',
      after: 'Dispatch and delivery window beside the CTA, plus a progress bar showing $54.05 to free delivery, nudging a second piece.',
      why: 'A concrete arrival window reduces uncertainty; the threshold bar raises order value with a clear goal.',
      evidence: '2019 JMR study: each business day cut from delivery time raised online sales 1.45%.',
    },
    {
      area: 'Pay later',
      before: '“You can buy now and pay later with Afterpay or Zip at the checkout” as a plain sentence below the buttons.',
      after: '“Or 4 interest-free payments of $61.49 with Afterpay” directly under the price.',
      why: 'Showing the per-instalment amount reframes a $245.95 dress as an affordable weekly cost at the moment of price evaluation.',
    },
    {
      area: 'Gallery',
      before: 'Seven strong on-model photos in a 2-up grid; a broken image (only its alt text “Cecilia Maxi Dress” shows) sits in the middle of the description area.',
      after: 'Front on-model first, then print detail, side profile for length, pockets in use, lifestyle and back view, in a thumbnail rail. Broken image removed.',
      why: 'The first image must answer “what is it” at thumbnail size; a broken image signals neglect at the moment of trust.',
      evidence: 'grip.tools: the first image carries the most weight; Baymard: 23% of sites lack on-model images for wearables.',
    },
    {
      area: 'Brand story',
      before: 'The founder story (Jana Kachel, 2007, vintage markets and travel) appears only in small footer text. The page is the default Dawn layout: banner, collection title, grid.',
      after: 'A story module with the brand origin, placed after the product benefits.',
      why: 'A $379 RRP dress needs a reason to choose Kachel over fast fashion. Provenance and design story justify the price.',
    },
    {
      area: 'Social proof',
      before: 'No reviews, ratings or customer photos anywhere on the page.',
      after: 'A reviews section focused on fit and length, plus a photo wall of Kachel’s own on-location shots (Cecilia and sister maxis), built to swap in tagged customer photos.',
      why: 'Fit is the main hesitation for dresses bought online; reviews by size answer it.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
  ],
};

export default kachel;

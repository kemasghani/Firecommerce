import type { PdpRevamp } from '../types';

/**
 * Hella Heels AU, Black Beatle Over Knee Boot, 8 inch (Blaq).
 * Sources: /products/black-beatle-over-knee-boot-8-inch(.json) (AUD 310.50, was 345.00), live PDP text + JSON-LD
 * (per-size stock: UK2, UK8, UK10, UK11 out of stock in AU), PDP trust icons, announcement bars,
 * /policies/refund-policy (shipping policy page has no text), before screenshots. Captured 7 Dec 2026.
 * Note: the capture rendered prices in IDR via geolocation; AUD prices come from the product JSON.
 */
const hellaHeels: PdpRevamp = {
  store: {
    slug: 'hella-heels',
    name: 'Hella Heels AU',
    domain: 'au.hellaheels.com',
    pdpUrl: 'https://au.hellaheels.com/products/black-beatle-over-knee-boot-8-inch',
    country: 'Australia',
    priority: 'Sedang',
    category: 'Sepatu pole dance',
    theme: 'Dawn 10.0.0',
    auditNote: 'Sudah ada branding; peluang lebih ke CRO/collection page daripada full redesign.',
  },
  strategy:
    'Keep the bold brand, cut the noise: one promo message, every size visible with its stock status, heel and fit facts up front, and an honest returns line for sale pairs.',
  brand: {
    font: 'athletic',
    colors: {
      bg: '#fafaf7',
      surface: '#ffffff',
      ink: '#0d0d0d',
      muted: '#545450',
      line: '#e4e4dc',
      accent: '#5b7a00',
      cta: '#0d0d0d',
      ctaInk: '#d1f752',
    },
    radius: 'sharp',
    wordmark: 'Hella Heels',
    wordmarkStyle: 'condensed',
    announcement: { text: 'Black Week: 10% off new drops · Afterpay available', verified: true, source: 'Announcement bar + PDP' },
    nav: ['New arrivals', 'Over-knee boots', 'Wide fit', 'Grips & accessories'],
  },
  product: {
    collection: 'Pole boots',
    title: 'Black Beatle Over-Knee Boot',
    subtitle: '8-inch pole heel · glossy black patent · built-in knee protection',
    vendor: 'Blaq by Hella Heels',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Dancer wearing the Black Beatle over-knee lace-up boots with 8-inch heels and black platforms, reflected in a mirror', role: 'lifestyle' },
      { n: 4, alt: 'Pair of glossy black patent over-knee boots crossed on white marble, full length from platform to top', role: 'packshot' },
      { n: 2, alt: 'Black Beatle boots crossed diagonally, showing the front lacing, 8-inch stiletto and platform', role: 'detail' },
      { n: 5, alt: 'Back of the boots on a dancer: low-cut back for leg grip and black-through platforms', role: 'back' },
      { n: 3, alt: 'Close view of the patent upper, silver hardware and black laces on marble', role: 'detail' },
      { recommend: 'Side profile against a ruler: 8-inch heel and platform height marked', role: 'scale' },
      { recommend: 'Detail: the built-in knee pad and inner zip, boot opened flat', role: 'detail' },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: 'UK2 / EU35 / US4 / AU4', note: 'Only in the UK/US store' },
          { label: 'UK3 / EU36 / US5 / AU5' },
          { label: 'UK4 / EU37 / US6 / AU6' },
          { label: 'UK5 / EU38 / US7 / AU7' },
          { label: 'UK6 / EU39 / US8 / AU8' },
          { label: 'UK7 / EU40 / US9 / AU9' },
          { label: 'UK8 / EU41 / US10 / AU10', note: 'Sold out, notify me' },
          { label: 'UK9 / EU42 / US11 / AU11' },
          { label: 'UK10 / EU43 / US12 / AU12', note: 'Only in the UK/US store' },
          { label: 'UK11 / EU44 / US13 / AU13', note: 'Only in the UK/US store' },
        ],
      },
    ],
    variants: [
      { options: ['UK2 / EU35 / US4 / AU4'], price: 310.5, compareAt: 345, available: false },
      { options: ['UK3 / EU36 / US5 / AU5'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK4 / EU37 / US6 / AU6'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK5 / EU38 / US7 / AU7'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK6 / EU39 / US8 / AU8'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK7 / EU40 / US9 / AU9'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK8 / EU41 / US10 / AU10'], price: 310.5, compareAt: 345, available: false },
      { options: ['UK9 / EU42 / US11 / AU11'], price: 310.5, compareAt: 345, available: true },
      { options: ['UK10 / EU43 / US12 / AU12'], price: 310.5, compareAt: 345, available: false },
      { options: ['UK11 / EU44 / US13 / AU13'], price: 310.5, compareAt: 345, available: false },
    ],
    highlights: [
      'Built-in knee protection and a low-cut back for leg grip',
      'Platforms black all the way through: no white scuff marks',
      'Pointe-friendly platforms and reinforced toe boxes',
      'Vegan materials, designed by dancers',
    ],
    summary:
      'Every dancer needs their LBB (little black boots). Glossy black patent over-knee boots on an 8-inch heel, now with built-in knee protection and a low-cut back for easy leg grip.',
    badges: ['10% off', 'Vegan'],
    priceNote: { text: 'Black Week price: save $34.50 (10% off)', verified: true, source: 'Product JSON compare-at + PDP “10%OFF” badge' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    quantity: false,
    instalments: { provider: 'Afterpay', count: 4, verified: true },
    delivery: { text: 'Ships tracked from the Hella Heels AU store; most orders arrive in 2–6 business days.', verified: false },
    returns: {
      text: '45-day returns on unworn pairs in the original packaging. Heads up: the current refund policy says sale items can’t be refunded.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: { text: '3-month outsole guarantee.', verified: true, source: 'PDP trust icons' },
    trust: [
      { icon: 'rotate-ccw', label: '45-day returns', verified: true },
      { icon: 'shield', label: '3-month outsole guarantee', verified: true },
      { icon: 'leaf', label: 'Vegan materials', verified: true },
      { icon: 'credit-card', label: 'Afterpay · Shop Pay · YouPay', verified: true },
    ],
    urgency: { text: 'Low stock in UK3 / AU5', verified: true, source: 'PDP stock indicator' },
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Made for the pole, not just the photo',
      items: [
        { icon: 'shield', title: 'Built-in knee protection', body: 'Protection is built into the boot itself, for floorwork without bulky add-on pads.' },
        { icon: 'zap', title: 'Grip where you need it', body: 'Glossy patent is great for pole grip, and the low-cut back frees your leg for holds.' },
        { icon: 'layers', title: 'Platforms that stay clean', body: 'Black all the way through, so scuffs don’t show white. Pointe-friendly, with reinforced toe boxes.' },
        { icon: 'leaf', title: 'Vegan, designed by dancers', body: 'Vegan materials, always. Silver hardware, black laces and loops that keep the tongue in place.' },
      ],
    },
    {
      kind: 'specs',
      title: 'Heel, platform & build',
      groups: [
        {
          name: 'Heel & platform',
          rows: [
            ['Heel height', '8 inch (approx. 20 cm)'],
            ['Platform', 'Black all the way through, pointe-friendly'],
            ['Platform height', 'Not listed on the live PDP: add it here'],
            ['Toe box', 'Reinforced'],
          ],
        },
        {
          name: 'Boot',
          rows: [
            ['Style', 'Over-knee, front lace-up'],
            ['Upper', 'Glossy black patent, vegan'],
            ['Knee', 'Built-in knee protection'],
            ['Back', 'Low cut for easy leg grip'],
            ['Hardware', 'Silver hardware, black laces, tongue loops'],
          ],
        },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'Size guide',
      unit: 'Women’s sizes · foot length in cm',
      columns: ['UK', 'EU', 'US', 'AU', 'Foot length'],
      rows: [
        ['2', '35', '4', '4', '22.0 cm'],
        ['3', '36', '5', '5', '22.8 cm'],
        ['4', '37', '6', '6', '23.5 cm'],
        ['5', '38', '7', '7', '24.3 cm'],
        ['6', '39', '8', '8', '25.0 cm'],
        ['7', '40', '9', '9', '25.8 cm'],
        ['8', '41', '10', '10', '26.5 cm'],
        ['9', '42', '11', '11', '27.3 cm'],
        ['10', '43', '12', '12', '28.0 cm'],
        ['11', '44', '13', '13', '28.8 cm'],
      ],
      fitNote: 'Standard women’s conversion. Pole heels are worn snug for control; if you’re between sizes or have wide feet, check the Wide Fit range or ask the team before ordering.',
      modelNote: { text: 'Fits true to size; wide feet should size up or choose Wide Fit.', verified: false },
    },
    {
      kind: 'story',
      eyebrow: 'Designed by dancers, for dancers',
      title: 'Every dancer needs their LBB',
      body: 'The Black Beatle is the little black boot of the pole world: high-shine patent, front lacing and an 8-inch heel that lengthens every line.\n\nThis version adds built-in knee protection and a low-cut back, so it works as hard in floorwork and climbs as it does in photos.',
      image: 5,
      imageAlt: 'Back view of the Black Beatle boots worn by a dancer',
    },
    {
      kind: 'crossSell',
      title: 'Complete your kit',
      mode: 'addons',
      note: 'Replaces the current swimwear “Complete the look” row with add-ons that protect and grip.',
      items: [
        { title: 'Shoe protectors', detail: 'Keep the patent and platforms scuff-free' },
        { title: 'Grip aid', detail: 'From Grips & Accessories' },
        { title: 'BLACK BEATLE Ankle Boot, 8 inch, Wide Fit', detail: 'Same finish, ankle height' },
        { title: 'Thigh High Front Lace, Black Beatle, 8 inch', detail: 'Same finish, thigh height' },
      ],
    },
    {
      kind: 'reviews',
      title: 'Be the first to review the Black Beatle',
      samples: [
        { title: 'The knee padding is a game changer', body: 'No more bruised knees in floorwork, and the low back really helps with leg hangs.', name: 'Sample reviewer', meta: 'UK5 / AU7', rating: 5 },
        { title: 'No white scuffs', body: 'The black platforms still look clean after a month of classes. Lacing stays put.', name: 'Sample reviewer', meta: 'UK4 / AU6', rating: 5 },
        { title: 'Stable for an 8 inch', body: 'Felt secure walking and spinning. Took a couple of classes to break in.', name: 'Sample reviewer', meta: 'UK6 / AU8', rating: 4 },
      ],
    },
    {
      kind: 'faq',
      title: 'Questions dancers ask',
      items: [
        { q: 'Why can’t I pick UK2, UK10 or UK11?', a: 'Those sizes are only stocked in our UK and US stores. UK8 is sold out in Australia; tap “notify me” to hear when it’s back.' },
        { q: 'How should they fit?', a: 'Use the size guide above. Pole heels are worn snug for control. If you have wide feet, look at our Wide Fit range.' },
        { q: 'Do I still need knee pads?', a: 'Knee protection is built into these boots. If you usually wear extra pads, try the boots on at home first to see what you prefer.' },
        { q: 'Can I return them?', a: 'Unworn pairs in original packaging can be returned within 45 days. The current policy says sale items can’t be refunded, so check before buying on sale.' },
        { q: 'Can I pay later?', a: 'Yes, with Afterpay, Shop Pay or YouPay at checkout.' },
      ],
    },
  ],
  changes: [
    {
      area: 'Promotions',
      before: 'Three announcement bars compete: “10% OFF ON BLACK WEEK DROPS”, “30% OFF SITEWIDE” and “BUY ONE GET ONE FREE”, while this boot shows only 10% off.',
      after: 'One promo message that matches the boot (10% off Black Week), and the saving written as dollars under the price.',
      why: 'When three offers disagree, shoppers wonder whether they’re getting the right deal and leave to check.',
    },
    {
      area: 'Size picker',
      before: 'Sizes hide in a lime dropdown; only after opening it do shoppers learn UK8 is sold out and UK2, UK10 and UK11 are “Available only in UK/US store”.',
      after: 'All ten sizes as chips with stock state and a short note on unavailable sizes, plus the low-stock signal for the selected size.',
      why: 'Visible availability saves a click per size and avoids the “my size isn’t here” surprise late in the flow.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX, and mobile is worse (62% vs 52%).',
    },
    {
      area: 'Returns honesty',
      before: 'The trust icons say “Easy 45 Day Returns” on a sale item, but the refund policy says sale items can’t be refunded.',
      after: 'The returns line states 45 days for unworn pairs and flags the sale-item rule (for the client to resolve).',
      why: 'A returns promise that fails after purchase costs reviews and repeat customers. Clarity next to the CTA builds trust.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the PDP.',
    },
    {
      area: 'Layout',
      before: 'Product details sit in a left-column tab set (Details / Grip / Sizing / Shipping / Returns / FAQ) on the opposite side of the gallery from the buy box.',
      after: 'Highlights under the title, then a classic two-column gallery + buy box, with specs, size guide and FAQ as sections below.',
      why: 'Shoppers read the buy box first; key facts beside the price get read, facts in a side tab get missed.',
    },
    {
      area: 'Heel & fit facts',
      before: 'No measurements beyond “8 INCH” in the title; no platform height, and the size guide is a link.',
      after: 'A specs table (heel, platform, knee protection, back cut) and an on-page size chart, with a shot-list slot for a ruler side profile.',
      why: 'Heel and platform height decide whether a dancer can perform in a shoe; this answers it before checkout.',
      evidence: 'Baymard: 37% of sites lack in-scale images.',
    },
    {
      area: 'Reviews',
      before: 'The review block shows “Reviews (0) · Be the first to write a review”.',
      after: 'A review prompt with sample layout, and a recommendation to send a post-purchase review request with photo upload.',
      why: 'A $310 boot with zero reviews is a risky buy. The first handful of reviews makes the biggest difference.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
    {
      area: 'Cross-sell',
      before: '“Complete the look” beside the description shows swimwear at 30% off, unrelated to fit or performance.',
      after: 'Add-ons that make sense with this boot: shoe protectors, grip aid and the same finish in other heights.',
      why: 'Relevant add-ons raise order value; unrelated ones distract right where the shopper is deciding.',
    },
    {
      area: 'Currency',
      before: 'Our capture showed prices in IDR (“Rp 3.764.425,50”) via geolocation next to a “You’re in our AU store” bar.',
      after: 'The AU page shows AUD; other countries are pointed to the US/UK stores instead of a converted AU price.',
      why: 'A foreign-currency price on a regional store confuses shoppers about duties and delivery.',
    },
  ],
};

export default hellaHeels;

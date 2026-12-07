import type { PdpRevamp } from '../types';

/**
 * Alabama Appliance, NIB JennAir RISE™ JJW2430LL 30" Single Wall Oven.
 * Sources: /products/nib-jennair-rise™-jjw2430ll-30-stainless-steel-single-wall-oven-1(.json), live PDP text, JSON-LD
 * and screenshots (desktop + mobile), footer (showroom address, hours). No /policies/shipping-policy or
 * /policies/refund-policy page was found. Captured 7 Dec 2026.
 * Same group as ALSurplus (same Dawn 1.0.0 build, font, cookie banner): one proposal can cover both stores.
 */
const alabamaAppliance: PdpRevamp = {
  store: {
    slug: 'alabama-appliance',
    name: 'Alabama Appliance',
    domain: 'alabamaappliancesd.com',
    pdpUrl: 'https://alabamaappliancesd.com/products/nib-jennair-rise%E2%84%A2-jjw2430ll-30-stainless-steel-single-wall-oven-1',
    country: 'US (Birmingham)',
    priority: 'Tinggi',
    category: 'Peralatan rumah tangga',
    theme: 'Dawn 1.0.0',
    revenue: '$8M',
    auditNote: 'Theme, font dan cookie banner identik dengan ALSurplus, kemungkinan satu grup: 1 proposal bisa untuk 2 toko.',
  },
  strategy:
    'Sell a $2,099 new-in-box JennAir oven like a showroom would: a fit check with cut-out sizes, freight cost and warranty beside the button, and a link that never 404s.',
  brand: {
    font: 'modern',
    colors: {
      bg: '#f4f7fa',
      surface: '#ffffff',
      ink: '#0f1c2a',
      muted: '#4a5a6a',
      line: '#dce4ec',
      accent: '#5f9e1f',
      cta: '#155e96',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'ALABAMA APPLIANCE',
    wordmarkStyle: 'caps',
    announcement: { text: 'Scratch & dent and out-of-the-box display models · Showroom in Irondale, AL', verified: true, source: 'Header banner + footer address' },
    nav: ['Washers & Dryers', 'Refrigerators', 'Cooking', 'Packages'],
    art: { direction: 'blueprint', deep: '#0d3a5e', deepInk: '#f4f7fa', tint: '#e6eef6' },
  },
  product: {
    collection: 'Wall ovens',
    title: 'JennAir RISE™ 30" Single Wall Oven',
    subtitle: 'Model JJW2430LL · Stainless steel · 5 cu. ft. · New in box',
    vendor: 'JennAir',
    currency: 'USD',
    images: [
      { n: 1, alt: 'JennAir RISE JJW2430LL 30 inch single wall oven, front view: stainless steel, knurled handle, black glass door and LCD panel', role: 'packshot' },
      { n: 201, alt: 'Graphic: close-up of the knurled RISE handle and the black glass control panel with the 4.3 inch colour LCD', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: oven dimensions, 30 inches wide, 29 7/8 inches high, 23 1/4 inches deep, needing a 28 1/2 x 29 7/16 x 24 inch cut-out', role: 'scale', designed: true },
      { n: 203, alt: 'Graphic: fit-check table comparing the cut-out (28 1/2 x 29 7/16 x 24 inches) with the oven (30 x 29 7/8 x 23 1/4 inches)', role: 'infographic', designed: true },
      { n: 204, alt: 'Graphic: cooking features: MultiMode convection with a 3,200 W element, temperature probe, 4,000 W closed-door broil, proofing and Sabbath modes', role: 'infographic', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 2099, compareAt: 5499, available: true }],
    highlights: [
      'New in box, full manufacturer’s warranty',
      'True European MultiMode convection, 5 cu. ft.',
      'Temperature probe, proofing and Sabbath modes',
      'Fits a 28 1/2" × 29 7/16" × 24" cut-out',
    ],
    summary:
      'JennAir’s RISE single wall oven with true European convection, a full-colour 4.3-inch LCD, halogen “cinematic” lighting and closed-door broiling. A glide rack and soft-close door finish the details.',
    badges: ['New in box', 'Clearance'],
    priceNote: { text: 'Ships freight · $89 lift-gate fee applies', verified: true, source: 'PDP description' },
  },
  buyBox: {
    ctaLabel: 'Add to cart',
    express: { label: 'Shop Pay', verified: true },
    secondaryCta: { label: 'Call the showroom: 205-777-5154', note: '7956 Crestwood Blvd, Irondale AL · Mon–Sat 9 am–6 pm' },
    quantity: true,
    instalments: { provider: 'Shop Pay', count: 4, verified: true },
    delivery: {
      text: 'Freight delivery by lift-gate truck ($89 lift gate). Free shipping except NJ, NY, WA, ID, CO, UT, DC, OR, MT, NV, AZ, WY & CA (call 205-407-6621 for a quote).',
      verified: true,
      source: 'PDP description',
    },
    returns: { text: 'Unopened units can be returned within 14 days; call the showroom to arrange.', verified: false },
    guarantee: { text: 'Comes with the full JennAir manufacturer’s warranty.', verified: true, source: 'PDP description' },
    trust: [
      { icon: 'badge-check', label: 'New in box', verified: true },
      { icon: 'shield', label: 'Full manufacturer warranty', verified: true },
      { icon: 'home', label: 'Showroom in Irondale, AL', verified: true },
      { icon: 'gift', label: 'Rewards program', verified: true },
    ],
  },
  modules: [
    {
      kind: 'condition',
      title: 'Condition: new in box',
      grade: 'New in box',
      gradeScale: ['New in box', 'Out-of-box display', 'Scratch & dent'],
      items: [
        { label: 'Packaging', value: 'Factory carton, brand new unit' },
        { label: 'Warranty', value: 'Full JennAir manufacturer’s warranty' },
        { label: 'Finish', value: 'Stainless steel, metal & glass door' },
        { label: 'Accessibility', value: 'ADA compliant' },
      ],
      note: { text: 'Alabama Appliance also sells scratch & dent and display models; this listing is the new-in-box grade.', verified: true, source: 'PDP description + header banner' },
    },
    {
      kind: 'stats',
      items: [
        { value: '5 cu. ft.', label: 'oven capacity', verified: true },
        { value: '4.3"', label: 'full-colour LCD touchscreen', verified: true },
        { value: '3,200 W', label: 'convection element', verified: true },
        { value: '4,000 W', label: '8-pass broil element', verified: true },
      ],
    },
    {
      kind: 'benefits',
      title: 'Cook with the door closed',
      items: [
        { icon: 'flame', title: 'MultiMode convection', body: 'True European convection with auto and manual modes; it converts any recipe’s time and temperature for you.' },
        { icon: 'clock', title: 'Done without peeking', body: 'The temperature probe shows the internal reading on the LCD, so the door stays shut.' },
        { icon: 'zap', title: 'Closed-door broiling', body: 'High, even heat with good ventilation: sear with the door closed. Rapid Preheat gets you started sooner.' },
        { icon: 'sparkle', title: 'Quiet details', body: 'Glide rack slides smoothly when loaded, the soft-close door pulls itself shut, and halogen lighting shows off the food.' },
      ],
    },
    {
      kind: 'specs',
      title: 'Cut-out, oven and power specs',
      groups: [
        {
          name: 'Cut-out & dimensions (inches)',
          rows: [
            ['Cut-out width', '28 1/2'],
            ['Cut-out height', '29 7/16'],
            ['Cut-out depth', '24'],
            ['Overall (W × H × D)', '30 × 29 7/8 × 23 1/4'],
            ['Installs under a cooktop / undercounter', 'Yes'],
            ['Flush installation approved', 'Yes'],
          ],
        },
        {
          name: 'Oven',
          rows: [
            ['Type', 'Single, electric, convection'],
            ['Capacity', '5 cu. ft.'],
            ['Convection', 'True European: bake, broil, roast'],
            ['Elements', '3,200 W convection · 2,800 W hidden bake · 4,000 W broil'],
            ['Modes', 'Proofing · Sabbath · Keep Warm · Self Clean · Delay Clean'],
            ['Interior', 'Black porcelain, halogen lighting'],
          ],
        },
        {
          name: 'Electrical',
          rows: [
            ['Voltage', '240/208 V'],
            ['Amperage', '20 A'],
            ['Wattage', '4,100 W'],
            ['Power cord', 'Not included'],
          ],
        },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'Measure, order, cook',
      items: [
        { title: 'Check your cut-out', body: 'Measure the opening: 28 1/2" wide, 29 7/16" high and 24" deep. Not sure? Call the showroom with your measurements.' },
        { title: 'Order online or in the showroom', body: 'Check out here, or visit 7956 Crestwood Blvd in Irondale (Mon–Sat, 9 am–6 pm).' },
        { title: 'Freight delivery', body: 'The oven ships freight with a lift-gate truck. Inspect the carton before you sign.' },
        { title: 'Install', body: 'Hard-wire to a 240/208 V, 20 A circuit (no cord included). Use a licensed installer.' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Compare other 30" wall ovens',
      mode: 'addons',
      note: 'Other 30" single wall ovens available on alabamaappliancesd.com.',
      items: [
        { title: 'JennAir NOIR JJW2430LM 30" single wall oven', price: 1799, detail: 'New in box · MultiMode convection', image: 101, url: 'https://alabamaappliancesd.com/products/nib-jennair-noir-30-multimode-convection-system-single-wall-oven-jjw2430lm' },
        { title: 'JennAir NOIR JJW3430LM 30" smart single wall oven', price: 1999, detail: 'New in box · Convection, smart', image: 102, url: 'https://alabamaappliancesd.com/products/nib-jennair-noir%E2%84%A2-jjw3430lm-30-single-convection-smart-electric-wall-oven' },
        { title: 'Bosch 500 Series HBL5455LUC 30" single wall oven', price: 2299, detail: 'Convection · left hinge', image: 103, url: 'https://alabamaappliancesd.com/products/bosch-500-series-hbl5455luc-30-single-convection-left-hinge-electric-wall-oven' },
        { title: 'Bosch 500 Series HBL5455LEU 30" single wall oven', price: 2399, detail: 'Stainless steel', image: 104, url: 'https://alabamaappliancesd.com/products/bosch-500-series-hbl5455leu-30-single-electric-wall-oven-stainless-steel-pics-1' },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you order this oven',
      items: [
        { q: 'Is it really new?', a: 'Yes. This unit is brand new in the box and comes with the full JennAir manufacturer’s warranty. Scratch & dent and display models are listed separately.' },
        { q: 'Will it replace my current 30" oven?', a: 'If your opening is at least 28 1/2" wide, 29 7/16" high and 24" deep, yes. It is also approved for flush and undercounter installation.' },
        { q: 'What does delivery cost?', a: 'Shipping is free to most states. The oven ships freight and needs a lift gate ($89). NJ, NY, WA, ID, CO, UT, DC, OR, MT, NV, AZ, WY and CA: call 205-407-6621 for a quote.' },
        { q: 'Why is it so far below the compare-at price?', a: 'It is part of our oven clearance: the unit itself is still new in the box and carries the full manufacturer’s warranty.' },
        { q: 'Can I see it first?', a: 'Visit the showroom at 7956 Crestwood Blvd, Irondale, AL, Monday to Saturday, 9 am–6 pm.' },
      ],
    },
    { kind: 'cta', title: 'A sealed RISE oven, $2,099', body: 'New in box, full warranty, delivered by freight to your door.', label: 'Add to cart' },
  ],
  signature: {
    kind: 'fitCheck',
    eyebrow: 'Fit check',
    title: 'Will it fit your opening?',
    body: 'Measure the wall or cabinet opening, not your old oven. If each number is at least the cut-out size, the RISE slides in.',
    unit: 'in',
    dims: [
      { label: 'Cut-out width', min: 28.5, hint: '28 1/2"' },
      { label: 'Cut-out height', min: 29.4375, hint: '29 7/16"' },
      { label: 'Cut-out depth', min: 24, hint: '24"' },
    ],
    source: { text: 'Cut-out 28 1/2" W × 29 7/16" H × 24" D from the PDP Quick Specs.', verified: true, source: 'PDP description' },
    image: 202,
  },
  changes: [
    {
      area: 'Broken product link',
      before: 'The handle contains “™” (nib-jennair-rise™-jjw2430ll…). The URL in the prospect list, without “™”, returns 404, so any ad, email or share that strips the symbol lands on an error page.',
      after: 'ASCII-only handles for all products, with 301 redirects from the old ™ URLs.',
      why: 'A 404 on a $2,099 product loses that visit, and ad budget too if it came from a paid link.',
    },
    {
      area: 'Mobile first screen',
      before: 'On mobile the cookie banner, a Rewards launcher and a chat bubble stack over the thumbnail and title; price and Add to cart are below the fold, after a grey “SIDEBAR” button.',
      after: 'Image, title, price, delivery line and one blue CTA in the first screen. The cookie notice becomes a slim bar, and Rewards moves into the trust row.',
      why: 'Three overlays on one screen hide the product exactly when the shopper decides whether to scroll.',
      evidence: 'Baymard via grip.tools: PDP UX is mediocre or worse on 62% of mobile sites vs 52% on desktop.',
    },
    {
      area: 'Fit check',
      before: 'Cut-out sizes sit in a centred “Quick Specs” list between “Drawer: None” and “Capacity”, one line each, below the fold.',
      after: 'A cut-out line in the highlights, a “Will it fit?” spec group first, a measure-first step and an FAQ answer, plus a dimensions card and a cut-out vs oven fit-check table in the gallery.',
      why: 'Most wall-oven buyers are replacing a unit, so whether it fits the opening decides the sale and prevents returns.',
      evidence: 'Baymard: 37% of sites lack in-scale images (via grip.tools).',
    },
    {
      area: 'Delivery cost',
      before: 'Freight terms appear far down the description in red, green and blue centred text (“THIS ITEM MUST BE SHIPPED FREIGHT”, $89 lift gate, 13 excluded states).',
      after: 'One delivery line beside the CTA and “$89 lift-gate fee” under the price.',
      why: 'Shoppers who discover the freight fee at checkout leave. Showing it early builds trust.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Returns',
      before: 'No return terms on the PDP and no /policies/refund-policy page; only a “Return & Store Policies” footer link.',
      after: 'A returns line beside the CTA (proposed wording, to confirm) next to the verified warranty.',
      why: 'Return terms are a must-check for big-ticket appliances bought sight unseen.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Title & discount',
      before: 'H1 “NIB JennAir RISE™ JJW2430LL 30" Stainless Steel Single Wall Oven” and a green “-62%” bubble with no explanation of the $5,499 compare-at.',
      after: 'A clean title with model and condition in the subtitle, savings shown in dollars, and a condition panel that explains the clearance price.',
      why: 'An unexplained 62% discount can look like damaged stock. Explaining it turns a doubt into a reason to buy.',
    },
    {
      area: 'Gallery',
      before: 'A single front photo for a $2,099 oven.',
      after: 'The front packshot plus four graphics built from the store’s own photo and spec sheet: handle and LCD close-up, a dimensions card, a cut-out fit-check table and a cooking-features card.',
      why: 'Premium buyers want to see the controls, finish and fit before paying four figures. A shoot of the oven installed with the door open and the interior lit would go further still.',
      evidence: 'Nightjar 2026: 21% of Shopify products have only one photo; Amazon recommends ≥6 images + video.',
    },
    {
      area: 'Showroom trust',
      before: 'Address, phone and hours (Mon–Sat 9–6) appear only in the footer.',
      after: 'A “Call the showroom” secondary button with address and hours under the CTA, and a showroom item in the trust row.',
      why: 'A real local showroom is the strongest trust signal a clearance retailer has; it should sit next to the price.',
    },
    {
      area: 'Group-wide system',
      before: 'Same Dawn 1.0.0 (2021) build, Manrope type and cookie banner as ALSurplus.',
      after: 'One shared PDP system with an Alabama Appliance palette (logo blue and green). Fixes ship to both stores.',
      why: 'One proposal and one build for two storefronts halves the cost per store.',
    },
  ],
};

export default alabamaAppliance;

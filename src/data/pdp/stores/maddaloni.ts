import type { PdpRevamp } from '../types';

/**
 * Maddaloni Jewelers, WOLF Module 4.1 single watch winder (accessory).
 * Sources: /products/wolf-module-4-1-watch-winder(.json), JSON-LD (USD, InStock), PDP text (Shop Pay 0% APR line,
 * pickup at 1870 East Jericho Turnpike, "Dimensions" accordion (only empty jewellery fields: Metal Colour, Metal Type, Diamond Weight, Gender, Designer), "You may also like" row,
 * footer "45+ years"), /policies/refund-policy; /policies/shipping-policy is empty. Captured 7 Dec 2026.
 * The listing has no technical specs: anything not visible in the photos is marked "confirm".
 */
const maddaloni: PdpRevamp = {
  store: {
    slug: 'maddaloni',
    name: 'Maddaloni Jewelers',
    domain: 'maddalonijewelers.com',
    pdpUrl: 'https://maddalonijewelers.com/products/wolf-module-4-1-watch-winder',
    country: 'US',
    priority: 'Sedang',
    category: 'Perhiasan & jam',
    theme: 'Dawn 16.2.0 + PageFly',
    revenue: '$5.5M',
    auditNote: "Homepage ditambal PageFly; nama theme 'Updated copy of...' menandakan edit tambal-sulam.",
  },
  strategy:
    'Turn a one-line accessory listing into a confident purchase: say what the winder does, show it holding a watch and at scale, list what is in the box, and put delivery and returns beside one clear CTA.',
  brand: {
    font: 'editorial',
    colors: {
      bg: '#faf9f7',
      surface: '#ffffff',
      ink: '#111111',
      muted: '#555555',
      line: '#e5e2dc',
      accent: '#8c6d3f',
      cta: '#111111',
      ctaInk: '#ffffff',
    },
    radius: 'sharp',
    wordmark: 'Maddaloni Jewelers',
    wordmarkStyle: 'serif',
    art: { direction: 'vault', deep: '#1c1813', deepInk: '#faf9f7', tint: '#efeae1' },
    announcement: { text: 'Watch questions? Call 631-499-8800 · Our Huntington store', verified: true, source: 'PDP announcement bar + footer' },
    nav: ['Engagement', 'Jewelry', 'Watches', 'Watch winders'],
  },
  product: {
    collection: 'Watch winders',
    title: 'WOLF Module 4.1 Watch Winder',
    subtitle: 'Single-watch winder · stackable module · SKU 454011',
    vendor: 'WOLF',
    currency: 'USD',
    images: [
      { n: 1, alt: 'WOLF Module 4.1 single watch winder, front view: silver frame, black cuff and digital control panel', role: 'packshot' },
      { n: 3, alt: 'WOLF Module 4.1 at an angle with its clear front cover closed, showing the black side rails used for stacking', role: 'detail' },
      { n: 2, alt: 'Eight WOLF Module 4.1 winders stacked into a wall on a stand, each holding a watch', role: 'scale' },
      { n: 201, alt: 'Graphic: the Module 4.1 with its key features: one watch per module, stackable without limit, front controls, clear cover', role: 'infographic', designed: true },
      { n: 202, alt: 'Graphic: zoomed crop of the front control panel with its display, two dials and +/− buttons', role: 'detail', designed: true },
      { n: 203, alt: 'Graphic: three steps to a winder wall: start with one module, add one per new automatic, stack them with the side rails', role: 'infographic', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 495, available: true }],
    highlights: [
      'Keeps one automatic wound and ready',
      'Stack as many modules as you need',
      'Front panel with display and dials',
      'Pickup in Huntington, NY, usually in 24 h',
    ],
    summary:
      'Have a growing collection? The Module 4.1 winds one automatic watch, and its modular design can be stacked with an unlimited number of units.',
    badges: ['WOLF', 'Stackable'],
    priceNote: { text: 'Per module: add one at a time as your collection grows', verified: true, source: 'PDP description' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    secondaryCta: { label: 'Ask our watch team', note: 'Call 631-499-8800, Huntington, NY' },
    quantity: true,
    express: { label: 'Shop Pay', verified: true },
    instalments: { provider: 'Shop Pay', count: 4, verified: false },
    delivery: {
      text: 'Free pickup at our Huntington store (1870 East Jericho Turnpike), usually ready in 24 hours.',
      verified: true,
      source: 'PDP pickup notice',
    },
    returns: {
      text: 'Returns are accepted only where stated; if your winder arrives damaged, defective or wrong, contact us and we will make it right.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: { text: 'Proposed: 30-day returns on unused accessories in original packaging, plus the WOLF manufacturer warranty.', verified: false },
    trust: [
      { icon: 'home', label: 'Pickup in Huntington, NY', verified: true },
      { icon: 'phone', label: 'Watch team on the phone', verified: true },
      { icon: 'credit-card', label: '0% APR with Shop Pay', verified: true },
      { icon: 'badge-check', label: 'Authorized WOLF retailer', verified: false },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Why your automatic needs a winder',
      items: [
        { icon: 'clock', title: 'Ready when you are', body: 'An automatic watch stops when it isn’t worn. A winder keeps it running, so time (and date) are set when you reach for it.' },
        { icon: 'layers', title: 'Grows with your collection', body: 'Each Module 4.1 holds one watch. Stack more units side by side or on top as your collection grows, with no limit.' },
        { icon: 'tools', title: 'Simple controls', body: 'The front panel has a display, dials and +/− buttons to set the winder for your watch (as pictured).' },
        { icon: 'shield', title: 'Protected display', body: 'A clear front cover shields the watch from dust while it turns (as pictured).' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Modular by design',
      title: 'Start with one. Build a wall.',
      body: 'The Module 4.1 is built to stack: the black side rails lock units together, so two, four or eight modules become one display for your whole collection.\n\nBuy one today for your daily watch, then add a module each time a new automatic joins the rotation.',
      image: 2,
      imageAlt: 'Eight WOLF Module 4.1 winders stacked into a display wall',
      reverse: true,
    },
    {
      kind: 'specs',
      title: 'Specifications',
      groups: [
        {
          name: 'From the listing',
          rows: [
            ['Brand', 'WOLF'],
            ['Model', 'Module 4.1 watch winder'],
            ['SKU', '454011'],
            ['Capacity', '1 watch per module'],
            ['Expandability', 'Stackable with an unlimited number of units'],
            ['Controls', 'Front panel with display, dials and +/− buttons (as pictured)'],
            ['Finish', 'Silver frame, black cuff and side rails (as pictured)'],
          ],
        },
        {
          name: 'To confirm from the WOLF spec sheet',
          rows: [
            ['Dimensions (H × W × D)', 'Confirm: the live “Dimensions” tab holds only empty jewellery fields'],
            ['Power', 'Confirm: mains adapter and/or batteries'],
            ['Rotation settings', 'Confirm: turns per day and direction options'],
            ['Warranty', 'Confirm: WOLF manufacturer warranty term'],
          ],
        },
      ],
    },
    {
      kind: 'included',
      title: 'What’s in the box',
      items: [
        { label: 'WOLF Module 4.1 winder', detail: 'One watch position' },
        { label: 'Watch cuff', detail: 'Confirm quantity and sizes with WOLF' },
        { label: 'Power supply', detail: 'Confirm type with WOLF' },
        { label: 'Instruction booklet', detail: 'Confirm' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'More WOLF winders',
      mode: 'addons',
      note: 'The WOLF Axis range in the store, as a size ladder so shoppers can pick by number of watches.',
      items: [
        { title: 'WOLF Axis Single Watch Winder', price: 699, detail: '1 watch', image: 101, url: 'https://maddalonijewelers.com/products/wolf-axis-single-watch-winder' },
        { title: 'WOLF Axis Double Watch Winder with Storage', price: 1379, detail: '2 watches + storage', image: 102, url: 'https://maddalonijewelers.com/products/wolf-axis-double-watch-winder-with-storage' },
        { title: 'WOLF Axis 4 Piece Watch Winder', price: 2369, detail: '4 watches', image: 103, url: 'https://maddalonijewelers.com/products/wolf-axis-4-piece-watch-winder' },
        { title: 'WOLF Axis 8 Piece Watch Winder', price: 4395, detail: '8 watches', image: 104, url: 'https://maddalonijewelers.com/products/wolf-axis-8-piece-watch-winder' },
      ],
    },
    {
      kind: 'faq',
      title: 'Module 4.1, answered',
      items: [
        { q: 'How many watches does it hold?', a: 'One. The Module 4.1 is a single winder; stack additional modules for more watches.' },
        { q: 'Can I connect more modules later?', a: 'Yes. The modular design can be stacked with an unlimited number of units, so you can add one at a time.' },
        { q: 'Will it fit my watch?', a: 'Most automatic watches fit a standard winder cuff. For very small or very large watches, call our watch team on 631-499-8800 before ordering.' },
        { q: 'Can I pick it up in store?', a: 'Yes. Pickup is available at 1870 East Jericho Turnpike, Huntington, NY, usually ready in 24 hours.' },
        { q: 'Can I return it?', a: 'Returns are accepted only where stated, and sale items can’t be returned. If it arrives damaged, defective or wrong, contact info@maddalonijewelers.com right away and we’ll make it right.' },
      ],
    },
    {
      kind: 'cta',
      title: 'Always wound, always ready',
      body: 'Start with one Module 4.1 and stack more as your collection grows. Questions? Our watch team is a call away.',
      label: 'Add to bag',
    },
  ],
  signature: {
    kind: 'dossier',
    eyebrow: 'Spec file',
    title: 'The Module 4.1, on paper',
    body: 'What the listing confirms, and what we still check with WOLF before it ships. Call 631-499-8800 for anything marked.',
    ref: 'WOLF Module 4.1 · SKU 454011',
    seal: 'Genuine WOLF',
    image: 1,
    fields: [
      { label: 'Capacity', value: 'One watch per module', verified: true },
      { label: 'Expansion', value: 'Stacks with an unlimited number of units', verified: true },
      { label: 'Controls', value: 'Front panel with display, dials and +/− buttons', verified: true },
      { label: 'Pickup', value: 'Huntington, NY, usually ready in 24 hours', verified: true },
      { label: 'Dimensions', value: 'To confirm from the WOLF spec sheet', verified: false },
      { label: 'Power', value: 'To confirm: adapter and/or batteries', verified: false },
      { label: 'Warranty', value: 'To confirm: WOLF manufacturer term', verified: false },
    ],
  },
  changes: [
    {
      area: 'Product information',
      before: 'One sentence of description (“Have a growing collection? … stacked with an unlimited amount of units”) and a “Dimensions” accordion that opens onto empty jewellery-template fields (Metal Colour, Metal Type, Diamond Weight, Gender, Designer); no size, capacity, power, settings or box contents.',
      after: 'A benefit section explaining what a winder does, a specs table (with gaps flagged for the client to fill), a “what’s in the box” list and an FAQ.',
      why: 'Accessory buyers compare on fit, power and contents. Without them they leave to check the manufacturer site and often buy there.',
      evidence: 'Baymard via grip.tools: 31% of sites lack an “included accessories” image or list.',
    },
    {
      area: 'Delivery & returns',
      before: 'The buy box shows only “Pickup available at 1870 East Jericho Turnpike”. The shipping policy page is empty, and the refund policy (“No Returns unless stated”) is not on the PDP.',
      after: 'Delivery/pickup and returns stated beside the CTA, with a proposed accessory return window flagged for confirmation.',
      why: 'For a $495 online purchase, unknown shipping cost and no return path are the top reasons to abandon.',
      evidence: 'Baymard via grip.tools: 44% of sites don’t show the return policy on the PDP; 67% omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Gallery',
      before: '3 manufacturer images: front, angled with cover, and an 8-unit stacked wall. No watch being wound, no in-room scale, no box contents.',
      after: 'Front packshot first (eager-loaded), angle, the stacked wall as a scale/story shot, then three on-brand graphics built from the store’s own photos: a features card, a zoomed control-panel detail and a “start with one, build a wall” stacking guide.',
      why: 'Shoppers need to see what the winder does and how it grows with a collection. Size and box contents are not on the listing yet; a shoot with a watch on the cuff and a dimensioned shot would close the last gap.',
      evidence: 'Baymard via grip.tools: 37% lack in-scale images. Nightjar 2026: typical Shopify store shows 4 photos per product and 21% of products have only one.',
    },
    {
      area: 'Title',
      before: 'All-caps H1 “WOLF MODULE 4.1 WATCH WINDER”, with no brand line or one-line explanation underneath.',
      after: '“WOLF Module 4.1 Watch Winder” in title case, with “Single-watch winder · stackable module” as the subtitle.',
      why: 'The subtitle answers “how many watches?” immediately, which is the first filter for a winder.',
    },
    {
      area: 'CTA hierarchy',
      before: '“Add to cart” is an outlined button while the filled purple “Buy with Shop” button below it is the strongest element on the page.',
      after: 'One filled “Add to bag” CTA, quantity framed as adding modules, and Shop Pay as an instalment line under the price.',
      why: 'The store’s own checkout should be the primary path; a competing express button splits attention.',
    },
    {
      area: 'Cross-sell',
      before: '“You may also like” shows four WOLF winders at $699–$2,539 as plain tiles under the fold, with no hint of how they differ.',
      after: 'A “More WOLF winders” ladder of real Axis winders from the store (1, 2, 4 and 8 watches, $699–$4,395), plus a “Start with one, build a wall” story for adding Module 4.1 units.',
      why: 'Framing alternatives by capacity helps shoppers trade up or add modules instead of leaving to compare.',
    },
    {
      area: 'Announcement bar',
      before: 'All-caps “AMAZING DEALS ON ALL JEWELRY! WELCOME TO MADDALONI JEWELERS! CALL 631-499-8800 FOR ALL QUESTIONS”, three lines tall on mobile.',
      after: 'A short, relevant line offering the watch team’s number.',
      why: 'On mobile the bar pushes the product down; a jewellery-deals message is irrelevant on a winder page.',
      evidence: 'Baymard via grip.tools: mobile PDP UX is worse than desktop (62% vs 52% mediocre or worse).',
    },
    {
      area: 'Mobile overlays',
      before: 'An accessibility widget button floats over the gallery and the Chat bubble overlaps the title and price on mobile.',
      after: 'Floating widgets moved clear of the gallery and buy box (bottom corner, collapsed).',
      why: 'Overlays that cover the price and title on the first screen hurt comprehension and tap accuracy.',
    },
    {
      area: 'Brand consistency',
      before: 'A PageFly-patched Dawn theme with PT Serif headings; the footer says “Maddaloni Jewellers” while the logo says “Jewelers”.',
      after: 'A single editorial type system (Playfair Display and DM Sans), black and champagne palette, and consistent naming.',
      why: 'A 45-year jeweller should look consistent everywhere; small inconsistencies read as neglect.',
    },
  ],
};

export default maddaloni;

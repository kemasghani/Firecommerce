import type { PdpRevamp } from '../types';

/**
 * Dovetail Social, 6 Pack Mixed Flavours Macarons (GF).
 * Sources: /products/6-pack-mixed-flavours-macarons-gf(.json) (AUD 24.50, single variant, tags), live PDP text + JSON-LD,
 * /policies/shipping-policy (pickup locations, hours, closed Mondays, illness refund), /policies/refund-policy (no text),
 * "You may also like" row, before screenshots. Captured 7 Dec 2026.
 */
const dovetailSocial: PdpRevamp = {
  store: {
    slug: 'dovetail-social',
    name: 'Dovetail Social',
    domain: 'dovetailsocial.com.au',
    pdpUrl: 'https://dovetailsocial.com.au/products/6-pack-mixed-flavours-macarons-gf',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Kafe/high tea + hampers',
    theme: 'Debut 14.3.0',
    auditNote: "Debut usang; homepage berisi link teks 'CLICK HERE TO BOOK' dan grid gambar kecil. Bisa digabung dengan booking flow.",
  },
  strategy:
    'Make a pickup-only treat easy to order: show the real 6-pack, price per macaron, pickup place and notice beside the button, clear allergen answers, and gift add-ons that lift the order.',
  brand: {
    font: 'warm',
    colors: {
      bg: '#fbf7f4',
      surface: '#ffffff',
      ink: '#2b2f33',
      muted: '#5c5f63',
      line: '#ece3dc',
      accent: '#7a4f9a',
      cta: '#3f6380',
      ctaInk: '#ffffff',
    },
    radius: 'round',
    wordmark: 'Dovetail Social',
    wordmarkStyle: 'serif',
    art: { direction: 'patisserie', deep: '#4b2d63', deepInk: '#fbf7f4', tint: '#f3eaf3' },
    announcement: { text: 'Order 1 day ahead · Pickup at Highgate Hill · Closed Mondays', verified: true, source: 'PDP + /policies/shipping-policy' },
    nav: ['Pre-book High Tea', 'Cakes', 'Dovetail Donuts', 'Gift Cards'],
  },
  product: {
    collection: 'Macarons',
    title: 'Gluten-Free Macarons, Mixed 6-Pack',
    subtitle: 'Ube, strawberry, pandan & calamansi · GF and DF',
    vendor: 'Dovetail Social',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Dovetail Social macarons in white window boxes sealed with the bird logo sticker, on a timber table', role: 'packshot' },
      { n: 2, alt: 'Rows of pink-and-purple ube macarons with purple yam filling', role: 'detail' },
      { n: 201, alt: 'Graphic: what’s in the box: ube, strawberry, pandan and calamansi, 6 macarons in total', role: 'contents', designed: true },
      { n: 202, alt: 'Graphic: 6 macarons per box, 4 flavours, about $4.08 per macaron, made in a dedicated gluten-free area', role: 'infographic', designed: true },
      { n: 203, alt: 'Graphic: pickup steps: order 1 day ahead, collect at 49 Laura St Highgate Hill preferably 8am to 1pm, closed Mondays', role: 'infographic', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 24.5, available: true }],
    highlights: [
      'Ube, strawberry, pandan & calamansi',
      'Gluten free and dairy free',
      'Made in a dedicated gluten-free area',
      'Pickup at Highgate Hill, order 1 day ahead',
    ],
    summary:
      'A mixed box of six gluten-free, dairy-free macarons in Filipino-inspired flavours: ube (purple yam), strawberry, pandan and calamansi (lemon).',
    badges: ['Gluten free', 'Dairy free'],
    priceNote: { text: '6 macarons · about $4.08 each', verified: true, source: 'PDP price ÷ pack size' },
  },
  buyBox: {
    ctaLabel: 'Order for pickup',
    quantity: true,
    delivery: {
      text: 'Pickup only, from Dovetail Social, 49 Laura St, Highgate Hill QLD. Order at least 1 day ahead; collect preferably 8am–1pm. Closed Mondays.',
      verified: true,
      source: 'PDP + /policies/shipping-policy',
    },
    returns: { text: 'Unwell and can’t collect? Let us know and we’ll refund you.', verified: true, source: '/policies/shipping-policy' },
    guarantee: { text: 'Not right at pickup? Tell the team and we’ll make it right.', verified: false },
    trust: [
      { icon: 'leaf', label: 'Dedicated gluten-free area', verified: true },
      { icon: 'home', label: 'Pickup at Highgate Hill', verified: true },
      { icon: 'clock', label: 'Order 1 day ahead', verified: true },
      { icon: 'gift', label: 'Boxed and sealed, ready to gift', verified: false },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Small box, big flavour',
      items: [
        { icon: 'leaf', title: 'Truly gluten free', body: 'All of our desserts are gluten free and made in a dedicated GF area. These are dairy free too.' },
        { icon: 'heart', title: 'Filipino flavours', body: 'Ube, pandan and calamansi you won’t find in a standard macaron box, plus classic strawberry.' },
        { icon: 'gift', title: 'Made to share', body: 'A box of six is the easy thank-you, birthday or high-tea add-on.' },
        { icon: 'clock', title: 'Made to order', body: 'We ask for 1 day’s notice so your box is ready on your pickup day.' },
      ],
    },
    {
      kind: 'included',
      title: 'What’s in the box',
      items: [
        { label: 'Ube', detail: 'Purple yam' },
        { label: 'Strawberry' },
        { label: 'Pandan', detail: 'Fragrant screwpine leaf' },
        { label: 'Calamansi', detail: 'Filipino lemon' },
        { label: '6 macarons in total', detail: 'Mixed flavours, in a sealed Dovetail box' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '6', label: 'macarons per box', verified: true },
        { value: '4', label: 'flavours', verified: true },
        { value: '100%', label: 'of our desserts are gluten free', verified: true },
        { value: '1 day', label: 'notice needed', verified: true },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'How pickup works',
      items: [
        { title: 'Order at least a day ahead', body: 'Add the box to your cart. We need 1 day’s notice to have it ready.' },
        { title: 'We confirm your pickup', body: 'After you order, we confirm your pickup preferences with you.' },
        { title: 'Collect at Highgate Hill', body: '49 Laura St, Highgate Hill QLD 4101, preferably between 8am and 1pm. We’re closed on Mondays.' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'From our Highgate Hill kitchen',
      title: 'Filipino flavours, gluten free',
      body: 'Ube is the purple yam behind half the desserts in the Philippines; pandan and calamansi bring the green, grassy and citrus notes. We fold them into gluten-free, dairy-free macarons made in a dedicated GF area.\n\nPick up a box on your way to a birthday, or add one to your high tea.',
      image: 2,
      imageAlt: 'Ube macarons with purple yam filling',
    },
    {
      kind: 'crossSell',
      title: 'Make it a gift',
      mode: 'bundle',
      note: 'Same pickup, one order: pair the macarons with a cake or donuts.',
      items: [
        { title: '6" Ube Leche Flan Cake', price: 65, detail: 'Purple yam with creme caramel', image: 101, url: 'https://dovetailsocial.com.au/products/bespoke-ube-leche-flan-purple-yam-with-creme-caramel-cake-copy' },
        { title: 'Yamington Donuts', price: 18, detail: 'Gluten-free ube donuts', image: 102, url: 'https://dovetailsocial.com.au/products/yamington' },
        { title: 'Gluten Free Ginger Bread People', price: 7.5, detail: 'Iced gingerbread, each', image: 103, url: 'https://dovetailsocial.com.au/products/gluten-free-ginger-bread-people' },
        { title: '$25 Gift Card', price: 25, detail: 'For use in store', image: 104, url: 'https://dovetailsocial.com.au/products/25-prepaid-or-gift-card' },
      ],
    },
    {
      kind: 'reviews',
      title: 'What guests say',
      samples: [
        { title: 'Finally, macarons my coeliac sister can eat', body: 'The ube one is the favourite. Lovely that the whole kitchen area is gluten free.', name: 'Sample reviewer', meta: 'Picked up at Highgate Hill', rating: 5 },
        { title: 'Pandan was a surprise hit', body: 'Brought a box to a birthday and they were gone in minutes.', name: 'Sample reviewer', meta: '6-pack', rating: 5 },
        { title: 'Easy pickup', body: 'Ordered the day before and the box was ready when I arrived in the morning.', name: 'Sample reviewer', meta: 'Gift', rating: 5 },
      ],
    },
    {
      kind: 'faq',
      title: 'Allergens, storage & pickup',
      items: [
        { q: 'Are they gluten free and dairy free?', a: 'Yes. They’re gluten free and dairy free, and all of our desserts are made in a dedicated gluten-free area.' },
        { q: 'Do they contain nuts or egg?', a: 'Macaron shells are traditionally made with almond meal and egg whites, so treat them as containing tree nuts and egg unless the team tells you otherwise. Contact us before ordering if you have an allergy.' },
        { q: 'How long do they keep?', a: 'Macarons are best within a few days. Keep them in the box in the fridge and bring them to room temperature for 15 minutes before serving.' },
        { q: 'Do you deliver?', a: 'No. This box is pickup only from Dovetail Social, 49 Laura St, Highgate Hill. We’re closed on Mondays.' },
        { q: 'How much notice do you need?', a: 'At least 1 day. Collect preferably between 8am and 1pm on your pickup day.' },
        { q: 'What if I can’t make it?', a: 'If you’re unwell and can’t collect, let us know and we’ll refund you.' },
      ],
    },
    { kind: 'cta', title: 'Planning a celebration?', body: 'Pre-book high tea at Highgate Hill and add a box of macarons to take home.', label: 'Book high tea' },
  ],
  signature: {
    kind: 'giftNote',
    eyebrow: 'Giving it away?',
    title: 'Write the card first',
    body: 'Draft a short note for whoever gets the box, then copy it onto the card when you collect.',
    maxLength: 140,
    placeholder: 'Happy birthday! I saved you the ube one. Enjoy every bite x',
    signOff: 'Packed by hand at Dovetail Social',
    image: 1,
  },
  changes: [
    {
      area: 'Pickup vs shipping',
      before: 'Under the price it says “Shipping calculated at checkout”, but the product is pickup only; that only appears below the button (“Only available at Dovetail Social, Highgate Hill. * Requires 1 day notice.”).',
      after: 'Pickup place, 1-day notice, pickup hours and “closed Mondays” right beside the CTA, which now reads “Order for pickup”.',
      why: 'A shopper who expects delivery finds out at checkout that it’s pickup only, and leaves. Say it before the click.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Main image',
      before: 'The first photo shows two long window boxes that look like 10 or more macarons each, not a 6-pack; the second shows ube macarons only.',
      after: 'The real photos stay first, followed by designed graphics with the store’s own facts: a what’s-in-the-box list of the four flavours, a 6-per-box / about $4.08 each card, and the pickup steps.',
      why: 'If the photo doesn’t match what arrives, trust and repeat orders suffer. The contents graphic answers “what do I get?”; a photo of the actual opened 6-pack would answer it best and should replace the first image.',
      evidence: 'Baymard: 31% of sites lack an “included items” image; grip.tools: the first image carries the most weight.',
    },
    {
      area: 'Allergens',
      before: 'Only “GF and DF” is stated. Nothing about nuts or egg, though macarons are traditionally almond meal and egg white.',
      after: 'GF/DF badges under the title plus an allergen FAQ that flags tree nuts and egg and asks allergy sufferers to check first.',
      why: 'This store’s audience is dietary-led. Clear allergen answers remove the main reason to hesitate (and a real safety risk).',
    },
    {
      area: 'Price context',
      before: '“$24.50” with no unit price.',
      after: '“6 macarons · about $4.08 each” under the price.',
      why: 'A per-piece price makes the box easy to compare with buying singles at the counter.',
      evidence: 'Baymard: 81% of sites omit unit price for items sold in varying quantities.',
    },
    {
      area: 'Pickup location',
      before: 'The PDP says “Only available at Dovetail Social, Highgate Hill”, while the shipping policy offers pickup at Dovetail on Overend, Norman Park too.',
      after: 'One location stated (Highgate Hill) with the address; flagged for the client to confirm.',
      why: 'Conflicting pickup info sends customers to the wrong café.',
    },
    {
      area: 'Title & theme',
      before: 'H1 “6 Pack - Mixed Flavours Macarons (GF)” on the old Debut theme; “Welcome to Dovetail Social.” announcement; Facebook / Tweet / Pin buttons fill the space under the CTA.',
      after: 'Clean title with flavours as subtitle, a useful announcement (1-day notice, pickup, closed Mondays), share buttons removed.',
      why: 'Every line near the CTA should help someone order; share buttons on a $24.50 pickup item rarely get used.',
    },
    {
      area: 'Cross-sell & booking',
      before: '“You may also like” at the bottom (cake, donuts, kids high tea, gingerbread); booking high tea is a text link elsewhere on the site.',
      after: 'A “Make it a gift” row of real Dovetail items for the same pickup (6" Ube Leche Flan cake $65, Yamington donuts $18, gingerbread people $7.50, $25 gift card), and a closing CTA to pre-book high tea.',
      why: 'Pairing items in one pickup raises order value; linking the booking flow turns a treat buyer into a café guest.',
    },
    {
      area: 'Reviews',
      before: 'No reviews on the PDP.',
      after: 'A reviews section (sample layout) and a post-pickup review request.',
      why: 'Social proof matters most for a first-time buyer deciding whether a GF macaron is worth the trip.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
  ],
};

export default dovetailSocial;

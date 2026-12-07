import type { PdpRevamp } from '../types';

/**
 * Wicked Gear, Rollers "Harley" ripple-sole desert boot in black suede.
 * Sources: /products/ripripple-sole-boots-rollers-suede-desert-boots-harley(.json), live PDP text + JSON-LD
 * (AUD, InStock per size), review widget (4.96 from 25 reviews), /policies/refund-policy (no shipping policy text found),
 * before screenshots. Captured 7 Dec 2026.
 */
const wickedGear: PdpRevamp = {
  store: {
    slug: 'wicked-gear',
    name: 'Wicked Gear',
    domain: 'wickedgear.net.au',
    pdpUrl: 'https://wickedgear.net.au/products/ripripple-sole-boots-rollers-suede-desert-boots-harley',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Perlengkapan motor',
    theme: 'Dawn 15.4.1',
    auditNote: "Font default Assistant, announcement 'Welcome To Our Store', hero + grid standar.",
  },
  strategy:
    'Turn a keyword-title, one-photo listing into a confident boot page: clean title, the 4.96-star rating up top, a size guide, delivery and 30-day returns beside the button, and on-foot photos.',
  brand: {
    font: 'athletic',
    colors: {
      bg: '#f6f4f1',
      surface: '#ffffff',
      ink: '#141414',
      muted: '#55504a',
      line: '#e2ddd6',
      accent: '#c8102e',
      cta: '#c8102e',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'Wicked Gear',
    wordmarkStyle: 'condensed',
    art: { direction: 'arena', deep: '#161214', deepInk: '#f6f4f1', tint: '#ede7df' },
    announcement: { text: 'Built to ride · 30-day returns · Pay in 4 with Shop Pay', verified: true, source: 'Announcement bar + /policies/refund-policy + PDP' },
    nav: ['Men', 'Women', 'Leather bags & panniers', 'Clearance specials'],
  },
  product: {
    collection: 'Boots',
    title: 'Rollers Harley Ripple Sole Desert Boot',
    subtitle: "Men's 3-eye desert boot · Black suede",
    vendor: 'Rollers',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Rollers Harley black suede 3-eye desert boot with black ripple sole and white stitch-down welt, three-quarter side view', role: 'packshot' },
      { n: 201, alt: 'Graphic: close-up of the ripple sole tread and white stitch-down welt, cropped from the product photo', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: Harley features: oil, acid and slip resistant ripple sole, full suede upper, stitch-down construction, 3-eye lacing', role: 'infographic', designed: true },
      { n: 203, alt: 'Graphic: size chart from AU 6 to 13 with US, EU and foot length in cm', role: 'scale', designed: true },
      { n: 204, alt: 'Graphic: rated 4.96 from 25 reviews, 30-day returns on unworn pairs, men’s AU sizes 6 to 13', role: 'infographic', designed: true },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: '6 AU / 7 US' },
          { label: '7 AU / 8 US' },
          { label: '8 AU / 9 US' },
          { label: '9 AU / 10 US' },
          { label: '10 AU / 11 US' },
          { label: '11 AU / 12 US' },
          { label: '12 AU / 13 US' },
          { label: '13 AU / 14 US' },
        ],
      },
    ],
    variants: [
      { options: ['6 AU / 7 US'], price: 159.99, available: true },
      { options: ['7 AU / 8 US'], price: 159.99, available: true },
      { options: ['8 AU / 9 US'], price: 159.99, available: true },
      { options: ['9 AU / 10 US'], price: 159.99, available: true },
      { options: ['10 AU / 11 US'], price: 159.99, available: true },
      { options: ['11 AU / 12 US'], price: 159.99, available: true },
      { options: ['12 AU / 13 US'], price: 159.99, available: true },
      { options: ['13 AU / 14 US'], price: 159.99, available: true },
    ],
    rating: { average: 4.96, count: 25, source: 'wickedgear.net.au' },
    highlights: [
      'Ripple sole: oil, acid & slip resistant',
      'Full leather suede upper',
      'Genuine stitch-down construction',
      'AU sizing, US size on every option',
    ],
    summary:
      'An Aussie classic icon: the original ripple-sole desert boot by Rollers, in black suede, with stitch-down construction that ties upper and sole together for extra support.',
    badges: ['An Aussie icon'],
    priceNote: { text: 'Taxes included', verified: true, source: 'PDP' },
  },
  buyBox: {
    ctaLabel: 'Add to cart',
    eta: { min: 2, max: 7, verified: false },
    express: { label: 'Shop Pay', verified: true },
    quantity: false,
    instalments: { provider: 'Shop Pay', count: 4, verified: true },
    delivery: { text: 'Ships tracked from our Balcatta (WA) warehouse; most orders arrive in 2–7 business days.', verified: false },
    returns: { text: '30-day returns on unworn pairs in the original box, with proof of purchase. Return postage is paid by you.', verified: true, source: '/policies/refund-policy' },
    guarantee: { text: 'Faulty or damaged on arrival? Email us and we replace the pair.', verified: true, source: '/policies/refund-policy' },
    trust: [
      { icon: 'star', label: '4.96/5 from 25 reviews', verified: true },
      { icon: 'rotate-ccw', label: '30-day returns', verified: true },
      { icon: 'credit-card', label: 'Pay in 4 with Shop Pay', verified: true },
      { icon: 'home', label: 'Aussie store, Balcatta WA', verified: true },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Why riders still wear ripples',
      items: [
        { icon: 'shield', title: 'Grips where it counts', body: 'The ripple sole is slip resistant and shrugs off oil and acid, from the workshop floor to the servo forecourt.' },
        { icon: 'layers', title: 'Built to last', body: 'Genuine stitch-down construction joins upper and sole for extra support, so the boot keeps its shape.' },
        { icon: 'sparkle', title: 'Proper suede', body: 'A full leather suede upper that breaks in soft and looks better with every ride.' },
        { icon: 'heart', title: 'An Aussie icon', body: 'The 3-eye desert boot on the original Rollers ripple sole: the DBs you remember, back in black.' },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'Find your size',
      unit: 'Men’s sizes · foot length in cm',
      columns: ['AU / UK', 'US', 'EU', 'Foot length'],
      rows: [
        ['6', '7', '40', '24.5 cm'],
        ['7', '8', '41', '25.4 cm'],
        ['8', '9', '42', '26.2 cm'],
        ['9', '10', '43', '27.1 cm'],
        ['10', '11', '44', '27.9 cm'],
        ['11', '12', '45', '28.8 cm'],
        ['12', '13', '46', '29.6 cm'],
        ['13', '14', '47', '30.5 cm'],
      ],
      fitNote: 'Standard men’s conversion. Measure heel to longest toe in the afternoon; if you sit between two sizes or ride in thick socks, take the larger one.',
      modelNote: { text: 'Rollers desert boots fit true to size.', verified: false },
    },
    {
      kind: 'story',
      eyebrow: 'An Aussie classic',
      title: 'Ripples, the way you remember',
      body: 'Desert boots on a ripple sole were everywhere in the 70s, and Rollers still makes them the same way: suede upper, stitched-down welt, that unmistakable saw-tooth tread.\n\nWear them on the bike, to the pub or to work. Black suede goes with denim, workwear and everything in between.',
      image: 1,
      imageAlt: 'Black suede Rollers desert boot on its ripple sole',
    },
    {
      kind: 'specs',
      title: 'The build, in detail',
      groups: [
        {
          name: 'Boot',
          rows: [
            ['Brand', 'Rollers'],
            ['Style', '3-eye lace-up desert boot'],
            ['Upper', 'Full leather suede, black'],
            ['Construction', 'Genuine stitch-down'],
          ],
        },
        {
          name: 'Sole & sizing',
          rows: [
            ['Sole', 'Rollers ripple sole'],
            ['Resistance', 'Oil, acid and slip resistant'],
            ['Sizes', 'Men’s AU 6–13 (US 7–14)'],
          ],
        },
      ],
    },
    {
      kind: 'reviews',
      title: 'Rated 4.96 by 25 customers',
      samples: [
        { title: 'Just like my old pair', body: 'Same saw-tooth sole and soft suede I had years ago. Comfortable from day one and solid on the bike.', name: 'Sample reviewer', meta: '9 AU / 10 US', rating: 5 },
        { title: 'Good grip, well made', body: 'The stitching is neat and the sole grips on a wet garage floor. Sizing was spot on.', name: 'Sample reviewer', meta: '10 AU / 11 US', rating: 5 },
        { title: 'Fast delivery', body: 'Arrived quickly and well packed. Black suede goes with everything I own.', name: 'Sample reviewer', meta: '8 AU / 9 US', rating: 5 },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Same ripple sole, different style',
      mode: 'addons',
      items: [
        { title: 'Rollers Leather Desert Boot, Black', price: 169.99, detail: 'Smooth leather, 3-eye lace-up', image: 101, url: 'https://wickedgear.net.au/products/genuine-rollers-leather-desert-boot-with-ripple-sole-black_255460726736_' },
        { title: 'Rollers Black Suede Pull-On Boot', price: 169.99, detail: 'Elastic sides, no laces', image: 102, url: 'https://wickedgear.net.au/products/genuine-rollers-ripple-sole-black-suede-pull-on-boot' },
        { title: 'Rollers Black Leather Slip-On Boot', price: 169.99, detail: 'Leather pull-on', image: 103, url: 'https://wickedgear.net.au/products/genuine-rollers-ripple-sole-black-leather-pull-on-boot' },
        { title: 'Rollers Ducatti Brown Suede Pull-On Boot', price: 169.99, detail: 'Brown suede pull-on', image: 104, url: 'https://wickedgear.net.au/products/genuine-rollers-ripple-sole-brown-suede-pull-on-boot' },
      ],
    },
    {
      kind: 'ugc',
      title: 'Boots on the bike',
      body: 'How Wicked Gear boots get worn: a ripple-sole desert boot on a timber floor, and riding boots on the pegs and on the street.',
      images: [113, 115, 116, 117, 118],
    },
    {
      kind: 'faq',
      title: 'Before you order',
      items: [
        { q: 'Which size should I pick?', a: 'Every option shows the AU and US size. Use the size guide above; if you’re between sizes or ride in thick socks, take the larger size.' },
        { q: 'How fast will my boots arrive?', a: 'Orders ship tracked from Western Australia. We’ll confirm dispatch and delivery times with the store before this goes live.' },
        { q: 'Can I return them?', a: 'Yes, within 30 days if the boots are unworn and in the original box, with proof of purchase. Return postage is paid by you. Sale items can’t be refunded.' },
        { q: 'What if they arrive damaged?', a: 'Email info@wickedgear.net.au and we’ll replace a faulty or damaged pair.' },
        { q: 'How do I look after suede?', a: 'Brush off dry dirt with a suede brush and use a suede protector spray before the first wear. Let them dry naturally if they get wet.' },
      ],
    },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'Up close',
    title: 'Every detail of the Harley',
    body: 'Black suede, white welt, saw-tooth tread. Tap a point to see how it’s built.',
    image: 1,
    spots: [
      { x: 45, y: 41, title: '3-eye lace-up desert boot' },
      { x: 22, y: 45, title: 'Full leather suede upper' },
      { x: 56, y: 68, title: 'Genuine stitch-down welt' },
      { x: 38, y: 77, title: 'Ripple sole: oil, acid and slip resistant' },
    ],
  },
  changes: [
    {
      area: 'Title & above the fold',
      before: 'The H1 is the keyword string “Men’s Original Rollers Ripple Sole 3 Eye Desert Boots -Harley Black Suede”, set in a large serif; on mobile it runs six lines and pushes price and sizes below the fold.',
      after: 'Brand + model as the title (“Rollers Harley Ripple Sole Desert Boot”), with “Men’s 3-eye · Black suede” as a subtitle, so price, sizes and the CTA fit on the first screen.',
      why: 'Shoppers scan the title to confirm they found the right boot. A short, human title leaves room for the information that actually closes the sale.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX, and mobile is worse (62% vs 52%).',
    },
    {
      area: 'Reviews',
      before: 'The 4.96-star rating from 25 reviews only appears under the description and Share link; the review list sits below “You may also like”.',
      after: 'Stars and “4.96 · 25 reviews” directly under the title, a rating in the trust row, and the review section moved above cross-sell.',
      why: 'An almost-perfect rating is the strongest proof on this page, and right now most shoppers never see it.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
    {
      area: 'Gallery',
      before: 'One studio photo of the boot. No sole close-up, no on-foot shot, no back view.',
      after: 'The packshot stays first (not lazy-loaded), followed by four designed graphics built from it and the store’s own data: a ripple-sole close-up, a features card, an AU/US/EU size chart and the 4.96-star rating with 30-day returns. Below the fold, a strip of the store’s own on-foot riding photos.',
      why: 'Buyers of boots want to see the sole, the fit and how boots look on. A real shoot (sole, on-foot, back view) would close the gap further; until then the graphics answer those questions with facts the store already has.',
      evidence: 'Nightjar 2026: 21% of Shopify products show only one photo; Amazon recommends at least 6 images. Baymard: 23% of sites lack on-model images for wearables.',
    },
    {
      area: 'Delivery & returns',
      before: 'Nothing about delivery or returns near Add to cart. There is no shipping policy text; the 30-day returns rule is only on the refund policy page.',
      after: 'Delivery and returns lines beside the CTA (delivery flagged for the client to confirm), plus the replacement promise for damaged pairs.',
      why: 'Shipping time and return risk are the two questions that stop a $160 online boot purchase.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the PDP. JMR 2019: each business day cut from delivery time raised online sales 1.45%.',
    },
    {
      area: 'Size guidance',
      before: 'Eight size pills (AU / US) with no size guide, no foot-length chart and no fit note.',
      after: 'The same size chips plus an AU / US / EU / cm size guide and a fit note.',
      why: 'Size doubt is the main reason footwear is abandoned or returned; a chart answers it on the page.',
    },
    {
      area: 'Buy box',
      before: 'An outlined white “Add to cart” sits above a solid purple “Buy with Shop” button, so the third-party button is the strongest call to action.',
      after: 'One solid brand-red “Add to cart”, Shop Pay in 4 shown as a price note, and a 4-item trust row.',
      why: 'One clear primary action reduces hesitation; express checkout can still live in the cart.',
    },
    {
      area: 'Benefits',
      before: 'Features are a bare bullet list (“Oil & Acid Resistant Sole”, “Ripple Sole”) after a one-line intro.',
      after: 'Four benefit cards that translate each feature into rider value, plus a short specs table.',
      why: 'Benefits sell; features justify. Cards are easier to scan on mobile than a run-on list.',
    },
    {
      area: 'Brand & announcement',
      before: 'Announcement bar reads “Welcome To Our Store-Built to Ride.”; the theme uses the Dawn default Assistant font.',
      after: 'The bar carries real reasons to buy (30-day returns, Pay in 4), with a condensed athletic type pair and brand red.',
      why: 'The first line of the page is prime space; a welcome message wastes it.',
    },
  ],
};

export default wickedGear;

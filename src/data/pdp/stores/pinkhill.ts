import type { PdpRevamp } from '../types';

/**
 * Pinkhill, Lav-Ish Sydney Crystal Sneakers (White).
 * Sources: /products/lav-ish-sydney-crystal-sneakers-white(.json), live PDP text + JSON-LD (stock per size, AUD),
 * /policies/shipping-policy, /policies/refund-policy, before-* screenshots. Captured 7 Dec 2026.
 */
const pinkhill: PdpRevamp = {
  store: {
    slug: 'pinkhill',
    name: 'Pinkhill',
    domain: 'pinkhill.com.au',
    pdpUrl: 'https://pinkhill.com.au/products/lav-ish-sydney-crystal-sneakers-white',
    country: 'Australia',
    priority: 'Sedang',
    category: 'Fashion multi-brand designer',
    theme: 'Dawn 15.4.1',
    auditNote: 'Foto bagus, tapi susunan banner bertumpuk standar Dawn.',
  },
  strategy:
    'Fix the copy that contradicts itself, make sizing unambiguous with sorted chips and a conversion guide, show the crystal sole up close, and clear the floating widgets off the product.',
  brand: {
    font: 'editorial',
    colors: {
      bg: '#ffffff',
      surface: '#fbf1f3',
      ink: '#0c2822',
      muted: '#4d5f5a',
      line: '#ecdfe2',
      accent: '#c4426f',
      cta: '#0c2822',
      ctaInk: '#ffffff',
    },
    radius: 'round',
    wordmark: 'PINKHILL',
    wordmarkStyle: 'serif',
    art: { direction: 'editorial', deep: '#0c2822', deepInk: '#fbf1f3', tint: '#f8e6eb' },
    announcement: { text: 'Free shipping on Australian orders over $500', verified: true, source: 'Announcement bar + /policies/shipping-policy' },
    nav: ['New arrivals', 'Womens', 'Designers', 'Sale'],
  },
  product: {
    collection: 'Sneakers',
    title: 'Lav-Ish Sydney Crystal Sneakers',
    subtitle: 'White leather · Crystal platform sole',
    vendor: 'Lav-Ish',
    currency: 'AUD',
    images: [
      { n: 2, alt: 'Pair of white leather Lav-Ish Sydney sneakers with crystal-studded platform soles on a lilac background', role: 'packshot' },
      { n: 1, alt: 'White crystal sneakers worn with cropped jeans, showing the sparkle of the 3.5 cm sole', role: 'scale' },
      { n: 201, alt: 'Graphic: zoomed close-up of the crystal-studded platform sole and laces, cropped from the packshot', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: Lav-Ish Sydney features, eight crystal rows, 3.5 cm platform rubber sole, genuine leather upper, two diamanté lace rings', role: 'infographic', designed: true },
      { n: 3, alt: 'Woman in black wide-leg trousers and a cream knit wearing the white crystal sneakers in the Pinkhill boutique', role: 'in-use' },
      { n: 5, alt: 'White crystal sneakers styled with a red coat and black trousers at a café table', role: 'lifestyle' },
      { n: 6, alt: 'White crystal sneakers with jeans and an embroidered cream coat on a cobbled laneway', role: 'lifestyle' },
      { n: 7, alt: 'Seated on stone steps wearing the white crystal sneakers with dark jeans', role: 'lifestyle' },
    ],
    options: [
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: '36' },
          { label: '37' },
          { label: '38' },
          { label: '39' },
          { label: '40' },
          { label: '41' },
          { label: '42' },
          { label: '43' },
        ],
      },
    ],
    variants: [
      { options: ['36'], price: 169.95, available: true },
      { options: ['37'], price: 169.95, available: false },
      { options: ['38'], price: 169.95, available: false },
      { options: ['39'], price: 169.95, available: false },
      { options: ['40'], price: 169.95, available: false },
      { options: ['41'], price: 169.95, available: true },
      { options: ['42'], price: 169.95, available: true },
      { options: ['43'], price: 169.95, available: false },
    ],
    highlights: [
      'Eight rows of crystals around the sole',
      'Genuine leather upper',
      '3.5 cm platform rubber sole',
      'Two diamanté lace rings',
    ],
    summary:
      'Clean white leather sneakers on a 3.5 cm rubber sole wrapped in eight rows of crystals, finished with two diamanté lace rings. Everyday comfort with a little sparkle.',
    badges: ['Brand new & authentic'],
    priceNote: { text: 'Taxes included · $14.95 flat shipping under $500', verified: true, source: 'PDP + /policies/shipping-policy' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    delivery: {
      text: 'Orders before 3pm ACST are processed the same or next business day. $14.95 flat rate, free over $500. Pickup at the Darwin City shop, usually ready in 24 hours.',
      verified: true,
      source: '/policies/shipping-policy + PDP pickup block',
    },
    returns: {
      text: 'Wrong size? Exchange for another size, or take a 12-month credit, within 7 days, unworn with tags. No change-of-mind refunds.',
      verified: true,
      source: '/policies/refund-policy',
    },
    trust: [
      { icon: 'badge-check', label: 'Brand new & authentic', verified: true },
      { icon: 'clock', label: 'Same or next-day dispatch', verified: true },
      { icon: 'home', label: 'Pickup in Darwin City', verified: true },
      { icon: 'rotate-ccw', label: 'Size exchange in 7 days', verified: true },
    ],
    urgency: { text: 'Only sizes 36, 41 and 42 left in stock', verified: true, source: 'PDP size selector + JSON-LD availability' },
    freeShippingOver: 500,
    eta: { min: 3, max: 8, verified: false },
    express: { label: 'Shop Pay', verified: true },
  },
  modules: [
    {
      kind: 'sizeGuide',
      title: 'Your size, converted',
      unit: 'cm',
      columns: ['Size', 'AU / US women’s', 'UK', 'Foot length'],
      rows: [
        ['36', '5', '3', '23.0'],
        ['37', '6', '4', '23.7'],
        ['38', '7', '5', '24.3'],
        ['39', '8', '6', '25.0'],
        ['40', '9', '7', '25.7'],
        ['41', '10', '8', '26.3'],
        ['42', '11', '9', '27.0'],
        ['43', '12', '10', '27.7'],
      ],
      fitNote:
        'Lav-Ish numbers its sizes 36–43, which follow European sizing. Conversions are indicative: Pinkhill to confirm against the Lav-Ish chart. Measure your foot from heel to longest toe and pick the size whose foot length is the same or just above.',
    },
    {
      kind: 'benefits',
      title: 'Why these sneakers sparkle',
      items: [
        { icon: 'sparkle', title: 'Eight rows of crystals', body: 'The rubber sole is wrapped in eight rows of crystals that catch the light with every step.' },
        { icon: 'leaf', title: 'Genuine leather', body: 'A clean white leather upper that goes with jeans, trousers and dresses alike.' },
        { icon: 'ruler', title: '3.5 cm lift', body: 'A subtle platform for a little height, with the comfort of a flat sneaker.' },
        { icon: 'heart', title: 'Diamanté lace rings', body: 'Two unique diamanté rings on the laces finish the look.' },
      ],
    },
    {
      kind: 'specs',
      title: 'The finer details',
      groups: [
        {
          name: 'Construction',
          rows: [
            ['Upper', 'Genuine leather, white'],
            ['Sole', 'Rubber with 8 rows of crystals'],
            ['Sole height', '3.5 cm'],
            ['Closure', 'Laces with 2 diamanté lace rings'],
          ],
        },
        {
          name: 'Sizing',
          rows: [
            ['Sizes stocked', '36–43'],
            ['In stock now', '36, 41, 42'],
            ['Brand', 'Lav-Ish (Sydney)'],
          ],
        },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'How to wear them',
      title: 'The white sneaker, dressed up',
      body: 'Wear them with wide-leg trousers and a knit, under a statement coat, or with cropped jeans that show off the sole.\n\nThe crystals add just enough sparkle to take a casual outfit to lunch, and keep you comfortable on cobbled streets.',
      image: 5,
      imageAlt: 'White crystal sneakers styled with a red coat',
    },
    {
      kind: 'crossSell',
      title: 'More from Lav-Ish',
      mode: 'addons',
      note: 'More from the same Sydney label, all in stock at Pinkhill.',
      items: [
        { title: 'Lav-Ish Sydney Silver Satin Slides', price: 149.95, detail: 'Silver, crystal star', image: 101, url: 'https://pinkhill.com.au/products/lav-ish-sydney-silver-satin-slides' },
        { title: 'Lav-Ish Sequin Sole Sneaker', price: 159.95, detail: 'Hot pink leather', image: 102, url: 'https://pinkhill.com.au/products/lav-ish-sequin-sole-sneaker-hot-pink' },
        { title: 'Lav-Ish Sequin Sole Sneaker', price: 159.95, detail: 'Green leather', image: 103, url: 'https://pinkhill.com.au/products/lav-ish-sequinn-sole-sneaker-green' },
        { title: 'Lav-Ish Leather Sneakers', price: 129, detail: 'Navy leather', image: 104, url: 'https://pinkhill.com.au/products/lav-ish-leather-sneakers-black' },
      ],
    },
    {
      kind: 'reviews',
      title: 'Sizing tips from buyers',
      samples: [
        { title: 'Fits like my usual size', body: 'I’m an AU 10 and the 41 fits with room for a thin sock. The crystals are sturdier than I expected.', name: 'Sample reviewer', meta: 'Size 41', rating: 5 },
        { title: 'Compliments every time', body: 'The sole sparkles in the sun without looking over the top. I wear them with everything.', name: 'Sample reviewer', meta: 'Size 36', rating: 5 },
        { title: 'Comfortable all day', body: 'Walked around the city all afternoon. The leather softened after a couple of wears.', name: 'Sample reviewer', meta: 'Size 42', rating: 4 },
      ],
    },
    {
      kind: 'ugc',
      title: 'How Pinkhill wears them',
      body: 'The white crystal sneakers styled with jeans and a statement coat, from Pinkhill’s own product photos. Tag Pinkhill on Instagram to be featured.',
      images: [8, 9, 10, 11, 12],
    },
    {
      kind: 'faq',
      title: 'Before you buy',
      items: [
        { q: 'What size should I choose?', a: 'Sizes run 36–43. Use the conversion guide and your foot length; if you’re between sizes, go up.' },
        { q: 'When will it ship?', a: 'Orders placed before 3pm ACST are processed the same or the next business day. Shipping is a flat $14.95 within Australia, free on orders over $500.' },
        { q: 'Can I pick up in store?', a: 'Yes. Pickup is available at the Darwin City shop and is usually ready within 24 hours.' },
        { q: 'What if they don’t fit?', a: 'Contact sales@pinkhill.com.au within 7 days of receiving them. Unworn shoes with tags can be exchanged for another size, or returned for a credit valid for 12 months. Sale items can’t be returned.' },
        { q: 'Are they authentic?', a: 'Yes. All items at Pinkhill are brand new and authentic.' },
      ],
    },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'Up close',
    title: 'Sparkle where it counts',
    body: 'Clean white leather on top, crystals underfoot. Worn here with cropped jeans to show off the sole.',
    image: 1,
    spots: [
      { x: 76, y: 86, title: 'Eight rows of crystals on a 3.5 cm sole' },
      { x: 60, y: 64, title: 'Silver heel tab' },
      { x: 74, y: 70, title: 'Genuine white leather upper' },
    ],
  },
  changes: [
    {
      area: 'Product copy',
      before: 'The title says “White”, but the description opens with “Lav-ish Bronze Crystal Sneakers” and lists “Size Run: #36 – #40” while sizes 36–43 are sold.',
      after: 'One consistent title, summary and spec table: white leather, crystal sole, sizes 36–43.',
      why: 'Contradictions make shoppers doubt they’ll receive the item pictured, and the wrong colour invites returns.',
    },
    {
      area: 'Size selection',
      before: 'Size chips run 37, 38 … 43, then 36 at the end. A note says “ALL OUR SIZES ARE AUSTRALIAN SIZES” although 36–43 is European-style numbering, and the conversion chart is a collapsed accordion.',
      after: 'Chips sorted 36–43 with sold-out sizes greyed, and a conversion guide (AU/US, UK, foot length) on the page.',
      why: 'Size confusion is the top reason for footwear returns; with credit-only returns, it’s also the top reason not to buy.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX; mobile is worse (62% vs 52%).',
    },
    {
      area: 'Floating widgets',
      before: 'A chat bubble, an “Explore this product” AI pill with tooltips, a map-pin button and a language switcher float over the gallery and the add-to-cart area, especially on mobile.',
      after: 'One discreet help link in the buy box; nothing overlays the product image or the CTA.',
      why: 'Overlays hide the product and compete with the primary action exactly where shoppers are deciding.',
    },
    {
      area: 'Gallery',
      before: 'The first image is a cropped on-foot shot at 800 × 800 px; the clean packshot is second; there is no close-up of the crystal sole, the product’s main feature.',
      after: 'Packshot first, then on-foot for scale, a designed close-up of the crystal sole cropped from the packshot and a features graphic (8 crystal rows, 3.5 cm sole, leather, lace rings), then lifestyle.',
      why: 'The first image must answer “what is it” at thumbnail size, and the crystal sole needs a close-up to justify $169.95. A true macro photo of the sole and a heel shot would sharpen it further.',
      evidence: 'grip.tools: the first image carries the most weight; Baymard: 25% of sites have insufficient image resolution or zoom.',
    },
    {
      area: 'Stock signal',
      before: 'Five of eight sizes are sold out, shown only as struck-through chips.',
      after: '“Only sizes 36, 41 and 42 left in stock” under the CTA (from live stock data).',
      why: 'Real scarcity, stated plainly, helps shoppers who fit those sizes decide now, and saves others from scanning every chip.',
    },
    {
      area: 'Delivery & returns',
      before: 'Free shipping over $500 is only in the announcement bar; the PDP says “Shipping calculated at checkout”. Returns (7 days, credit or size exchange) aren’t mentioned on the page.',
      after: 'Dispatch time, flat rate, Darwin pickup and the size-exchange policy sit beside the CTA.',
      why: 'Shoppers need total cost and a size-swap safety net before they commit to footwear online.',
      evidence: 'Baymard: 67% omit a total-cost estimate near the buy button; 44% don’t show the return policy on the PDP.',
    },
    {
      area: 'Trust',
      before: '“Shop with Confidence: All Items at Pinkhill Are Brand New and Authentic!” sits below the description, out of view.',
      after: '“Brand new & authentic” as a badge and in the trust row next to the CTA.',
      why: 'Authenticity matters most for a multi-brand designer boutique; it belongs where the decision happens.',
    },
    {
      area: 'Social proof',
      before: 'No reviews or customer photos on the page.',
      after: 'Reviews that mention size bought, plus a photo wall of Pinkhill’s own styled shots, ready to swap in tagged customer photos.',
      why: 'For shoes, buyers’ size tips reduce the uncertainty that the policy’s credit-only returns create.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
  ],
};

export default pinkhill;

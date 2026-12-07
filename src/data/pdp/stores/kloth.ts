import type { PdpRevamp } from '../types';

/**
 * KloTH Emporium, Gizelle Linen Palazzo Pants.
 * Sources: /products/gizelle-palazzo-pants(.json) (presented in IDR at capture), /products/gizelle-palazzo-pants.js?currency=AUD
 * (AUD $198, per-variant stock and variant images), live PDP text, /policies/shipping-policy, /policies/refund-policy,
 * before-* screenshots. Captured 7 Dec 2026.
 */
const kloth: PdpRevamp = {
  store: {
    slug: 'kloth',
    name: 'KloTH Emporium',
    domain: 'kloth.com.au',
    pdpUrl: 'https://kloth.com.au/products/gizelle-palazzo-pants',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Butik fashion',
    theme: 'Debut 9.2.0',
    auditNote: 'Masih Debut (theme lama sebelum OS 2.0). Pitch: migrasi ke OS 2.0 + redesign.',
  },
  strategy:
    'Replace Debut’s dropdowns with photo-led colour swatches and clear AU size chips, put the flat delivery fee and 5-day credit policy beside the CTA, and sell the outfit, not just the pants.',
  brand: {
    font: 'modern',
    colors: {
      bg: '#f4f0e8',
      surface: '#fbf9f4',
      ink: '#2f3235',
      muted: '#5c5a54',
      line: '#e2dbcd',
      accent: '#8a5a35',
      cta: '#5b4a36',
      ctaInk: '#f7f3ec',
    },
    radius: 'sharp',
    wordmark: 'KloTH',
    wordmarkStyle: 'sans',
    art: { direction: 'editorial', deep: '#3d3124', deepInk: '#f4f0e8', tint: '#ebe3d4' },
    announcement: {
      text: 'Hand-made & hand-dyed linen · Flat $14.90 delivery Australia-wide',
      verified: true,
      source: '/policies/refund-policy + /policies/shipping-policy',
    },
    nav: ['Clothing', 'For the home', 'Jewellery', 'Shoes & bags'],
  },
  product: {
    collection: 'Pants',
    title: 'Gizelle Linen Palazzo Pants',
    subtitle: 'Heavyweight stonewashed linen · 6 colours',
    vendor: 'KloTH',
    currency: 'AUD',
    images: [
      { n: 2, alt: 'Model in natural Gizelle linen palazzo pants with a striped linen top and round rattan bag, full length', role: 'packshot' },
      { n: 7, alt: 'Close-up of the natural linen: side pocket, soft stonewashed texture and wide leg', role: 'detail' },
      { n: 8, alt: 'Natural pair folded flat, showing the elastic waist, drawstring tie and side pocket', role: 'detail' },
      { n: 3, alt: 'White Gizelle pants with a loose linen shirt and woven tote', role: 'in-use' },
      { n: 12, alt: 'Black Gizelle pants worn with a charcoal linen top and printed scarf', role: 'lifestyle' },
      { n: 9, alt: 'Ginger Gizelle pants folded, showing the hand-dyed rust colour and elastic waist', role: 'contents' },
      { n: 10, alt: 'Toffee Gizelle pants folded, showing the hand-dyed caramel colour and elastic waist', role: 'contents' },
      { n: 11, alt: 'Azure Gizelle pants folded, showing the hand-dyed blue colour and elastic waist', role: 'contents' },
    ],
    options: [
      {
        name: 'Colour',
        display: 'swatch',
        values: [
          { label: 'Natural', swatch: '#cbbfa8', image: 2 },
          { label: 'White', swatch: '#f4f2ec', image: 3 },
          { label: 'Black', swatch: '#2b2b2b', image: 12 },
          { label: 'Ginger', swatch: '#b8733e', image: 9 },
          { label: 'Toffee', swatch: '#8a5f3c', image: 10 },
          { label: 'Azure', swatch: '#5f8fb5', image: 11 },
        ],
      },
      {
        name: 'Size',
        display: 'chip',
        values: [
          { label: 'XS', note: 'AU 6–8' },
          { label: 'S', note: 'AU 10–12' },
          { label: 'M', note: 'AU 12–14' },
          { label: 'L', note: 'AU 14–16' },
        ],
      },
    ],
    variants: [
      { options: ['Natural', 'XS'], price: 198, available: true },
      { options: ['Natural', 'S'], price: 198, available: true },
      { options: ['Natural', 'M'], price: 198, available: false },
      { options: ['Natural', 'L'], price: 198, available: true },
      { options: ['White', 'S'], price: 198, available: true },
      { options: ['White', 'M'], price: 198, available: false },
      { options: ['White', 'L'], price: 198, available: true },
      { options: ['Black', 'XS'], price: 198, available: true },
      { options: ['Black', 'S'], price: 198, available: true },
      { options: ['Black', 'M'], price: 198, available: false },
      { options: ['Black', 'L'], price: 198, available: true },
      { options: ['Ginger', 'XS'], price: 198, available: true },
      { options: ['Ginger', 'S'], price: 198, available: true },
      { options: ['Ginger', 'M'], price: 198, available: true },
      { options: ['Ginger', 'L'], price: 198, available: true },
      { options: ['Toffee', 'XS'], price: 198, available: true },
      { options: ['Toffee', 'S'], price: 198, available: true },
      { options: ['Toffee', 'M'], price: 198, available: true },
      { options: ['Toffee', 'L'], price: 198, available: true },
      { options: ['Azure', 'XS'], price: 198, available: true },
      { options: ['Azure', 'S'], price: 198, available: true },
      { options: ['Azure', 'M'], price: 198, available: true },
      { options: ['Azure', 'L'], price: 198, available: true },
    ],
    highlights: [
      '100% heavyweight linen, stonewashed super soft',
      'Elastic and tie waist with pockets',
      'Wide palazzo leg that flatters most shapes',
      'Hand-made and hand-dyed',
    ],
    summary:
      'Wide, loose-fit palazzo pants in heavyweight stonewashed linen, with pockets and an elastic, tie waist. Super comfortable and flattering on most shapes: once you have one pair, you’ll want more.',
    badges: ['100% linen', 'Hand-dyed'],
    priceNote: { text: 'Tax included · flat $14.90 delivery within Australia', verified: true, source: 'PDP + /policies/shipping-policy' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    quantity: true,
    delivery: {
      text: 'Flat $14.90 within Australia: metro 2–5 days, regional 3–7 days. International at cost, advised after purchase.',
      verified: true,
      source: '/policies/shipping-policy',
    },
    returns: {
      text: 'Wrong size or faulty? Send it back within 5 days, unworn with tags, for a gift voucher or credit (less shipping).',
      verified: true,
      source: '/policies/refund-policy',
    },
    trust: [
      { icon: 'leaf', label: '100% stonewashed linen', verified: true },
      { icon: 'scissors', label: 'Hand-made & hand-dyed', verified: true },
      { icon: 'truck', label: 'Metro delivery 2–5 days', verified: true },
      { icon: 'rotate-ccw', label: 'Wrong size? Credit within 5 days', verified: true },
    ],
    eta: { min: 2, max: 7, verified: true },
    express: { label: 'Shop Pay', verified: true },
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Why one pair turns into three',
      items: [
        { icon: 'leaf', title: 'Heavyweight linen', body: '100% linen, stonewashed so it’s super soft from the first wear and only gets better.' },
        { icon: 'heart', title: 'Comfort waist', body: 'An elastic waist with a tie: no zips or buttons, and room to move.' },
        { icon: 'bag', title: 'Real pockets', body: 'Pockets hidden in the wide leg, for your phone and keys.' },
        { icon: 'scissors', title: 'Hand-dyed colour', body: 'Each pair is hand-dyed, so tones may vary slightly from the photos, which makes every pair its own.' },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'Find your Gizelle size',
      unit: 'cm',
      columns: ['KloTH size', 'AU size', 'Waist (relaxed)', 'Hip'],
      rows: [
        ['XS', '6–8', '62–66', '88–92'],
        ['S', '10–12', '70–75', '96–101'],
        ['M', '12–14', '75–80', '101–106'],
        ['L', '14–16', '80–85', '106–111'],
      ],
      fitNote:
        'AU size mapping is KloTH’s own; body measurements follow standard AU sizing (to confirm). It’s a wide, loose fit with an elastic and tie waist. AU 12 sits in both S and M: choose S for a neater waist, M for more room through the hip.',
      modelNote: { text: 'Model is an Australian size 8/10.', verified: true, source: 'PDP description' },
    },
    {
      kind: 'story',
      eyebrow: 'What to wear it with',
      title: 'Linen on linen, lunch to dinner',
      body: 'Pair the Gizelle with the Jesse Blouse or the Sara Blouse, then overlay the Kathryn Blazer when the evening cools down.\n\nIn Natural or White it’s a summer uniform; in Black, Toffee or Ginger it carries straight into winter with a knit and sneakers.',
      image: 5,
      imageAlt: 'Natural Gizelle pants styled with a long linen blazer and white sneakers',
    },
    {
      kind: 'crossSell',
      title: 'Build the linen look',
      mode: 'bundle',
      note: 'A KloTH blouse and blazer, as the description suggests, plus the slides and woven tote to finish it.',
      items: [
        { title: 'Jesse Linen Blouse', price: 139, detail: 'Vintage Garden floral print', image: 107, url: 'https://kloth.com.au/products/copy-of-jesse-linen-blouse-off-white' },
        { title: 'Kathryn Linen Blazer', price: 220, detail: 'White linen', image: 102, url: 'https://kloth.com.au/products/kathryn-linen-blazer-natural-copy-1' },
        { title: 'Jesse Suede Leather Slides', price: 179, detail: 'Crossover suede, 2 colours', image: 103, url: 'https://kloth.com.au/products/billie-suede-leather-slides-3-colours-copy' },
        { title: 'Amara Leather Tote', price: 149, detail: 'Woven leather, natural tan', image: 104, url: 'https://kloth.com.au/products/canvas-and-leather-tote-copy' },
      ],
    },
    {
      kind: 'specs',
      title: 'Composition & care',
      groups: [
        {
          name: 'Composition',
          rows: [
            ['Fabric', '100% linen, heavyweight'],
            ['Finish', 'Stonewashed for softness'],
            ['Waist', 'Elastic with tie'],
            ['Pockets', 'Yes'],
            ['Made', 'Hand-made and hand-dyed; colour may vary slightly from photos'],
          ],
        },
        {
          name: 'Care',
          rows: [
            ['Wash', 'Cold hand wash or machine wash on a delicate cycle'],
            ['Dry', 'Light tumble dry or hang dry'],
          ],
        },
      ],
    },
    {
      kind: 'reviews',
      title: 'Worn and re-worn',
      samples: [
        { title: 'Bought a second colour', body: 'So soft from the first wash. I got Natural first and went back for Toffee for winter.', name: 'Sample reviewer', meta: 'Size S', rating: 5 },
        { title: 'Comfortable all day', body: 'The elastic waist with the tie means no digging in, and the pockets are deep enough for a phone.', name: 'Sample reviewer', meta: 'Size M', rating: 5 },
        { title: 'Long on me', body: 'I’m 160 cm and they skim the floor in flats; perfect with a small heel.', name: 'Sample reviewer', meta: 'Size XS', rating: 4 },
      ],
    },
    {
      kind: 'ugc',
      title: 'How KloTH styles it',
      body: 'Gizelle in White, Natural and Black, worn with tees, blazers and coats. Tag @kloth_emporium to show your colour and styling.',
      images: [1, 5, 6, 13, 108],
    },
    {
      kind: 'faq',
      title: 'Good to know',
      items: [
        { q: 'I’m an AU 12. S or M?', a: 'Both cover a 12. The waist is elastic with a tie, so choose S for a neater fit or M if you prefer more room through the hip.' },
        { q: 'How much is delivery?', a: 'A flat $14.90 for any order within Australia. Metro delivery takes 2–5 days, regional 3–7 days. International shipping is charged at cost, advised after purchase.' },
        { q: 'Can I return them?', a: 'If they’re faulty or the wrong size, send them back within 5 days, unworn with tags and in the original packaging, for a gift voucher or credit less shipping. Sale items are credit only.' },
        { q: 'Will the colour match the photo?', a: 'Every pair is hand-made and hand-dyed, so the shade can differ slightly from the photos.' },
        { q: 'How do I wash linen?', a: 'Cold hand wash or a delicate machine cycle, then a light tumble or hang dry. It softens with every wash.' },
      ],
    },
  ],
  signature: {
    kind: 'lookbook',
    eyebrow: 'How to wear Gizelle',
    title: 'Natural linen, worn easy',
    body: 'Hands in pockets, sneakers on: the pair you reach for every day.',
    image: 6,
    spots: [
      { x: 34, y: 50, title: 'Hidden side pockets' },
      { x: 55, y: 62, title: 'Heavyweight stonewashed linen' },
      { x: 45, y: 80, title: 'Gizelle Linen Palazzo Pants, Natural', price: 198, url: 'https://kloth.com.au/products/gizelle-palazzo-pants' },
    ],
  },
  changes: [
    {
      area: 'Variant picker',
      before: 'Debut 9.2.0 shows Size and colour as two dropdown selects (“X SMALL” / “BLACK”) side by side; there are no swatches, and the size dropdown gives no AU size mapping.',
      after: 'Colour swatches that swap the gallery image, and size chips with their AU size range (XS = AU 6–8 …) under each label, with sold-out combinations greyed.',
      why: 'Dropdowns hide the choice: shoppers don’t see that six colours exist, or which are in stock, until they open each menu. Swatches sell the range.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX; mobile is worse (62% vs 52%).',
    },
    {
      area: 'Title & colour count',
      before: 'The H1 reads “Gizelle Linen Palazzo Pants - 5 colours”, but the selector offers six colours.',
      after: '“Gizelle Linen Palazzo Pants” with “Heavyweight stonewashed linen · 6 colours” as the subtitle.',
      why: 'A count that doesn’t match the picker looks careless and makes shoppers doubt stock accuracy.',
    },
    {
      area: 'Gallery',
      before: '18 images in default order: the PDP opens on a black outfit, colours are mixed throughout, one shows an olive pair that isn’t in the selector, and Ginger/Toffee/Azure photos are the last three.',
      after: 'A curated sequence (front, fabric detail, the elastic tie waist laid flat, then styled looks) drawn from the 18 existing photos, with every colour swatch linked to a real photo of that colour and the olive pair left out.',
      why: 'Showing a colour you can’t buy causes disappointment and support emails. Each swatch should show the colour you’re choosing. A back view on the model would further answer fit questions in a future shoot.',
      evidence: 'grip.tools: the first image carries the most weight and must answer “what is it” at thumbnail size.',
    },
    {
      area: 'Delivery & returns',
      before: 'Only “Tax included. Shipping calculated at checkout.” under the price. The $14.90 flat fee and the 5-day, credit-only returns are on separate policy pages.',
      after: 'Flat fee and delivery windows beside the CTA, the credit/size-swap policy below it, and the fee in the price note.',
      why: 'A small, known flat fee is reassuring; an unknown one triggers abandonment at checkout. A strict 5-day window must be clear before purchase.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button; 44% don’t show the return policy on the PDP.',
    },
    {
      area: 'Primary CTA',
      before: 'An outlined, low-contrast “ADD TO CART” button sits above a solid purple “Buy with Shop” button that dominates the buy box.',
      after: 'One solid, brand-coloured “Add to bag” with the live price; express checkout moves to the cart.',
      why: 'The store’s own add-to-bag should be the most prominent action on the page.',
    },
    {
      area: 'Size guidance',
      before: '“XS= 6 -8, S = 10-12, M= 12-14, L = 14-16” in the description text; AU 12 appears in both S and M with no tie-breaker and no measurements.',
      after: 'A size table with waist and hip ranges and a clear “AU 12: choose S or M” rule, plus the model’s size.',
      why: 'Overlapping sizes without guidance cause wrong-size orders, and returns here only earn credit, so shoppers hesitate.',
    },
    {
      area: 'Description',
      before: 'One text block under bold headings (Description, Size and Fit, Composition and Care, What to wear it with), with typos such as “wash.. delicate cycle..”.',
      after: 'Highlights in the buy box, benefit cards, a composition & care table and a styling story linked to a “complete the look” bundle.',
      why: 'Scannable content gets read on mobile; the styling pairs become a cross-sell instead of plain text.',
    },
    {
      area: 'Social proof',
      before: 'No reviews or customer photos anywhere on the PDP.',
      after: 'Reviews that mention size and height, plus a photo wall of KloTH’s own styled looks, ready to swap in tagged customer photos.',
      why: 'A $198 pair of linen pants is a considered purchase; peer proof on fit and softness closes the gap.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none.',
    },
  ],
};

export default kloth;

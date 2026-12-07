import type { PdpRevamp } from '../types';

/**
 * LÜME, Cinnamon Almond Granola. Reference store file: other store files follow this shape.
 * Sources: /products/cinnamon-almond-granola-new(.json), /policies/shipping-policy, /policies/refund-policy,
 * nutrition panel (img-6). Captured 7 Dec 2026.
 */
const lume: PdpRevamp = {
  store: {
    slug: 'lume',
    name: 'LÜME',
    domain: 'eatlume.co',
    pdpUrl: 'https://eatlume.co/products/cinnamon-almond-granola-new',
    country: 'US',
    priority: 'Sedang',
    category: 'Granola fungsional',
    theme: 'Dawn 11.0.0',
    revenue: '$10M',
    auditNote: 'Font default Assistant; sudah ada section custom, angle lebih ke CRO daripada redesign total.',
  },
  strategy:
    'Already a strong PDP, so the work is CRO: fix the conflicting free-shipping and guarantee claims, lead with a clean packshot, make subscribe-and-save the default, and surface nutrition and the 418 reviews above the fold.',
  brand: {
    font: 'grotesk',
    colors: {
      bg: '#fff8f5',
      surface: '#ffffff',
      ink: '#1d1a1a',
      muted: '#5f5452',
      line: '#f0dcd6',
      accent: '#c2417a',
      cta: '#1d1a1a',
      ctaInk: '#ffffff',
    },
    radius: 'round',
    wordmark: 'LÜME',
    wordmarkStyle: 'caps',
    art: { direction: 'pop', deep: '#6e1c44', deepInk: '#fff8f5', tint: '#fbe6ea' },
    announcement: { text: 'Free U.S. shipping on orders over $75 · Subscribe & save 15%', verified: true, source: '/policies/shipping-policy + PDP' },
    nav: ['Shop granola', 'Bundles', 'Learn', 'Join & save 15%'],
  },
  product: {
    collection: 'Granola',
    title: 'Cinnamon Almond Granola',
    subtitle: 'Glow granola infused with biotin · 9 oz bag',
    vendor: 'LÜME',
    currency: 'USD',
    images: [
      { n: 5, alt: 'LÜME Cinnamon Almond Glow Granola 9 oz pink pouch held in a hand, front of pack', role: 'scale' },
      { n: 1, alt: 'Cinnamon almond granola served over yogurt with berries next to the pouch', role: 'lifestyle' },
      { n: 2, alt: 'Close-up of granola clusters with almonds spilling from the open pouch', role: 'detail' },
      { n: 3, alt: 'Ingredients on slate: Ceylon cinnamon, vanilla bean, oats, almonds and dates', role: 'contents' },
      { n: 4, alt: 'LÜME granola pouch on pink satin with melon and a bowl of granola', role: 'lifestyle' },
      { n: 6, alt: 'Nutrition facts: 140 calories per 1 oz serving, 3 g protein, 4 g sugar, 430% DV biotin', role: 'back' },
    ],
    siblings: {
      label: 'Flavour',
      items: [
        { name: 'Pumpkin Spice', image: 101, url: 'https://eatlume.co/products/pumpkin-spice-granola-limited-release', tag: 'Limited' },
        { name: 'Cinnamon Almond', image: 1, current: true },
        { name: 'Cacao Almond', image: 102, url: 'https://eatlume.co/products/cacao-almond-granola-new' },
        { name: 'Lavender Vanilla', image: 103, url: 'https://eatlume.co/products/lavender-vanilla-granola-new' },
        { name: 'Variety 3‑pack', image: 104, url: 'https://eatlume.co/products/variety-3-pack-new', note: '3 bags' },
      ],
    },
    options: [
      {
        name: 'Size',
        display: 'card',
        values: [
          { label: '1-Pack', note: '1 bag' },
          { label: '6-Pack', note: '6 bags', badge: 'Most popular' },
          { label: '8-Pack', note: 'Ships free' },
        ],
      },
    ],
    variants: [
      { options: ['1-Pack'], price: 12.99, available: true },
      { options: ['6-Pack'], price: 77, available: true },
      { options: ['8-Pack'], price: 100, available: true },
    ],
    rating: { average: 5.0, count: 418, source: 'eatlume.co' },
    highlights: ['No seed oils, zero refined sugar', 'Glyphosate residue-free oats', 'Biotin-infused: 430% DV per serving', 'Gluten free, vegan, small batch'],
    summary:
      'Our classic granola, elevated. Ceylon cinnamon, vanilla bean and a hint of dates give a warm aroma, subtle sweetness and a delicate crunch.',
    badges: ['Best seller', 'Gluten free · Vegan'],
    priceNote: { text: '9 oz bag · $1.44/oz · 9 servings', verified: true, source: 'PDP + nutrition panel' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    eta: { min: 4, max: 8, verified: true },
    express: { label: 'Shop Pay', verified: false },
    purchaseModes: [
      { id: 'sub', label: 'Subscribe & save 15%', discount: 0.15, badge: 'Best price', detail: 'Delivered every 2 months. Swap flavours, skip or cancel anytime.' },
      { id: 'once', label: 'One-time purchase' },
    ],
    quantity: true,
    delivery: { text: 'Packed fresh in small batches, ships in 1–3 business days via USPS Ground; most U.S. orders arrive in 3–5 business days.', verified: true, source: '/policies/shipping-policy' },
    returns: { text: 'Damaged or defective on arrival? Email a photo and we’ll send a replacement.', verified: true, source: '/policies/refund-policy' },
    guarantee: { text: 'Love it or we’ll make it right: if your granola arrives less than perfect, we replace it.', verified: false },
    trust: [
      { icon: 'leaf', label: 'Organic ingredients', verified: true },
      { icon: 'heart', label: 'Handmade in San Diego', verified: true },
      { icon: 'lock', label: 'Secure checkout', verified: true },
      { icon: 'refresh', label: 'Skip or cancel anytime', verified: true },
    ],
    freeShippingOver: 75,
  },
  modules: [
    {
      kind: 'benefits',
      title: 'A breakfast upgrade, without the junk',
      items: [
        { icon: 'leaf', title: 'Clean ingredients', body: 'No seed oils, no “natural flavors”, zero refined sugar and glyphosate residue-free oats.' },
        { icon: 'sparkle', title: 'Glow from within', body: 'Infused with biotin: 129 mcg per serving, 430% of your daily value.' },
        { icon: 'flame', title: 'Real flavour', body: 'Ceylon cinnamon, vanilla bean and dates instead of syrups, for warmth and a delicate crunch.' },
        { icon: 'heart', title: 'Small batch', body: 'Handmade in San Diego and packed fresh in small batches.' },
      ],
    },
    {
      kind: 'stats',
      items: [
        { value: '140', label: 'calories per 1 oz serving', verified: true },
        { value: '4 g', label: 'sugar per serving', verified: true },
        { value: '3 g', label: 'fibre per serving', verified: true },
        { value: '430%', label: 'daily value of biotin', verified: true },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Ways to eat',
      title: 'Bowl, milk or straight from the bag',
      body: 'Top a yogurt bowl with berries, pour it over cold milk, or keep a bag in your desk drawer. One bag holds 9 servings of 1 oz (about ¼ cup).\n\nSubscribers get a fresh bag every two months at 15% off, and can swap flavours whenever they like.',
      image: 1,
      imageAlt: 'Granola served over yogurt with fresh berries',
    },
    {
      kind: 'specs',
      title: 'Ingredients & nutrition',
      groups: [
        {
          name: 'Nutrition (per 1 oz / 28 g serving)',
          rows: [
            ['Calories', '140'],
            ['Total fat', '7 g (9% DV)'],
            ['Total carbohydrate', '16 g (6% DV)'],
            ['Dietary fibre', '3 g (11% DV)'],
            ['Total sugars', '4 g (incl. 4 g added)'],
            ['Protein', '3 g'],
            ['Biotin', '129 mcg (430% DV)'],
          ],
        },
        {
          name: 'Good to know',
          rows: [
            ['Net weight', '9 oz (255 g), 9 servings'],
            ['Diet', 'Gluten free · vegan · plant based'],
            ['Free from', 'Seed oils, refined sugar, “natural flavors”'],
            ['Made in', 'San Diego, California (small batch)'],
          ],
        },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Build your granola ritual',
      mode: 'bundle',
      note: 'Bundles lift order value and help more orders reach the $75 free-shipping threshold.',
      items: [
        { title: 'Pumpkin Spice Granola', price: 12.99, detail: 'Limited release', image: 101, url: 'https://eatlume.co/products/pumpkin-spice-granola-limited-release' },
        { title: 'Cacao Almond Granola', price: 12.99, detail: 'FIT · energy + focus', image: 102, url: 'https://eatlume.co/products/cacao-almond-granola-new' },
        { title: 'Lavender Vanilla Granola', price: 12.99, detail: 'GLOW · hair + skin', image: 103, url: 'https://eatlume.co/products/lavender-vanilla-granola-new' },
        { title: 'Variety 3 Pack', price: 38.99, detail: 'Lavender vanilla, cacao almond, cinnamon almond', image: 104, url: 'https://eatlume.co/products/variety-3-pack-new' },
      ],
    },
    {
      kind: 'reviews',
      title: 'Loved by 418 granola fans',
      samples: [
        { title: 'Finally a granola without seed oils', body: 'The cinnamon is warm without being sweet, and the clusters stay crunchy in milk.', name: 'Sample reviewer', meta: 'Subscriber', rating: 5 },
        { title: 'My morning yogurt bowl staple', body: 'I put it on yogurt with berries every morning. The 6-pack lasts us about six weeks.', name: 'Sample reviewer', meta: '6-Pack', rating: 5 },
        { title: 'Great snack straight from the bag', body: 'Not too sweet, very clean ingredient list, and the pouch reseals well.', name: 'Sample reviewer', meta: '1-Pack', rating: 5 },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you order',
      items: [
        { q: 'How does subscribe & save work?', a: 'You save 15% on every order and get a fresh delivery every 2 months by default (also 2 weeks, 1, 3 or 6 months). Swap flavours, pause, skip or cancel anytime, with a reminder before each shipment.' },
        { q: 'When will my order ship?', a: 'Orders are packed fresh and processed within 1–3 business days, then ship USPS Ground. Most U.S. orders arrive within 3–5 business days after shipping.' },
        { q: 'Do you offer free shipping?', a: 'Yes. U.S. orders over $75 ship free. The 6-Pack and 8-Pack qualify on their own.' },
        { q: 'Can I return granola?', a: 'Because it’s food, we can’t accept returns or exchanges. If an order arrives damaged or defective, email support with a photo and we’ll replace it.' },
        { q: 'Is it gluten free and vegan?', a: 'Yes. It’s gluten free, vegan and plant based, with glyphosate residue-free oats and no refined sugar.' },
      ],
    },
    { kind: 'cta', title: 'Start your glow ritual', body: 'Subscribe and save 15% on every bag. Skip, swap or cancel anytime.', label: 'Choose your pack' },
  ],
  signature: {
    kind: 'nutrition',
    eyebrow: 'Nutrition facts',
    title: 'What’s in every ounce',
    body: 'Set straight from the panel on the back of the bag.',
    serving: '1 oz (28 g) · 9 servings per bag',
    rows: [
      { label: 'Calories', value: '140', bold: true },
      { label: 'Total fat', value: '7 g', dv: '9%', bold: true },
      { label: 'Total carbohydrate', value: '16 g', dv: '6%', bold: true },
      { label: 'Dietary fibre', value: '3 g', dv: '11%', indent: true },
      { label: 'Total sugars', value: '4 g', indent: true },
      { label: 'Includes added sugars', value: '4 g', indent: true },
      { label: 'Protein', value: '3 g', bold: true },
      { label: 'Biotin', value: '129 mcg', dv: '430%' },
    ],
    footnote: 'From the LÜME nutrition panel on the bag. % Daily Value is based on a 2,000 calorie diet.',
    image: 6,
  },
  changes: [
    {
      area: 'Free-shipping message',
      before: 'The announcement bar says “FREE Shipping Over $65”, the cart says “$65 away from free shipping”, and the shipping policy says $75.',
      after: 'One threshold everywhere ($75 per the policy), plus a live progress bar in the buy box that updates with quantity.',
      why: 'A promise that changes at checkout causes cart abandonment and support tickets. A progress bar nudges shoppers to the 6-Pack.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button (via grip.tools).',
    },
    {
      area: 'Guarantee vs refund policy',
      before: 'The PDP promises “Love it or your money back”, but the refund policy says no returns or exchanges.',
      after: 'A single, accurate risk-reversal line (flagged for the client to confirm), with the real damage/replacement policy next to the CTA.',
      why: 'Contradictory promises erode trust exactly where it matters, next to the CTA. Stating the return policy on the PDP is a buy-box must-have.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page (via grip.tools).',
    },
    {
      area: 'Purchase type',
      before: 'One-time purchase is selected by default; subscribe & save sits below as an alternative.',
      after: 'Subscribe & save 15% is the default card with its benefits inline; one-time stays one tap away.',
      why: 'Default effects are strong. Making the subscription default raises subscription take-rate and LTV without hiding the one-time option.',
    },
    {
      area: 'Main image',
      before: 'The first image is a busy lifestyle shot (glassware, fruit, pouch) that shrinks to a thumbnail on mobile.',
      after: 'The first image is a clean front-of-pack in hand (product + scale), followed by serve, texture, ingredients, lifestyle and nutrition panel.',
      why: 'The first image carries the most weight; it must answer “what is it” at thumbnail size.',
      evidence: 'grip.tools: lead with the most important answer; 37% of sites lack in-scale images.',
    },
    {
      area: 'Price context',
      before: 'Price only, no unit price; pack sizes show perks (“Free shipping”, “+1 free bag”) but not the price.',
      after: 'Unit price ($1.44/oz) and servings under the price; pack cards with a “Most popular” anchor; CTA repeats the live total.',
      why: 'Unit price makes multipacks feel like a deal and answers value questions before they become objections.',
      evidence: 'Baymard: 81% of sites omit unit price for items sold in varying quantities.',
    },
    {
      area: 'Nutrition & ingredients',
      before: 'The nutrition panel is only an image at the end of the gallery; ingredients sit in collapsed tabs.',
      after: 'Key numbers as stat tiles (140 cal, 4 g sugar, 430% DV biotin) and a readable nutrition table.',
      why: 'Health-led buyers check sugar and protein first. Text is readable, accessible and indexable, unlike text inside an image.',
    },
    {
      area: 'Mobile buy flow',
      before: 'The add-to-cart button scrolls away; long page with repeated marquee rows.',
      after: 'A sticky buy bar appears once the main CTA leaves the screen; the duplicated marquee is replaced by benefit cards.',
      why: 'Keeps the primary action one tap away on a long page without adding clutter.',
    },
    {
      area: 'Cross-sell',
      before: 'Other flavours appear as large image tiles that navigate away from the page.',
      after: 'A “build your ritual” row below the fold with the real flavours (Pumpkin Spice, Cacao Almond, Lavender Vanilla at $12.99) and the $38.99 Variety 3 Pack, which helps more orders reach the free-shipping threshold.',
      why: 'Keeps shoppers on the page while raising AOV toward the $75 threshold.',
    },
  ],
};

export default lume;

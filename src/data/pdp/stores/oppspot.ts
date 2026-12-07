import type { PdpRevamp } from '../types';

/**
 * OppSpot, Armani Exchange Logo-Embellished Hooded Top (pre-loved, one of one, sold out at capture).
 * Sources: /products/armani-exchange-size-small-logo-embellished-top(.json) (tags incl. used_(good)), live PDP text +
 * JSON-LD (OutOfStock, AUD), /policies/refund-policy (shipping policy page is empty), before-* screenshots.
 * Captured 7 Dec 2026.
 */
const oppspot: PdpRevamp = {
  store: {
    slug: 'oppspot',
    name: 'OppSpot',
    domain: 'oppspot.com.au',
    pdpUrl: 'https://oppspot.com.au/products/armani-exchange-size-small-logo-embellished-top',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Fashion designer secondhand',
    theme: 'Dawn 7.0.1',
    auditNote: 'Slideshow hero kosong/tidak termuat saat dicek. Dawn 2022 tanpa kustomisasi berarti.',
  },
  strategy:
    'For one-of-one pieces the page must close the deal fast: condition, size and measurements up front, buyer protection beside the CTA, and a useful next step when the piece has already sold.',
  brand: {
    font: 'athletic',
    colors: {
      bg: '#f4f3ee',
      surface: '#ffffff',
      ink: '#111111',
      muted: '#55554f',
      line: '#e2e0d6',
      accent: '#2f7d32',
      cta: '#111111',
      ctaInk: '#c8f169',
    },
    radius: 'round',
    wordmark: 'OPP·SPOT',
    wordmarkStyle: 'condensed',
    announcement: { text: 'Extra 20% off at checkout · Every piece is one of one', verified: false },
    nav: ['New (to us)', 'Designer', 'Women’s', 'Sell'],
  },
  product: {
    collection: 'Designer tops',
    title: 'Armani Exchange Logo Hooded Top',
    subtitle: 'Pre-loved · Label size Small · Red logo knit with glitter',
    vendor: 'Armani Exchange',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Armani Exchange red and black logo knit hooded top on a dress form, front view', role: 'packshot' },
      { n: 5, alt: 'Macro of the knit: all-over Armani Exchange logo jacquard with glitter threads', role: 'detail' },
      { n: 4, alt: 'Close-up of the scoop neckline, ribbed trim and attached hood edge', role: 'detail' },
      { recommend: 'Flat lay with a tape measure across pit-to-pit and full length', role: 'scale' },
      { n: 2, alt: 'Three-quarter view of the top on a dress form showing the fitted shape and long sleeves', role: 'lifestyle' },
      { n: 3, alt: 'Side view showing the hood and sleeve length', role: 'back' },
      { recommend: 'Label close-up: brand, size and fibre-content tags', role: 'detail' },
    ],
    options: [{ name: 'Size', display: 'chip', values: [{ label: 'Small', note: 'Label size' }] }],
    variants: [{ options: ['Small'], price: 16, available: false }],
    highlights: [
      'Graded Good: pre-loved, checked before listing',
      'Stretchy knit jersey with hints of glitter',
      'All-over Armani Exchange logo, attached hood',
    ],
    summary:
      'Logo lovers will fall hard for this one: a stretchy knit jersey hooded top, emblazoned with the Armani Exchange logo throughout and finished with hints of glitter.',
    badges: ['One of one', 'Designer'],
    priceNote: { text: 'Plus an extra 20% off at checkout (about $12.80)', verified: true, source: 'PDP description: “Enjoy 20% off at checkout!”' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    secondaryCta: {
      label: 'Alert me to new Armani Exchange pieces',
      note: 'This piece has sold. We’ll email you when the next one in your size is listed.',
    },
    delivery: { text: 'Tracked shipping Australia-wide, dispatched within 2 business days.', verified: false },
    returns: {
      text: 'Not as described, faulty, counterfeit or didn’t arrive? Report it within 30 days of purchase for a full refund under OppSpot Buyer Protection.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: {
      text: 'OppSpot Buyer Protection covers purchases paid through OppSpot Payments (Stripe).',
      verified: true,
      source: '/policies/refund-policy',
    },
    trust: [
      { icon: 'shield', label: 'Buyer Protection, 30 days', verified: true },
      { icon: 'badge-check', label: 'Condition graded: Good', verified: true },
      { icon: 'leaf', label: 'Pre-loved, one of one', verified: true },
      { icon: 'lock', label: 'Secure Stripe checkout', verified: true },
    ],
    urgency: {
      text: 'One of one: each pre-loved piece sells once. This one has already found a new home.',
      verified: true,
      source: 'Single variant + used_(good) tag + “Sold out” on PDP',
    },
  },
  modules: [
    {
      kind: 'condition',
      title: 'Condition, size and fabric at a glance',
      grade: 'Good',
      gradeScale: ['New with tags', 'Excellent', 'Very good', 'Good', 'Fair'],
      items: [
        { label: 'Brand', value: 'Armani Exchange' },
        { label: 'Label size', value: 'Small' },
        { label: 'Fabric', value: 'Stretchy knit jersey with glitter threads' },
        { label: 'Style', value: 'Scoop-neck long-sleeve top with attached hood' },
        { label: 'Measurements', value: 'To add: pit-to-pit, length and sleeve in cm' },
        { label: 'Flaws', value: 'To add: list any marks or wear, with a photo' },
      ],
      note: {
        text: 'Grade “Good” comes from the listing data. The five-step scale shown is proposed: confirm OppSpot’s own grading words.',
        verified: false,
      },
    },
    {
      kind: 'benefits',
      title: 'Why buy pre-loved designer',
      items: [
        { icon: 'bag', title: 'Designer for less', body: 'Armani Exchange at a fraction of retail, with an extra 20% off at checkout.' },
        { icon: 'leaf', title: 'Circular fashion', body: 'Every pre-loved purchase keeps a good garment in use and out of landfill.' },
        { icon: 'sparkle', title: 'One of one', body: 'No restocks and no duplicates. When it’s yours, nobody else has it.' },
        { icon: 'shield', title: 'Protected checkout', body: 'Pay with OppSpot Payments and you’re covered if an item is not as described.' },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'How buying on OppSpot works',
      intro: 'OppSpot is a marketplace: some pieces are listed by OppSpot itself, others by independent sellers and charities.',
      items: [
        { title: 'Check the details', body: 'Read the condition, label size and measurements, and ask the seller anything before you buy.' },
        { title: 'Pay with OppSpot Payments', body: 'Checkout via Stripe keeps you eligible for Buyer Protection.' },
        { title: 'Tracked delivery', body: 'Your piece ships with a tracking code, the only accepted proof of delivery.' },
        { title: '30 days to report an issue', body: 'Not as described, faulty, counterfeit or didn’t arrive? Email getintouch@oppspot.com.au within 30 days.' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Similar pieces, still available',
      mode: 'addons',
      note: 'Proposed: rank by same brand and size first. Today’s “You may also like” mixes in men’s shirts.',
      items: [
        { title: 'Armani Exchange Army-Green Jacket', price: 39, detail: 'Size XS' },
        { title: 'Manning Cartell Cream Top', price: 17, detail: 'Size 12 · was $34' },
        { title: 'Aramar Italian Collezione Printed Shirt', price: 39, detail: 'Men’s size S · vintage' },
      ],
    },
    {
      kind: 'reviews',
      title: 'What OppSpot shoppers say',
      samples: [
        { title: 'Exactly as described', body: 'Condition matched the listing and it arrived tracked within the week.', name: 'Sample reviewer', meta: 'Designer tops', rating: 5 },
        { title: 'Measurements saved me', body: 'Label sizes vary so much between brands; having pit-to-pit listed meant it fit first time.', name: 'Sample reviewer', meta: 'Women’s', rating: 5 },
        { title: 'Great find', body: 'Logo knit in great shape for the price, and the extra 20% off was a nice surprise.', name: 'Sample reviewer', meta: 'Armani Exchange', rating: 4 },
      ],
    },
    {
      kind: 'faq',
      title: 'Questions about pre-loved',
      items: [
        { q: 'What does “Good” condition mean?', a: 'It has been worn and shows some signs of use. Any specific marks are listed and photographed in the condition section. (Proposed wording: confirm against OppSpot’s grading guide.)' },
        { q: 'How does Armani Exchange Small fit?', a: 'Label sizes vary by brand and era. Compare the listed measurements with a top you already own rather than relying on the label alone.' },
        { q: 'Can I return it if it doesn’t fit?', a: 'Each seller sets their own returns policy, so check it before you buy. If an item is not as described, faulty, counterfeit or doesn’t arrive, report it within 30 days for Buyer Protection.' },
        { q: 'Will it come back in stock?', a: 'No. Every listing is a single pre-loved piece. Set an alert for the brand to hear when similar items are listed.' },
        { q: 'Where is the 20% discount applied?', a: 'The listing states 20% off at checkout, so the discount shows in your order total before you pay.' },
      ],
    },
    {
      kind: 'cta',
      title: 'Got designer pieces you don’t wear?',
      body: 'List them on OppSpot and give them a second life with someone who will.',
      label: 'Sell with OppSpot',
    },
  ],
  changes: [
    {
      area: 'Condition & measurements',
      before: 'Condition, label size, measurements, fibre content, care and return policy are six collapsed accordions under the description; none of the answers is visible without clicking.',
      after: 'A condition card with the grade, label size, fabric and measurements, plus “Graded Good” as a highlight in the buy box.',
      why: 'For secondhand, condition and measurements are the purchase decision. Hiding them behind clicks adds friction to every visit.',
      evidence: 'Baymard via grip.tools: 51% of sites are mediocre or worse on PDP UX; mobile is worse (62% vs 52%).',
    },
    {
      area: 'Sold-out state',
      before: 'A grey disabled “Sold out” button with no next step; “You may also like” mixes in men’s shirts for a women’s top.',
      after: 'A brand alert as the secondary CTA and a “similar pieces” row ranked by brand and size.',
      why: 'One-off items sell out constantly, so sold-out pages get a large share of traffic. Capturing the email and redirecting to look-alikes recovers that demand.',
    },
    {
      area: 'Title',
      before: 'The H1 is an all-caps keyword string, “ARMANI EXCHANGE SIZE SMALL LOGO-EMBELLISHED TOP”, set in a condensed display font.',
      after: 'Brand + item as the title, with “Pre-loved · Label size Small” as the subtitle and the size as a single chip.',
      why: 'A clean title scans faster; the size shown as a chip tells shoppers at a glance it’s the only size available.',
    },
    {
      area: 'Price context',
      before: '“Enjoy 20% off at checkout!” is the first line of the description, below the disabled button and away from the $16.00 price.',
      after: 'A price note directly under the price: “Plus an extra 20% off at checkout (about $12.80)”.',
      why: 'Shoppers judge value at the price. A discount they only discover in the copy doesn’t influence the decision.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button (via grip.tools).',
    },
    {
      area: 'Trust & protection',
      before: 'Buyer Protection (30 days, full refund if not as described) is explained only in the refund policy; the PDP shows no trust signals beside the CTA.',
      after: 'Protection as the returns line beside the CTA, plus a trust row: Buyer Protection, condition grade, one of one, secure Stripe checkout.',
      why: 'Marketplace buyers worry about fakes and misdescribed items more than any other shopper. The protection is real, so it belongs at the CTA.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Delivery information',
      before: 'The shipping policy page is empty (heading only) and the PDP says nothing about delivery cost or time.',
      after: 'A delivery line beside the CTA (proposed wording, flagged for OppSpot to confirm).',
      why: 'Unknown shipping cost is a top reason for cart abandonment. Even a range removes the surprise.',
      evidence: '2019 JMR study: each business day cut from delivery time raised online sales 1.45%.',
    },
    {
      area: 'Gallery',
      before: 'Five photos, all on a dress form (front, ¾, side, neckline, fabric). No label shot, no measurement shot, no on-body image.',
      after: 'Front first, then fabric and neckline detail, plus recommended slots for a measured flat lay and a label/fibre-tag close-up.',
      why: 'A tape-measure shot answers fit for a garment with no size exchange; a label shot proves authenticity and size.',
      evidence: 'Baymard: 37% of sites lack in-scale images; 23% lack on-model images for wearables.',
    },
    {
      area: 'Brand & theme',
      before: 'Dawn 7.0.1 (2022) with almost no customisation; the homepage slideshow loaded empty when checked. The PDP has no OppSpot story or seller prompt.',
      after: 'OppSpot’s condensed type, lime-on-black CTA and a closing “Sell with OppSpot” block that feeds supply.',
      why: 'A marketplace needs sellers as much as buyers; every PDP visit is a chance to recruit one.',
    },
  ],
};

export default oppspot;

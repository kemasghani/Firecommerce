import type { OptionValue, PdpRevamp, Variant } from '../types';

/**
 * Glass Slipper Formals, ASHLEYlauren 11236 strapless beaded sequin prom gown.
 * Sources: /products/ashleylauren-11236-prom-dress-fitted-v-neck-slit-beaded-sequins(.json) (72 colours, sizes 00–16,
 * every variant $598; the JSON lists 250 of the variants, the PDP offers every size in every colour), PDP text
 * (Shop Pay 0% APR line, pickup at the Lake City store, "No reviews yet", "You may also like" row, footer
 * "Family Owned & Operated Since 2011"), /policies/shipping-policy, /policies/refund-policy. Captured 7 Dec 2026.
 */
const PRICE = 598;
const sizes = ['00', '0', '2', '4', '6', '8', '10', '12', '14', '16'];

/** 12 featured colourways (labels exactly as on the PDP); the 7 with a downloaded photo link to it. */
const colours: OptionValue[] = [
  { label: 'Jade', swatch: '#1f8a78', image: 2 },
  { label: 'Periwinkle', swatch: '#8b8fe3', image: 4 },
  { label: 'Black', swatch: '#1b1b1f', image: 1 },
  { label: 'Lilac', swatch: '#b79ad9', image: 6 },
  { label: 'Candy Pink', swatch: '#f4a3c8', image: 5 },
  { label: 'Multi/Ivory', swatch: 'linear-gradient(135deg, #f6f1e7 0 50%, #9fd3e6 50% 100%)', image: 3 },
  { label: 'Gold', swatch: '#c9a24a', image: 7 },
  { label: 'AB Pink', swatch: 'linear-gradient(135deg, #f7c6da, #d9c8f2)' },
  { label: 'Emerald', swatch: '#0f6b4a' },
  { label: 'Red', swatch: '#b3122e' },
  { label: 'Royal', swatch: '#2747b3' },
  { label: 'Blush', swatch: '#f0c6bd' },
];

/** Every featured colour in every size, all $598; Jade / 4 first so it is the pre-selected variant. */
const variants: Variant[] = colours
  .flatMap((c) => sizes.map((s): Variant => ({ options: [c.label, s], price: PRICE, available: true })))
  .sort((a, b) => Number(b.options[0] === 'Jade' && b.options[1] === '4') - Number(a.options[0] === 'Jade' && a.options[1] === '4'));

const glassSlipper: PdpRevamp = {
  store: {
    slug: 'glass-slipper',
    name: 'Glass Slipper Formals',
    domain: 'glassslipperformals.com',
    pdpUrl: 'https://glassslipperformals.com/products/ashleylauren-11236-prom-dress-fitted-v-neck-slit-beaded-sequins',
    country: 'US (Florida)',
    priority: 'Tinggi',
    category: 'Gaun prom & bridal',
    theme: 'Dawn 15.4.1',
    revenue: '$4.1M',
    auditNote:
      'Font default Dawn (Assistant). Homepage dibuka paragraf instruksi CS yang panjang, lalu grid produk standar; tidak ada hero yang menjual.',
  },
  strategy:
    'Make a final-sale prom gown feel safe to buy: colour swatches linked to on-model photos, size help and wear-date timing beside one clear CTA, and the final-sale terms stated up front instead of in a policy page.',
  brand: {
    font: 'editorial',
    colors: {
      bg: '#fdf7f8',
      surface: '#ffffff',
      ink: '#231a22',
      muted: '#66565f',
      line: '#f0dfe4',
      accent: '#b0457a',
      cta: '#8e2c5f',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'Glass Slipper Formals',
    wordmarkStyle: 'serif',
    art: { direction: 'couture', deep: '#4a1733', deepInk: '#fdf7f8', tint: '#f6e9ee' },
    announcement: { text: 'We confirm timing before your gown ships · Tell us your wear date', verified: true, source: '/policies/shipping-policy' },
    nav: ['Prom', 'Pageant', 'Bridal & evening', 'Designers'],
  },
  product: {
    collection: 'Prom dresses',
    title: 'ASHLEYlauren 11236',
    subtitle: 'Strapless beaded sequin gown with sweetheart bustier and slit',
    vendor: 'ASHLEYlauren',
    currency: 'USD',
    images: [
      { n: 2, alt: 'Model wearing the ASHLEYlauren 11236 gown in Jade, full-length front view on a terrace', role: 'packshot' },
      { n: 4, alt: 'ASHLEYlauren 11236 in Periwinkle, full-length front view showing the sequin pattern and left-leg slit', role: 'lifestyle' },
      { n: 1, alt: 'ASHLEYlauren 11236 in Black on a stone staircase, showing the slit and sweeping train', role: 'lifestyle' },
      { n: 6, alt: 'ASHLEYlauren 11236 in Lilac, front view with the plunging sweetheart bustier', role: 'lifestyle' },
      { n: 5, alt: 'ASHLEYlauren 11236 in Candy Pink, front view in a garden', role: 'lifestyle' },
      { n: 3, alt: 'ASHLEYlauren 11236 in Multi/Ivory with pale blue sequin stripes, front view', role: 'lifestyle' },
      { n: 7, alt: 'Model reclining on a leather sofa in the Gold ASHLEYlauren 11236, showing the beaded bodice detail', role: 'detail' },
      { n: 11, alt: 'Close-up of the ASHLEYlauren 11236 in Silver Nude: hand-placed sequin stripes on the plunging sweetheart bustier', role: 'detail' },
    ],
    options: [
      { name: 'Color', display: 'swatch', values: colours },
      { name: 'Size', display: 'chip', values: sizes.map((label) => ({ label })) },
    ],
    variants,
    highlights: [
      'Hand-beaded floral sequins from bustier to hem',
      'Strapless sweetheart bustier, fitted to the knee',
      'Left-leg slit for movement on the dance floor',
      '72 colourways in sizes 00–16, one price',
    ],
    summary:
      'Floral sequins trace the sweetheart bustier and continue down the skirt of this hand-beaded strapless gown. A slit on the left adds movement.',
    badges: ['Hand-beaded', 'Prom & pageant'],
    priceNote: { text: 'Same price in all 72 colourways and every size from 00 to 16', verified: true, source: 'Product JSON (all variants $598)' },
  },
  buyBox: {
    ctaLabel: 'Add to bag',
    secondaryCta: { label: 'Ask a stylist about sizing', note: 'Call or text 352-339-0243 before you order' },
    quantity: false,
    eta: { min: 2, max: 7, verified: true },
    express: { label: 'Shop Pay', verified: true },
    instalments: { provider: 'Shop Pay', count: 4, verified: false },
    delivery: {
      text: 'Share your wear date and we check stock and timing first. Once shipped: 2–5 business days from our Lake City store, 3–7 from the designer’s warehouse. Free pickup in Lake City, usually ready in 24 hours.',
      verified: true,
      source: '/policies/shipping-policy + PDP pickup notice',
    },
    returns: {
      text: 'All sales are final: no returns or exchanges for fit or change of mind, so check the size guide or ask us first.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: {
      text: 'If we ship the wrong style, size or colour, we correct the order or refund it.',
      verified: true,
      source: '/policies/refund-policy (Order accuracy)',
    },
    trust: [
      { icon: 'heart', label: 'Family-owned since 2011', verified: true },
      { icon: 'calendar', label: 'Wear-date check', verified: true },
      { icon: 'home', label: 'Pickup in Lake City, FL', verified: true },
      { icon: 'credit-card', label: '0% APR with Shop Pay', verified: true },
    ],
  },
  modules: [
    {
      kind: 'benefits',
      title: 'Made to catch the light',
      items: [
        { icon: 'sparkle', title: 'Hand-beaded sequins', body: 'A floral sequin motif traces the bustier and runs the length of the skirt, catching light from every angle.' },
        { icon: 'scissors', title: 'Sculpted fit', body: 'A strapless sweetheart bustier with a plunging V and a fitted line that flares into a soft train.' },
        { icon: 'zap', title: 'Made to move', body: 'The left-leg slit gives you room to walk, dance and pose without lifting the hem.' },
        { icon: 'star', title: 'For the big nights', body: 'Prom, pageant, homecoming, receptions and black-tie evenings.' },
      ],
    },
    {
      kind: 'sizeGuide',
      title: 'ASHLEYlauren size guide',
      unit: 'inches',
      columns: ['US size', 'Bust', 'Waist', 'Hips'],
      rows: [
        ['00', '31', '23', '33½'],
        ['0', '32', '24', '34½'],
        ['2', '33', '25', '35½'],
        ['4', '34', '26', '36½'],
        ['6', '35', '27', '37½'],
        ['8', '36', '28', '38½'],
        ['10', '37', '29', '39½'],
        ['12', '38½', '30½', '41'],
        ['14', '40', '32', '42½'],
        ['16', '41½', '33½', '44'],
      ],
      fitNote:
        'Fitted bustier: choose by your largest measurement and plan on alterations for a perfect fit. Standard formalwear chart; confirm against the current ASHLEYlauren chart.',
      modelNote: { text: 'Model is 5′9″ and wears a size 2.', verified: false },
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'Ordering for your big night',
      intro: 'Because every sale is final, we help you get it right before you buy.',
      items: [
        { title: 'Tell us your wear date', body: 'Add it at checkout or text 352-339-0243. We check stock and the latest timing for your colour and size.' },
        { title: 'Get sizing help', body: 'Send your bust, waist and hip measurements and we compare them with the designer’s chart.' },
        { title: 'Ship or pick up', body: '2–5 business days from our Lake City store, 3–7 from the designer once shipped, or collect in store. Upgraded shipping is quoted on request.' },
        { title: 'Plan your alterations', body: 'Formalwear usually needs a hem or a nip at the waist; book your seamstress for after delivery.' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'How to style it',
      title: 'Let the sequins do the talking',
      body:
        'Keep jewellery simple: drop earrings and a bare neckline frame the sweetheart bustier. A strappy metallic sandal shows through the slit, and a sleek clutch keeps the line clean.\n\nPick your colour for the room: Jade and Emerald glow under warm lights, Periwinkle and Lilac photograph softly outdoors, and Black or Gold read classic for pageant stages.',
      image: 1,
      imageAlt: 'ASHLEYlauren 11236 in Black styled with strappy sandals',
    },
    {
      kind: 'reviews',
      title: 'Be the first to review 11236',
      samples: [
        { title: 'Felt like a pageant queen', body: 'The beading is even nicer in person. I took my usual size and only needed a hem.', name: 'Sample reviewer', meta: 'Prom · Jade · size 4', rating: 5 },
        { title: 'They checked my date first', body: 'I texted my prom date before ordering and they confirmed it would arrive in time. It did, with days to spare.', name: 'Sample reviewer', meta: 'Periwinkle · size 2', rating: 5 },
        { title: 'Heavy, sparkly, worth it', body: 'It has real weight from the sequins. The slit made dancing easy all night.', name: 'Sample reviewer', meta: 'Black · size 6', rating: 4 },
      ],
    },
    {
      kind: 'ugc',
      title: 'How the 11236 is worn',
      body: 'Styled by ASHLEYlauren in Emerald, Silver Nude, Chocolate and Electric Blue, next to the 12231. Tag us in yours and your prom photo could join them.',
      images: [8, 11, 9, 10, 102],
    },
    {
      kind: 'crossSell',
      title: 'More ASHLEYlauren gowns',
      mode: 'addons',
      note: 'More beaded ASHLEYlauren gowns from the store’s own “You may also like” row.',
      items: [
        { title: 'ASHLEYlauren 12218 Prom Dress', price: 698, detail: 'Swirl bead pattern, plunging neckline · Aqua/Ivory', image: 101, url: 'https://glassslipperformals.com/products/ashleylauren-12218-intricate-swirl-bead-pattern-gown' },
        { title: 'ASHLEYlauren 12231 Prom Dress', price: 758, detail: 'Strapless sweetheart, beaded swirls · Fuchsia', image: 102, url: 'https://glassslipperformals.com/products/ashleylauren-12231-fitted-prom-dress-strapless-sweetheart-neckline-intricate-beaded-swirl-patterns-prom-dress-pageant-formal-evening-gown' },
        { title: 'ASHLEYlauren 11238 Corset Evening Gown', price: 998, detail: 'Crystal-beaded corset, wrap skirt · Nude', image: 103, url: 'https://glassslipperformals.com/products/ashley-lauren-11238-corset-bustier-gown-with-wrap-skirt-evening-dress' },
        { title: 'ASHLEYlauren 12230 Prom Dress', price: 698, detail: 'Corset bodice, open back · shown in Royal', image: 104, url: 'https://glassslipperformals.com/products/ashleylauren-12230-long-prom-dress' },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you order',
      items: [
        { q: 'How do I choose my size?', a: 'Measure your bust, waist and hips and compare them with the size guide above, choosing by your largest measurement. Formalwear runs smaller than everyday sizes, and most gowns need a little tailoring. Not sure? Text us before ordering.' },
        { q: 'Will it arrive before my event?', a: 'Share your wear date when you order. We check stock and the latest timing first, and if a confirmed date can’t be met we contact you to discuss options or cancel and refund.' },
        { q: 'How long does delivery take?', a: 'Once shipped, 2–5 business days from our Lake City store or 3–7 business days from a designer warehouse. Upgraded shipping is available on request, quoted per item.' },
        { q: 'Can I return or exchange it?', a: 'No. All online and in-store sales are final, including for fit or event cancellation. If we ship the wrong style, size or colour, or the gown arrives damaged, contact us promptly with photos.' },
        { q: 'Can I see it in person?', a: 'Visit our boutique at 857 SW Main Blvd, Suite 115, Lake City, FL. Walk-ins are welcome; bridal appointments are recommended.' },
        { q: 'Is the colour exactly as shown?', a: 'We show colours as accurately as we can, but screens, lighting and dye lots vary, and minor differences are not considered defects.' },
      ],
    },
  ],
  signature: {
    kind: 'eventPlanner',
    eyebrow: 'Your prom countdown',
    title: 'Order by the right day',
    body: 'Enter your prom date. We count back the delivery window and two weeks for your seamstress, then confirm stock and timing for your colour and size before anything ships.',
    dateLabel: 'Prom date',
    leadDays: [2, 7],
    bufferDays: 14,
    bufferLabel: 'for hemming and alterations',
    source: {
      text: 'Once shipped: 2–5 business days from our Lake City store, 3–7 from a designer warehouse. Share your wear date and we confirm stock and timing first.',
      verified: true,
      source: '/policies/shipping-policy',
    },
  },
  changes: [
    {
      area: 'Colour picker',
      before: 'All 72 colours are text pills (no swatches) stacked under the size chips; on mobile they take roughly three screens before the Add to cart button appears.',
      after: '12 featured colours as visual swatches that switch the gallery to that colour, with all 72 colourways noted at one price; size chips stay on one row.',
      why: 'Colour is the first decision for a prom gown and it is visual. A wall of text pills hides the CTA and forces shoppers to guess what “Multi/Nude” looks like.',
      evidence: 'Baymard via grip.tools: mobile PDP UX is worse than desktop (62% vs 52% mediocre or worse).',
    },
    {
      area: 'Final sale & sizing',
      before: 'The refund policy says “ALL SALES ARE FINAL”, but the PDP never says so; the only size help is a small “Size Chart” link under the quantity, after the 72 colour pills.',
      after: 'Final-sale terms beside the CTA, an on-page size guide with a fit note, and “Ask a stylist about sizing” as the secondary action.',
      why: 'On a final-sale $598 gown, size anxiety is the main objection. Answering it on the page lowers abandonment and prevents “I didn’t know” disputes.',
      evidence: 'Baymard via grip.tools: 44% of sites don’t show the return policy on the PDP.',
    },
    {
      area: 'Delivery & wear date',
      before: '“Shipping calculated at checkout.” is the only delivery information; the wear-date check and 2–7 day delivery windows live only in the shipping policy.',
      after: 'Wear-date check, delivery windows and free Lake City pickup sit in the buy box, with a 4-step “ordering for your event” section below.',
      why: 'Prom shoppers buy against a fixed date. Showing that the store checks timing removes the biggest reason to wait or shop elsewhere.',
      evidence: '2019 JMR study: each business day cut from delivery time raised online sales 1.45%.',
    },
    {
      area: 'CTA hierarchy',
      before: '“Add to cart” is an outlined button, while a filled purple “Buy with Shop” button below it is the most prominent action on the page.',
      after: 'One filled, on-brand “Add to bag” CTA; Shop Pay appears as an instalment line under the price.',
      why: 'The primary action should belong to the store’s checkout, with express pay as an option, not a competing button that skips upsells and wear-date notes.',
    },
    {
      area: 'Gallery',
      before: 'The gallery holds 227 images of every colour in one strip, opening on an AB Pink studio shot; choosing a colour does not narrow the photos.',
      after: 'An on-model full-length front shot first (eager-loaded), then one hero per featured colour (each swatch jumping to its photo) and a bodice close-up from the store’s own editorial set.',
      why: 'The first image carries the most weight; a curated per-colour set makes the selected colour obvious instead of buried among 227 thumbnails.',
      evidence: 'grip.tools: the first image carries the most weight and must not be lazy-loaded (LCP).',
    },
    {
      area: 'Shipping policy page',
      before: 'The live shipping policy opens with a leftover drafting note: “Your existing policy already covers most of this. Replace ‘Wear & Event Dates’ and ‘Estimated Delivery Times’ with the following…”.',
      after: 'Clean policy copy, with the key lines (wear date, delivery windows, pickup) summarised on the PDP so shoppers rarely need the policy page.',
      why: 'Visible drafting text on a policy page looks unfinished and undermines trust exactly when a cautious buyer goes to check terms.',
    },
    {
      area: 'Reviews',
      before: 'A “Customer Reviews: No reviews yet” box with a Write review button sits under the description.',
      after: 'A reviews section built for collection (prompt after the event) plus a “How the 11236 is worn” photo wall of the store’s own on-model shots, ready to swap for tagged prom photos.',
      why: 'Even a handful of reviews changes buying behaviour; real prom photos also show fit on different bodies.',
      evidence: 'Spiegel Research Center: a product with 5 reviews is 270% more likely to be bought than one with none. Baymard: 63% of sites don’t let shoppers browse customer images.',
    },
    {
      area: 'Description',
      before: 'A two-sentence description followed by the full list of 72 colours repeated as a paragraph of plain text.',
      after: 'Benefit cards (sequins, fit, slit, occasion) and a styling story that helps shoppers pick a colour for their event.',
      why: 'Shoppers need reasons and context, not a second copy of the option list.',
    },
    {
      area: 'Brand & type',
      before: 'Default Dawn with Assistant, a black-on-white layout and a “CLEARANCE EVENT LIVE! Shop Now!!!” bar on a full-price gown.',
      after: 'Playfair Display and DM Sans on blush, a berry CTA, and an announcement about the wear-date check instead of an unrelated clearance message.',
      why: 'Formalwear is an emotional purchase; the page should feel like the boutique, and the top bar should support the product being viewed.',
      evidence: 'Prospect audit: default Dawn font (Assistant) and no selling hero.',
    },
  ],
};

export default glassSlipper;

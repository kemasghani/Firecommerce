import type { PdpRevamp } from '../types';

/**
 * Elsewhere Pods, Compact 2.7m Studio with Mirror Glass [Vic only].
 * Sources: /products/compact-2-7m-studio-with-mirror-glass(.json), JSON-LD (AUD, OutOfStock), live PDP text and
 * screenshots (desktop + mobile; announcement bars, "You may also like" prices, Bunnings checkout block),
 * /policies/refund-policy. The shipping policy page is empty. Captured 7 Dec 2026.
 */
const elsewherePods: PdpRevamp = {
  store: {
    slug: 'elsewhere-pods',
    name: 'Elsewhere Pods',
    domain: 'elsewherepods.com',
    pdpUrl: 'https://elsewherepods.com/products/compact-2-7m-studio-with-mirror-glass',
    country: 'Australia',
    priority: 'Tinggi',
    category: 'Pod modular (high-ticket)',
    theme: 'Dawn 5.0.0 + GemPages',
    revenue: '$10M',
    auditNote: 'Dawn 2022 dengan font default; homepage dirakit GemPages (berat, susah dirawat). Cocok pitch rebuild native OS 2.0.',
  },
  strategy:
    'Turn a sold-out dead end into a consult pipeline: photos of this exact pod, a GST-inclusive price, what’s included at a glance, and “Book a consult” plus similar pods when stock runs out.',
  brand: {
    font: 'modern',
    colors: {
      bg: '#f6f3ef',
      surface: '#ffffff',
      ink: '#141414',
      muted: '#5c5750',
      line: '#e4ddd4',
      accent: '#8a7b6b',
      cta: '#141414',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'elsewhere',
    wordmarkStyle: 'sans',
    announcement: { text: '2026 Good Design Australia award winner for Engineering Design · Now on display at Bunnings', verified: true, source: 'Announcement bars' },
    nav: ['Products', 'Inspiration', 'Eco-Resorts', 'Flexible Payment'],
    art: { direction: 'studio', deep: '#2b2621', deepInk: '#f6f3ef', tint: '#ece4d9' },
  },
  product: {
    collection: 'Studio pods',
    title: 'Compact 2.7m Studio, Mirror Glass',
    subtitle: 'Brand-new display pod · 2.7 × 2.4 m · Victoria only',
    vendor: 'Elsewhere Pods',
    currency: 'AUD',
    images: [
      { n: 1, alt: 'Elsewhere 2.7m studio pod in a bush garden: black aluminium frame, full-height glazing, timber-look side, desk inside (similar model without mirror glass)', role: 'lifestyle' },
      { n: 3, alt: 'Front three-quarter view of the 2.7m studio among trees and potted plants', role: 'lifestyle' },
      { n: 2, alt: 'Side and rear of the pod: timber-look cladding with two round porthole windows', role: 'back' },
      { n: 4, alt: 'Floor plan: 2700 mm wide, black mirror glass panels front and rear, casement door', role: 'infographic' },
      { n: 201, alt: 'Graphic: the 2.7m Studio floor plan with its footprint, 2.7 m wide by 2.4 m deep, 6.5 square metres outside floor area, mirror glass on two sides', role: 'scale', designed: true },
      { n: 202, alt: 'Graphic: what is included: split-system air conditioner, electrical package, full insulation, CEP panel interior, black mirror glass and casement door', role: 'contents', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 26100, available: false }],
    highlights: [
      'Black mirror glass: private, clear view out',
      'A/C, insulation and electrics included',
      '2.7 × 2.4 m: no permit needed in most cases',
      'Never-used display pod, ready in Victoria',
    ],
    summary:
      'A brand-new 2.7m display studio with black mirror glass on the front and rear. Warm CEP panel walls, ceiling and floor make a bright, insulated room for a home office, studio, treatment room or quiet retreat, all year round.',
    badges: ['Display pod · never used', 'Vic only'],
    priceNote: { text: 'Excludes GST: $28,710 incl. 10% GST', verified: true, source: 'PDP (“Price is exclusive of GST”)' },
  },
  buyBox: {
    ctaLabel: 'Reserve this pod',
    secondaryCta: { label: 'Book a consult for a pod like this', note: 'This display pod has sold. We can scope a 2.7m Studio for your site, timing and budget.' },
    instalments: { provider: 'Elsewhere flexible payment', count: 12, verified: false },
    delivery: { text: 'Ready for immediate delivery within Victoria (display pod, never used).', verified: true, source: 'PDP description' },
    returns: { text: 'Refunds are assessed case by case for defective work, requested within 14 days of completion.', verified: true, source: '/policies/refund-policy' },
    guarantee: { text: '10-year structural warranty on the aluminium frame and glazing.', verified: false },
    trust: [
      { icon: 'badge-check', label: 'Good Design Award 2026', verified: true },
      { icon: 'home', label: 'Trusted by Airbnb hosts', verified: true },
      { icon: 'bag', label: 'On display at Bunnings', verified: true },
      { icon: 'leaf', label: 'No council permit in most cases', verified: true },
    ],
  },
  modules: [
    {
      kind: 'stats',
      items: [
        { value: '2.7 × 2.4 m', label: 'external footprint', verified: true },
        { value: '6.5 m²', label: 'of floor area, outside dimensions', verified: true },
        { value: '2', label: 'mirror-glass elevations, front and rear', verified: true },
        { value: 'Full', label: 'insulation in walls, ceiling and floor', verified: true },
      ],
    },
    {
      kind: 'included',
      title: 'What’s built into the pod',
      items: [
        { label: 'Black mirror glass panels', detail: 'Front and rear elevations' },
        { label: 'Structural aluminium frame', detail: 'Matte black' },
        { label: 'CEP panel interior', detail: 'Walls, ceiling and floor' },
        { label: 'Full insulation', detail: 'Thermal and acoustic, walls, ceiling and floor' },
        { label: 'Split-system air conditioner', detail: 'Heating and cooling' },
        { label: 'Electrical package', detail: 'Internal lighting, power outlets and switchboard' },
        { label: 'Casement door entry' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Ideal for',
      title: 'A room at the garden’s end',
      body: 'Home office, creative or podcast studio, treatment room, yoga and meditation space, or a quiet backyard retreat.\n\nThe mirror glass gives the person inside a clear view of the garden while passers-by see only reflections.',
      image: 1,
      imageAlt: 'Elsewhere studio pod set up as an office in a garden',
    },
    {
      kind: 'specs',
      title: 'Footprint, frame and finish',
      groups: [
        {
          name: 'Dimensions',
          rows: [
            ['External footprint', '2.7 m × 2.4 m'],
            ['Glazing', 'Black mirror glass, front and rear'],
            ['Entry', 'Casement door'],
          ],
        },
        {
          name: 'Build',
          rows: [
            ['Frame', 'Structural aluminium, matte black'],
            ['Interior', 'CEP panels to walls, ceiling and floor'],
            ['Insulation', 'Walls, ceiling and floor'],
            ['Climate', 'Split-system air conditioner'],
            ['Electrical', 'Lighting, power outlets, switchboard'],
            ['Condition', 'Brand new display pod, never used'],
          ],
        },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'From consult to move-in',
      intro: 'High-ticket, made-to-site: here is how an Elsewhere pod gets to your backyard.',
      items: [
        { title: 'Consult', body: 'Tell us your site, use and budget. We confirm council rules and access.' },
        { title: 'Site prep', body: 'A level base and power connection are arranged for your pod.' },
        { title: 'Delivery & install', body: 'The pod is delivered and installed in Victoria.' },
        { title: 'Move in', body: 'Plug in, switch on the A/C and start using your new room.' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Other studios you can order',
      mode: 'addons',
      note: 'Current prices from the Elsewhere range, in AUD.',
      items: [
        { title: '2.7m Studio', price: 32990, detail: 'Made to order', image: 101, url: 'https://elsewherepods.com/products/2-7m-studio-office' },
        { title: 'Bunnings DIY 2.7m Studio Pod', price: 26100, detail: 'DIY, order via Bunnings', image: 102, url: 'https://elsewherepods.com/products/bunnings-2-7m-studio-pod' },
        { title: 'Bunnings DIY 4m Studio Pod', price: 42900, detail: 'DIY, order via Bunnings', image: 103, url: 'https://elsewherepods.com/products/bunnings-4m-studio-pod' },
        { title: '6m Studio Pod', price: 65990, detail: 'Larger studio', image: 104, url: 'https://elsewherepods.com/products/6m-studio-office' },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you plan your pod',
      items: [
        { q: 'Do I need council approval?', a: 'The 2.7 × 2.4 m footprint fits most backyards without council permits in most cases. Check your local rules for heritage or bushfire overlays.' },
        { q: 'Is the price inclusive of GST?', a: 'No. $26,100 excludes GST; with 10% GST the total is $28,710.' },
        { q: 'Are the photos of this pod?', a: 'Not exactly. The photos show a similar model without mirror glass. This pod has black mirror glass on the front and rear elevations.' },
        { q: 'Can you deliver outside Victoria?', a: 'This display pod is for Victoria only. For other states, book a consult about a made-to-order studio.' },
        { q: 'Can I order through Bunnings?', a: 'Yes. Elsewhere pods can be ordered on the Bunnings website, at a local Bunnings Customer Special Order desk, or via Bunnings Trade with a PowerPass account.' },
        { q: 'What if something is wrong?', a: 'Refund requests for defective or unsatisfactory work must be made within 14 days of completion and are assessed case by case, which may mean repair, redoing the work or a refund.' },
      ],
    },
    { kind: 'cta', title: 'Unlimited customisation', body: 'Elsewhere designs modular spaces to order. Tell us what you need and we’ll configure your pod.', label: 'Design your dream pod' },
  ],
  signature: {
    kind: 'fitCheck',
    eyebrow: 'Site check',
    title: 'Does your garden have room?',
    body: 'Measure the level area where the pod will stand. Leave space around it for the casement door, and ask about delivery access when you book a consult.',
    unit: 'cm',
    dims: [
      { label: 'Site width', min: 270, hint: 'Pod is 2.7 m wide (external)' },
      { label: 'Site depth', min: 240, hint: 'Pod is 2.4 m deep (external)' },
    ],
    source: { text: '2.7 m × 2.4 m external dimensions, from the PDP description and floor plan.', verified: true, source: 'PDP description' },
    image: 201,
  },
  changes: [
    {
      area: 'Sold-out dead end',
      before: 'The PDP shows “Sold out” next to the price and a quantity stepper, but no button, waitlist or enquiry form. The only path is a line of text sending you to elsewherepods.com, the site you are already on.',
      after: 'A disabled sold-out CTA plus a prominent “Book a consult for a pod like this” button, and a priced row of studios you can still order.',
      why: 'A $26k shopper who lands on a sold-out page is still a hot lead. Capturing them is worth more than any on-page tweak.',
    },
    {
      area: 'Photos vs product',
      before: 'All photos show a similar clear-glass pod. The only disclaimer is the last line of the description: “the pod images are for a similar product (without mirror glass)”.',
      after: 'Alt text that states “similar model”, an FAQ answer, and two graphics that are true of this pod: its floor plan with footprint, and what is included. We still recommend photographing this exact mirror-glass pod.',
      why: 'A buyer who discovers the product differs from the photos after paying feels misled. Being upfront protects trust and avoids disputes; a real photo of this pod would remove the doubt entirely.',
      evidence: 'grip.tools: the first image carries the most weight and must show the actual product.',
    },
    {
      area: 'Total cost',
      before: '“$26,100.00 AUD” as the price; “*Price is exclusive of GST” is in italics in the middle of the description.',
      after: 'The price note shows “Excludes GST: $28,710 incl. 10% GST”, plus a flexible-payment line (to confirm).',
      why: 'Australian consumers expect GST-inclusive prices. A surprise 10% later damages trust on a five-figure purchase.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button (via grip.tools).',
    },
    {
      area: 'Title',
      before: 'H1 “Compact 2.7m Studio with Mirror Glass [Vic only]”, with an internal bracket tag in a large display font that wraps to three lines.',
      after: 'Title “Compact 2.7m Studio, Mirror Glass” with condition, size and “Victoria only” in the subtitle and badges.',
      why: 'Brackets read like admin notes. A clean title plus explicit badges look premium and still state the restriction.',
    },
    {
      area: 'Specs & inclusions',
      before: 'Seven emoji bullets in a long right column; dimensions, materials and delivery sit in collapsed accordions.',
      after: 'Stat tiles, a “What comes with the pod” list (A/C, electrics, insulation) and a dimensions & materials table.',
      why: 'High-ticket buyers compare inclusions across vendors. A scannable list makes the value obvious.',
      evidence: 'Baymard: 31% of sites lack an “included accessories” image.',
    },
    {
      area: 'Trust',
      before: 'The 2026 Good Design Award and “Trusted by Airbnb” claims live in two stacked announcement bars (about 240 px of the mobile screen); nothing near the price.',
      after: 'One slim announcement bar, plus a trust row under the CTA: award, Airbnb, Bunnings display, no permit in most cases.',
      why: 'Awards and partner logos de-risk a large purchase most when they sit beside the decision.',
    },
    {
      area: 'Delivery & refunds',
      before: 'Delivery and installation are hidden in an accordion, the shipping policy page is blank, and the refund policy is generic construction text not linked from the PDP.',
      after: 'Delivery, refund terms and a warranty line (to confirm) beside the CTA, and a 4-step consult-to-move-in timeline.',
      why: 'For a pod, “how does it get into my backyard?” is the biggest unanswered question.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Mobile first screen',
      before: 'Two stacked announcement bars, a logo bar and a large gap above the image; the title wraps to three lines and the price only appears at the very bottom of the screen.',
      after: 'One bar, an edge-to-edge gallery, then title, GST-inclusive price note and the consult button within the first screen and a half.',
      why: 'Mobile visitors from social and Bunnings referrals need the essentials before they scroll.',
      evidence: 'Baymard via grip.tools: PDP UX is mediocre or worse on 62% of mobile sites vs 52% on desktop.',
    },
    {
      area: 'Platform',
      before: 'Dawn 5.0.0 with the default Assistant body font; the homepage is built in GemPages.',
      after: 'Native OS 2.0 sections in the brand’s taupe and black, with no page-builder scripts on the PDP.',
      why: 'Page builders add weight and slow LCP, and make the store harder to maintain. Native sections are faster and editable in the theme editor.',
      evidence: 'grip.tools: the main image must not be lazy-loaded (LCP).',
    },
  ],
};

export default elsewherePods;

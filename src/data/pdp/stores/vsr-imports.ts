import type { PdpRevamp } from '../types';

/**
 * VSR Imports (Vince Army Truck), 2006 AM General Humvee M1152 (sold).
 * Sources: /products/am-general-humvee-m1152-2006(.json), JSON-LD (price 0.00, priceCurrency USD, OutOfStock),
 * live PDP text ("Price in CAD") and screenshots (desktop + mobile, footer nav), /policies/refund-policy
 * (address: 1230T J.A Bombardier, Lévis QC G7A 2P4, Canada). Shipping policy page is empty.
 * Country/currency: Canada, CAD (description says "Price in CAD"; JSON-LD wrongly says USD). Captured 7 Dec 2026.
 */
const vsrImports: PdpRevamp = {
  store: {
    slug: 'vsr-imports',
    name: 'VSR Imports',
    domain: 'vincearmytruck.com',
    pdpUrl: 'https://vincearmytruck.com/products/am-general-humvee-m1152-2006',
    country: 'Canada (Lévis, Quebec)',
    priority: 'Sedang',
    category: 'Import kendaraan militer (Humvee & Defender)',
    theme: 'Dawn 15.3.0',
    revenue: '$5.2M',
    auditNote: 'Terdeteksi Dawn, belum dicek visual secara detail.',
  },
  strategy:
    'Turn sold-vehicle pages, which still rank and get shared, into lead capture: a “Find me one like this” CTA, real specs and condition, CAD pricing, and a Lévis-based specialist one tap away.',
  brand: {
    font: 'stencil',
    colors: {
      bg: '#f2f2ee',
      surface: '#ffffff',
      ink: '#161718',
      muted: '#55584f',
      line: '#dcdcd4',
      accent: '#4b5d33',
      cta: '#4b5d33',
      ctaInk: '#ffffff',
    },
    radius: 'sharp',
    wordmark: 'VSR',
    wordmarkStyle: 'condensed',
    announcement: { text: 'Humvee & Defender specialists · Lévis, QC · +1 418-831-1182', verified: true, source: 'Announcement bar + footer nav + /policies/refund-policy address' },
    nav: ['Vehicles for sale', 'Want a Humvee?', 'Want a Defender?', 'Projects'],
    art: { direction: 'fieldkit', deep: '#2f3a1f', deepInk: '#f2f2ee', tint: '#e5e7d9' },
  },
  product: {
    collection: 'Humvees',
    title: 'AM General Humvee M1152',
    subtitle: '2006 · Turbo 6.5 engine · 20,600 km',
    vendor: 'AM General',
    currency: 'CAD',
    images: [
      { n: 1, alt: '2006 AM General Humvee M1152 in green, front three-quarter view with soft top, snorkel and doors fitted', role: 'packshot' },
      { n: 7, alt: 'Humvee M1152 side profile showing the two-door cab and rear cargo bed', role: 'packshot' },
      { n: 2, alt: 'Front view of the Humvee: grille, headlights, amber markers and hood vents', role: 'detail' },
      { n: 5, alt: 'Rear three-quarter view with tail lights, tow points, mud flaps and the canvas rear cover', role: 'back' },
      { n: 10, alt: 'Driver’s side of the cab: steering wheel, instrument panel, seat and gear selector', role: 'detail' },
      { n: 12, alt: 'Engine bay with the hood open, showing the turbo 6.5 engine compartment', role: 'detail' },
      { n: 13, alt: 'Underside of the Humvee: chassis, axles and drivetrain seen from below', role: 'detail' },
      { n: 14, alt: 'Close-up of the instrument cluster: speedometer, odometer and fuel gauge', role: 'detail' },
    ],
    options: [],
    variants: [{ options: [], price: 0, available: false }],
    highlights: ['Turbo 6.5 engine', 'A/C and HVAC fitted', '20,600 km on the odometer', 'Two-door M1152 with cargo bed'],
    summary:
      'A 2006 AM General Humvee M1152 with a turbo 6.5 engine, air conditioning and HVAC, showing 20,600 km. This truck has sold. VSR Imports in Lévis, Quebec specialises in Humvees and Land Rover Defenders: tell us what you want and we’ll find the next one.',
    badges: ['Sold'],
    priceNote: { text: 'Sold. All VSR prices are in Canadian dollars (CAD).', verified: true, source: 'PDP (“SOLD”, “Price in CAD”)' },
  },
  buyBox: {
    ctaLabel: 'Reserve this truck',
    secondaryCta: { label: 'Find me a Humvee like this', note: 'Tell us the model, budget and options. A specialist in Lévis, QC calls you back: +1 418-831-1182.' },
    delivery: { text: 'Pick up in Lévis, Quebec, or we quote enclosed transport to your province or state.', verified: false },
    returns: { text: 'Vehicles are sold as described after your inspection; ask for the full terms before you buy.', verified: false },
    guarantee: { text: 'Pre-sale inspection report and extra photos of any part on request.', verified: false },
    trust: [
      { icon: 'phone', label: 'Real team in Lévis, QC', verified: true },
      { icon: 'shield', label: 'Humvee & Defender specialists', verified: true },
      { icon: 'tools', label: 'Restoration projects', verified: true },
      { icon: 'globe', label: 'Delivered across Canada & the US', verified: false },
    ],
  },
  modules: [
    {
      kind: 'stats',
      items: [
        { value: '2006', label: 'model year', verified: true },
        { value: '20,600 km', label: 'on the odometer', verified: true },
        { value: '6.5 L', label: 'turbo engine', verified: true },
        { value: 'A/C', label: 'plus HVAC fitted', verified: true },
      ],
    },
    {
      kind: 'condition',
      title: 'Truck details at a glance',
      grade: 'Sold',
      items: [
        { label: 'Make & model', value: 'AM General Humvee M1152' },
        { label: 'Year', value: '2006' },
        { label: 'Engine', value: 'Turbo 6.5' },
        { label: 'Mileage', value: '20,600 km' },
        { label: 'Comfort', value: 'A/C and HVAC' },
        { label: 'Status', value: 'Sold' },
      ],
      note: { text: 'Future listings should add VIN, transmission, title/import status and a dated inspection report.', verified: false },
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'How VSR finds your Humvee',
      intro: 'This one has gone. Here is how we find you the next one.',
      items: [
        { title: 'Tell us what you want', body: 'Model, body style, budget and must-haves (A/C, soft or hard top, mileage).' },
        { title: 'We source and inspect', body: 'We shortlist trucks and send photos, video and an inspection summary.' },
        { title: 'Paperwork and import', body: 'We handle the purchase and import paperwork into Canada.' },
        { title: 'Pick up or delivery', body: 'Collect in Lévis, QC, or we arrange transport to you.' },
      ],
    },
    {
      kind: 'story',
      eyebrow: 'Want a Humvee?',
      title: 'Ex-military trucks, ready for the road',
      body: 'VSR Imports brings Humvees and Land Rover Defenders to Quebec and beyond, and builds custom projects on them.\n\nThis M1152 had the comfort upgrades most buyers ask for: air conditioning and HVAC, with low kilometres for its age.',
      image: 7,
      imageAlt: 'Humvee M1152 side profile',
      reverse: true,
    },
    {
      kind: 'specs',
      title: 'M1152 specifications',
      groups: [
        {
          name: 'Vehicle',
          rows: [
            ['Manufacturer', 'AM General'],
            ['Model', 'Humvee M1152'],
            ['Year', '2006'],
            ['Body', 'Two-door cab with cargo bed, soft top'],
            ['Colour', 'Military green'],
          ],
        },
        {
          name: 'Mechanical & comfort',
          rows: [
            ['Engine', 'Turbo 6.5'],
            ['Mileage', '20,600 km'],
            ['Climate', 'A/C and HVAC'],
            ['Price currency', 'CAD'],
          ],
        },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you call Lévis',
      items: [
        { q: 'Is this Humvee still available?', a: 'No, this truck has sold. Use “Find me a Humvee like this” or call +1 418-831-1182 and we’ll look for a similar one.' },
        { q: 'What currency are your prices in?', a: 'Canadian dollars (CAD).' },
        { q: 'Where are you based?', a: 'Lévis, Quebec (1230T J.A Bombardier, Lévis QC G7A 2P4). Call +1 418-831-1182 before you visit.' },
        { q: 'Do you also sell Land Rover Defenders?', a: 'Yes. Humvees and Defenders are our specialty; see “Want a Defender?” or ask us directly.' },
        { q: 'Can you deliver outside Quebec?', a: 'Tell us where you are and we’ll quote transport to your province or state.' },
      ],
    },
    { kind: 'cta', title: 'Want a Humvee?', body: 'Tell us what you are looking for. We’ll source, inspect and import it for you.', label: 'Start my search' },
  ],
  signature: {
    kind: 'dossier',
    eyebrow: 'Vehicle file',
    title: 'The M1152, on record',
    body: 'What the listing confirms about this truck, and what the next listing should add.',
    ref: '2006 AM General Humvee M1152 · 20,600 km',
    seal: 'Sold',
    fields: [
      { label: 'Make & model', value: 'AM General Humvee M1152', verified: true },
      { label: 'Year', value: '2006', verified: true },
      { label: 'Engine', value: 'Turbo 6.5', verified: true },
      { label: 'Odometer', value: '20,600 km', verified: true },
      { label: 'Climate', value: 'A/C and HVAC', verified: true },
      { label: 'Location', value: 'Lévis, Quebec', verified: true },
      { label: 'VIN & title status', value: 'To be added', verified: false },
      { label: 'Inspection report', value: 'On request', verified: false },
    ],
    image: 7,
  },
  changes: [
    {
      area: 'Sold page dead end',
      before: 'H1 “SOLD - AM GENERAL HUMVEE M1152 2006”, price “$0.00” and a “Sold out” pill, with no button, form or link to similar vehicles. Only a floating “Contact Us” tab remains.',
      after: 'A “Sold” badge, a disabled reserve button, and a prominent “Find me a Humvee like this” CTA with the phone number, plus a 4-step sourcing process.',
      why: 'Sold vehicle pages keep ranking and getting shared. Each visitor is a buyer looking for a truck, so the page should capture the lead.',
    },
    {
      area: 'Price & currency',
      before: 'The page shows “$0.00”, the description has “Price in CAD” as a bullet, and the JSON-LD tells Google the price is 0.00 USD.',
      after: 'CAD set as the store currency, a price note stating prices are in CAD, and sold vehicles marked sold without a $0 price. Recommended: fix the schema currency and hide the price on sold units.',
      why: 'A $0 price in USD on a Canadian dealer’s truck confuses shoppers and sends wrong data to search results and Shopping feeds.',
    },
    {
      area: 'Vehicle facts',
      before: 'Six bullets (“Humvee M1152, Turbo 6.5 engine, A/C, Hvac, 20 600 km, Price in CAD”). No VIN, transmission, title or import status, or condition notes.',
      after: 'Stat tiles, a vehicle-details panel and a spec table, plus a checklist of fields to add on every future listing.',
      why: 'Five-figure vehicle buyers decide on specifics. Missing facts mean more calls and more lost long-distance buyers.',
    },
    {
      area: 'Gallery',
      before: '14 photos stacked two per row down the left; interior, engine bay and underside are mixed in after the exterior with no order or captions, and there is no video.',
      after: 'An ordered gallery of eight of the store’s own photos with descriptive alt text: exterior, rear, then cab interior, engine bay, underside and instrument cluster.',
      why: 'Remote buyers want to see the cab, engine and underside before calling. A walkaround/cold-start video and a shot of the import papers would prove it runs and the paperwork is in order.',
      evidence: 'Amazon recommends ≥6 images + video; Baymard: 25% of sites have insufficient image resolution/zoom.',
    },
    {
      area: 'Refund policy',
      before: 'The refund policy is an unedited Shopify template: it mentions books, CDs and vinyl, and lists info@torosagency.com as the contact.',
      after: 'Vehicle-specific terms beside the CTA (inspection, sale as described, transport), flagged for the client to confirm.',
      why: 'Boilerplate about vinyl records on a vehicle dealer’s site looks careless and can create legal ambiguity.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Title',
      before: 'All-caps “SOLD - AM GENERAL HUMVEE M1152 2006” wrapping to four lines on desktop and three on mobile.',
      after: 'Title “AM General Humvee M1152” with year, engine and mileage in the subtitle and a separate “Sold” badge.',
      why: 'A readable title with the key specs is better for shoppers and search; the status belongs in a badge, not the H1.',
    },
    {
      area: 'Trust & location',
      before: 'Only “CANADA +1 418-831-1182” in a grey bar; the business address appears only inside the refund policy.',
      after: 'Lévis, QC in the announcement and FAQ, and a trust row (local team, Humvee & Defender specialists, restoration projects).',
      why: 'Buying an ex-military vehicle remotely is a big leap. A real place and a specialist identity reduce the perceived risk.',
    },
    {
      area: 'Brand & theme',
      before: 'Dawn 15.3.0 with default Libre Franklin type: dark header and a plain white product area.',
      after: 'Condensed athletic type, an olive-drab CTA and sharp corners that match the trucks.',
      why: 'A distinctive look signals a specialist dealer rather than a generic Shopify store.',
    },
  ],
};

export default vsrImports;

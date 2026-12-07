import type { PdpRevamp } from '../types';

/**
 * ALSurplus, NIB JennAir JIC4715GS 15" Induction Cooktop.
 * Sources: /products/nib-jennair-jic4715gs-15-induction-cooktop-with-2-element-burners(.json), live PDP text and
 * screenshots (desktop + mobile), /policies/shipping-policy, /policies/refund-policy. Captured 7 Dec 2026.
 * Same group as Alabama Appliance (same Dawn 1.0.0 build, font, cookie banner; footer reads "Alabama Appliance").
 */
const alsurplus: PdpRevamp = {
  store: {
    slug: 'alsurplus',
    name: 'ALSurplus',
    domain: 'alsurplus.com',
    pdpUrl: 'https://alsurplus.com/products/nib-jennair-jic4715gs-15-induction-cooktop-with-2-element-burners',
    country: 'US (Birmingham)',
    priority: 'Tinggi',
    category: 'Peralatan rumah tangga scratch & dent',
    theme: 'Dawn 1.0.0',
    revenue: '$4.2M',
    auditNote: 'Dawn versi pertama (2021). Header padat nomor telepon, cookie banner menutupi produk di mobile.',
  },
  strategy:
    'Make a $799 new-in-box JennAir feel safe to buy online: condition and warranty up top, one honest delivery-cost line beside the CTA, and a mobile fold not buried under phone numbers.',
  brand: {
    font: 'modern',
    colors: {
      bg: '#f7f7f8',
      surface: '#ffffff',
      ink: '#14181f',
      muted: '#545b66',
      line: '#e3e5e8',
      accent: '#c8231b',
      cta: '#c8231b',
      ctaInk: '#ffffff',
    },
    radius: 'soft',
    wordmark: 'ALSURPLUS',
    wordmarkStyle: 'caps',
    announcement: { text: 'Scratch & dent and out-of-the-box display models · Showroom in Birmingham, AL', verified: true, source: 'Header banner + store address' },
    nav: ['Cooking', 'Refrigeration', 'Dishwashers', 'Laundry'],
    art: { direction: 'blueprint', deep: '#7a1510', deepInk: '#fbf4f2', tint: '#f6eeed' },
  },
  product: {
    collection: 'Cooktops',
    title: 'JennAir 15" Induction Cooktop',
    subtitle: 'Model JIC4715GS · 2 flexible elements with bridge · New in box',
    vendor: 'JennAir',
    currency: 'USD',
    images: [
      { n: 1, alt: 'JennAir JIC4715GS 15 inch induction cooktop from above: black ceramic glass, stainless trim, glass-touch controls', role: 'packshot' },
      { n: 201, alt: 'Graphic: close-up of the glass-touch control strip with On/Off, Keep Warm and Boost for each element, plus timer, lock and pause', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: cooktop dimensions, 15 inches wide by 21 inches deep, sitting 1/8 inch above the counter', role: 'scale', designed: true },
      { n: 203, alt: 'Graphic: induction features: bridge element, 3,700 W per element with Power Boost, pan detection and hot-surface light', role: 'infographic', designed: true },
      { n: 204, alt: 'Graphic: install check table: 15 x 21 inch size, 240 V 20 A 60 Hz, installs over a built-in oven, 19.2 lb, carton size', role: 'infographic', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 799, compareAt: 1799, available: true }],
    highlights: [
      'New in box, full manufacturer’s warranty',
      'Bridge joins both zones for griddles',
      'Pan detection, Power Boost, hot-surface light',
      'Installs over a built-in oven (240 V / 20 A)',
    ],
    summary:
      'A 15-inch drop-in induction cooktop from JennAir’s modular line. Two flexible elements combine into one oval bridge zone, glass-touch controls wipe clean, and the cookware itself becomes the heat source for fast, efficient cooking.',
    badges: ['New in box', 'Clearance'],
    priceNote: { text: 'Ships freight · $89 lift-gate fee applies', verified: true, source: 'PDP description' },
  },
  buyBox: {
    ctaLabel: 'Add to cart',
    express: { label: 'Shop Pay', verified: true },
    secondaryCta: { label: 'Call for a delivery quote: 205-407-6621', note: 'Stairs, install or out-of-zone questions · Mon–Sat 9 am–6 pm CST' },
    quantity: true,
    instalments: { provider: 'Shop Pay', count: 4, verified: true },
    delivery: {
      text: 'Freight delivery to the curb by lift-gate truck ($89 lift gate). Free shipping except NJ, NY, WA, ID, CO, UT, DC, OR, MT, NV, AZ, WY & CA (call for a quote).',
      verified: true,
      source: 'PDP description + /policies/shipping-policy',
    },
    returns: { text: 'Returns, exchanges and cancellations are handled by phone or email: call 205-777-5154 before you order.', verified: true, source: '/policies/refund-policy' },
    guarantee: { text: 'Comes with the full JennAir manufacturer’s warranty.', verified: true, source: 'PDP description' },
    trust: [
      { icon: 'badge-check', label: 'New in box', verified: true },
      { icon: 'shield', label: 'Full manufacturer warranty', verified: true },
      { icon: 'truck', label: 'Lift-gate freight delivery', verified: true },
      { icon: 'home', label: 'Showroom: 2917 Ruffner Rd, Birmingham', verified: true },
    ],
  },
  modules: [
    {
      kind: 'condition',
      title: 'Condition: new in box',
      grade: 'New in box',
      gradeScale: ['New in box', 'Out-of-box display', 'Scratch & dent'],
      items: [
        { label: 'Packaging', value: 'Factory carton, brand new unit' },
        { label: 'Warranty', value: 'Full JennAir manufacturer’s warranty' },
        { label: 'Cosmetics', value: 'No marks: not a scratch & dent unit' },
        { label: 'Certification', value: 'UL listed · Prop 65 labelled' },
      ],
      note: { text: 'ALSurplus also sells scratch & dent and out-of-box display models; this listing is the new-in-box grade.', verified: true, source: 'PDP description + header banner' },
    },
    {
      kind: 'stats',
      items: [
        { value: '15"', label: 'wide, 21" deep', verified: true },
        { value: '3,700 W', label: 'per element (front and rear)', verified: true },
        { value: '240 V', label: '20 A, 60 Hz circuit', verified: true },
        { value: '19.2 lb', label: 'net weight', verified: true },
      ],
    },
    {
      kind: 'benefits',
      title: 'Fast heat, two zones, one bridge',
      items: [
        { icon: 'zap', title: 'Fast, efficient heat', body: 'The pan becomes the heat source, so water boils quickly and the glass around it stays cooler. Power Boost adds a burst when you need it.' },
        { icon: 'layers', title: 'Bridge element', body: 'Join both elements into one oval zone for a griddle, fish pan or Dutch oven.' },
        { icon: 'shield', title: 'Safety built in', body: 'Pan detection only powers an element when cookware is present and switches it off 30 seconds after you lift it. A light warns while the surface is hot.' },
        { icon: 'sparkle', title: 'Wipe-clean glass', body: 'Ceramic glass and glass-touch controls with no knobs or grates to scrub.' },
      ],
    },
    {
      kind: 'specs',
      title: 'The JIC4715GS spec sheet',
      groups: [
        {
          name: 'Dimensions & weight',
          rows: [
            ['Width × depth', '15" × 21"'],
            ['Height above counter', '1/8"'],
            ['Carton (W × D × H)', '21 1/2" × 24 1/4" × 8 3/4"'],
            ['Weight', '19.2 lb net · 29 lb shipping'],
          ],
        },
        {
          name: 'Cooking',
          rows: [
            ['Type', 'Drop-in smoothtop, electric induction'],
            ['Elements', '2 flexible zones, bridgeable, 3,700 W each'],
            ['Surface', 'Ceramic glass'],
            ['Controls', 'Glass-touch electronic (touch sensor)'],
            ['Features', 'Pan detection · Power Boost · simmer · hot-surface light'],
            ['Installs over built-in oven', 'Yes'],
          ],
        },
        {
          name: 'Electrical',
          rows: [
            ['Voltage', '240 V'],
            ['Amperage', '20 A'],
            ['Frequency', '60 Hz'],
            ['Wi-Fi / Bluetooth', 'No'],
          ],
        },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'From carton to first boil',
      intro: 'Large appliances ship by freight. Here is what happens after you check out.',
      items: [
        { title: 'Order online or by phone', body: 'Check out here, or call David (205-588-6154) or Adam (205-407-6621) for help or a quote in excluded states.' },
        { title: 'Freight delivery to your curb', body: 'A lift-gate truck delivers and unloads the carton. Inside delivery (one flight of stairs included) is available for an extra charge.' },
        { title: 'Inspect before you sign', body: 'Open the carton and check for damage or missing pieces before signing for the delivery.' },
        { title: 'Install', body: 'Within 50 miles of Birmingham, installation is available for an extra charge. Elsewhere, use a licensed electrician for the 240 V connection.' },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Need a wider cooktop?',
      mode: 'addons',
      note: 'The same JennAir induction cooking in 24", 30" and 36" widths, from the ALSurplus catalog.',
      items: [
        { title: 'JennAir Lustre JIC4724HS 24" induction cooktop', price: 999, detail: 'New in box · 4 elements', image: 101, url: 'https://alsurplus.com/products/nib-jennair-lustre-series-jic4724hs-24-4-element-burners-induction-cooktop' },
        { title: 'JennAir Oblivion Glass JIC4724HB 24" induction cooktop', price: 999, detail: 'New in box · Oblivion Glass', image: 102, url: 'https://alsurplus.com/products/nib-jennair-oblivion-glass-series-jic4724hb-24-induction-cooktop' },
        { title: 'JennAir Lustre JIC4730HS 30" induction cooktop', price: 1799, detail: 'New in box · 4 elements', image: 103, url: 'https://alsurplus.com/products/nib-jennair-lustre-series-jic4730hs-30-4-element-induction-cooktop' },
        { title: 'JennAir Lustre JIC4736HS 36" induction cooktop', price: 3199, detail: '2-year warranty', image: 104, url: 'https://alsurplus.com/products/jennair-lustre-series-jic4736hs-36-inch-induction-cooktop-with-2-year-warranty' },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you order a cooktop',
      items: [
        { q: 'Is it really new?', a: 'Yes. This unit is brand new in the box and comes with the full JennAir manufacturer’s warranty. Our scratch & dent and display models are listed separately and labelled as such.' },
        { q: 'What does delivery cost?', a: 'Shipping is free to most states. This item ships freight and needs a lift gate ($89). NJ, NY, WA, ID, CO, UT, DC, OR, MT, NV, AZ, WY and CA are excluded from free shipping: call 205-407-6621 for a quote.' },
        { q: 'Which pans work on induction?', a: 'Magnetic cookware: cast iron, enamelled cast iron and most stainless steel. If a magnet sticks to the base, it works. Pan detection won’t power an element without suitable cookware.' },
        { q: 'Can it go over a wall oven?', a: 'Yes, it is rated to install over a built-in oven. It needs a 240 V, 20 A circuit.' },
        { q: 'Can I return it?', a: 'Returns, exchanges and cancellations are handled case by case: call 205-777-5154 or email alsurplus@gmail.com before ordering.' },
      ],
    },
    { kind: 'cta', title: 'Clearance JennAir, still sealed', body: 'New in box, full warranty, lift-gate freight to your door.', label: 'Add to cart' },
  ],
  signature: {
    kind: 'fitCheck',
    eyebrow: 'Fit check',
    title: 'Will 15 inches fit your counter?',
    body: 'Measure the counter space where the cooktop will sit. The unit is 15" wide and 21" deep. The store doesn’t list the cut-out, so call 205-407-6621 to confirm it before you cut.',
    unit: 'in',
    dims: [
      { label: 'Counter width', min: 15, hint: 'Cooktop is 15" wide' },
      { label: 'Counter depth', min: 21, hint: 'Cooktop is 21" deep' },
    ],
    source: { text: 'Overall size 15" W × 21" D from the PDP spec sheet; the cut-out size is not published.', verified: true, source: 'PDP description' },
    image: 202,
  },
  changes: [
    {
      area: 'Mobile first screen',
      before: 'On mobile, two red phone-number pills, the logo and a grey “SIDEBAR” button come before the photo, and the cookie banner covers the bottom of the product image. Title, price and Add to cart are all below the fold.',
      after: 'A slim header with one tap-to-call icon, then image, title, price and one red CTA in the first screen. The cookie notice becomes a small bar that never covers the product.',
      why: 'On mobile the first screen decides whether people scroll. Phone numbers and a cookie wall push the product and price out of view.',
      evidence: 'Baymard via grip.tools: PDP UX is mediocre or worse on 62% of mobile sites vs 52% on desktop.',
    },
    {
      area: 'Delivery cost',
      before: 'Shipping terms are spread across red, green and blue centred text far down the description (“THIS ITEM MUST BE SHIPPED FREIGHT”, $89 lift gate, 13 excluded states). The Shipping & Returns tab shows theme placeholder copy (“Your order of 100$ or more gets free standard delivery… eMarket members enjoy free returns”).',
      after: 'One delivery line next to the CTA, with the $89 lift gate shown under the price and a “Call for a delivery quote” button for excluded states.',
      why: 'Placeholder copy that promises free delivery over $100 contradicts the real terms. Surprise freight fees are a top reason shoppers abandon checkout.',
      evidence: 'Baymard: 67% of sites omit a total-cost estimate near the buy button (via grip.tools).',
    },
    {
      area: 'Returns & warranty',
      before: 'The refund policy page only says “Please email or call”. The PDP mentions the warranty once, in the middle of the description.',
      after: 'Warranty and return terms sit beside the CTA, plus a condition panel. We recommend publishing a written return policy for new-in-box units.',
      why: 'A $799 appliance from a surplus store needs reassurance before the click, not after a phone call.',
      evidence: 'Baymard: 44% of sites don’t show the return policy on the product page.',
    },
    {
      area: 'Condition clarity',
      before: 'The site banner sells “Scratch & dent / out-of-the-box display models”, but the PDP only signals condition with “NIB” in the title and blue text further down.',
      after: 'A condition panel with a three-step grade scale (new in box, display, scratch & dent) puts this unit on “new in box”, with warranty and packaging status.',
      why: 'In a surplus store, condition is the first question. Answering it plainly protects the price and cuts “is this damaged?” calls.',
    },
    {
      area: 'Title',
      before: 'H1: “NIB JennAir JIC4715GS 15" Induction Cooktop With 2 Element Burners”, built from an internal code and a spec string.',
      after: 'Title “JennAir 15" Induction Cooktop” with model, element layout and “New in box” in the subtitle and a badge.',
      why: 'Shoppers scan for brand and type; “NIB” is trade jargon. The model number stays for people searching by it.',
    },
    {
      area: 'Gallery',
      before: 'A single top-down product photo. The description tab ends with a theme placeholder illustration of shoes and handbags.',
      after: 'The packshot plus four graphics built from the store’s own photo and spec sheet: a control-strip close-up, a 15" × 21" dimensions card, an induction features card and an install-check table.',
      why: 'One photo can’t show size, controls or install needs, and the placeholder art looks unfinished. A shoot of the unit installed with a griddle on the bridge, and of the opened carton, would go further still.',
      evidence: 'Nightjar 2026: 21% of Shopify products have only one photo; Amazon recommends ≥6 images + video. Baymard: 37% lack in-scale images.',
    },
    {
      area: 'Specs',
      before: 'About 60 centred lines with each label and value on separate lines, plus empty “Size Chart” and “Reviews” tabs and raw tags (“23″ to 28.9″, Below $1000, Black”).',
      after: 'Four stat tiles (width, wattage, voltage, weight) and a grouped spec table. Empty tabs and tags are removed.',
      why: 'Installers and buyers check the same few numbers. A scannable table answers them in seconds.',
    },
    {
      area: 'Group-wide system',
      before: 'ALSurplus and Alabama Appliance run the same Dawn 1.0.0 (2021) build: same Manrope type, cookie banner and layout. The ALSurplus footer reads “Alabama Appliance Copyright 2022”.',
      after: 'One PDP system with two brand palettes (ALSurplus red, Alabama Appliance blue). Every fix ships to both stores at once.',
      why: 'One proposal and one build for two storefronts halves the cost per store and keeps the brands distinct.',
    },
  ],
};

export default alsurplus;

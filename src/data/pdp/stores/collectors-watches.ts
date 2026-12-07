import type { PdpRevamp } from '../types';

/**
 * Collectors Watches, Rolex Submariner No-Date 124060 LN (unworn, box & papers).
 * Sources: /products/unworn-papers-rolex-submariner-41mm-ceramic-no-date-black-steel-124060-ln-box(.json),
 * PDP text (card vs bank-wire price, NY sales tax note, sold-out state, trust icons, Google reviews widget 4.7 / 310,
 * "You may also like" row, footer shipping line), /policies/shipping-policy, /policies/refund-policy. Captured 7 Dec 2026.
 */
const CARD_PRICE = 12992.93;
const WIRE_SAVING = 499.72;

const collectorsWatches: PdpRevamp = {
  store: {
    slug: 'collectors-watches',
    name: 'Collectors Watches',
    domain: 'collectorswatches.com',
    pdpUrl: 'https://collectorswatches.com/products/unworn-papers-rolex-submariner-41mm-ceramic-no-date-black-steel-124060-ln-box',
    country: 'US',
    priority: 'Sedang',
    category: 'Jam tangan mewah',
    theme: 'Dawn 7.0.0',
    revenue: '$8.5M',
    auditNote: 'Homepage hanya ~5 section standar Dawn 2022 untuk toko beromzet besar.',
  },
  strategy:
    'Turn a confusing spec-sheet page into a heritage dealer PDP: one honest stock state, one price with a wire-transfer toggle, accurate warranty, shipping and returns beside the CTA, and the 4.7-star reviews up top.',
  brand: {
    font: 'didone',
    colors: {
      bg: '#fbf8f0',
      surface: '#ffffff',
      ink: '#16183a',
      muted: '#4f5170',
      line: '#e7dfc8',
      accent: '#8f6d14',
      cta: '#25288a',
      ctaInk: '#f6d873',
    },
    radius: 'soft',
    wordmark: 'Collectors Watches',
    wordmarkStyle: 'serif',
    art: { direction: 'vault', deep: '#14164f', deepInk: '#fbf8f0', tint: '#f3ecd9' },
    announcement: { text: 'Free overnight or two-day shipping on all watches · Est. 1946', verified: true, source: 'PDP footer + About Us' },
    nav: ['Watches', 'Jewelry', 'Trade-ins', 'Locations'],
  },
  product: {
    collection: 'Rolex',
    title: 'Rolex Submariner No-Date 41 mm',
    subtitle: 'Ref. 124060 LN · black Cerachrom bezel · steel Oyster bracelet · box & papers',
    vendor: 'Rolex',
    currency: 'USD',
    images: [
      { n: 1, alt: 'Rolex Submariner No-Date 124060 LN, black dial and black ceramic bezel on steel Oyster bracelet, front view', role: 'packshot' },
      { n: 2, alt: 'Original green Rolex inner box and outer box with booklets and tags supplied with this watch', role: 'contents' },
      { n: 3, alt: 'Rolex international guarantee card supplied with the watch', role: 'contents' },
      { n: 201, alt: 'Graphic: zoomed crop of the black Cerachrom bezel and luminous index dial of this Submariner', role: 'detail', designed: true },
      { n: 202, alt: 'Graphic: size and fit card: 41 mm steel case, bracelet sized for wrists up to 8.00 in, automatic movement', role: 'scale', designed: true },
      { n: 203, alt: 'Graphic: what comes with it: the watch, Rolex inner and outer box, guarantee card dated May 2021, booklets and tags', role: 'contents', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: CARD_PRICE, available: false }],
    rating: { average: 4.7, count: 310, source: 'Google reviews widget on the PDP (store-level reviews)' },
    highlights: [
      'NOS / unworn, Rolex card dated May 2021',
      'Original Rolex box, outer box and papers',
      'Authenticated by certified watchmakers',
      '1-year Collectors Watches movement warranty',
    ],
    summary:
      'The no-date Submariner in Oystersteel: 41 mm case, black Cerachrom bezel and luminous black index dial on an Oyster bracelet, sold unworn with its full Rolex set.',
    badges: ['Unworn', 'Box & papers'],
    priceNote: { text: 'Bank-wire price shown · New York State addresses pay 8.625% sales tax at checkout', verified: true, source: 'PDP' },
  },
  buyBox: {
    ctaLabel: 'Buy now',
    secondaryCta: { label: 'Find me one like this', note: 'Massapequa Park showroom: 516-541-4040, or book an appointment' },
    purchaseModes: [
      { id: 'wire', label: 'Pay by bank wire', discount: WIRE_SAVING / CARD_PRICE, badge: `Save $${WIRE_SAVING}`, detail: 'Lowest price: no card-processing fee is added.' },
      { id: 'card', label: 'Pay by credit card', detail: 'Card price includes the processing fee (charged as the “shipping fee”).' },
    ],
    quantity: false,
    delivery: {
      text: 'Free overnight or two-day express shipping within the U.S.; every watch ships with signature confirmation.',
      verified: true,
      source: 'PDP trust row + footer + /policies/shipping-policy',
    },
    returns: {
      text: 'Return online purchases within 14 days; a restocking fee of up to 5% may apply.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: {
      text: 'Guaranteed 100% authentic, tested by our certified watchmakers, with a 1-year movement warranty.',
      verified: true,
      source: 'PDP description (About Us)',
    },
    trust: [
      { icon: 'shield', label: '100% authenticity guaranteed', verified: true },
      { icon: 'badge-check', label: '1-year movement warranty', verified: true },
      { icon: 'truck', label: 'Free express shipping', verified: true },
      { icon: 'home', label: 'Since 1946 · NY & NJ showrooms', verified: true },
    ],
  },
  modules: [
    {
      kind: 'condition',
      title: 'Condition & full set',
      grade: 'NOS / Unworn',
      gradeScale: ['NOS / Unworn', 'Excellent', 'Very good', 'Good'],
      items: [
        { label: 'Condition', value: 'New old stock, unworn; minor hairlines possible from authentication and showroom handling' },
        { label: 'Box', value: 'Original Rolex watch box and outer box' },
        { label: 'Papers', value: 'Rolex card dated May 2021, plus our appraisal & authenticity certificate on request' },
        { label: 'Rolex warranty', value: '5-year term from May 2021 (ran until May 2026)' },
        { label: 'Dealer warranty', value: '1-year Collectors Watches movement warranty' },
        { label: 'Fit', value: 'Bracelet currently fits a wrist up to 8.00 in' },
      ],
      note: { text: 'The live listing still says the Rolex warranty is “valid through May of 2026”, which has now passed; the copy should be updated.', verified: true, source: 'PDP description' },
    },
    {
      kind: 'included',
      title: 'The full set',
      items: [
        { label: 'Rolex Submariner No-Date 124060 LN', detail: 'Unworn, sized to fit up to an 8.00 in wrist' },
        { label: 'Original Rolex inner box and outer box' },
        { label: 'Rolex international guarantee card', detail: 'Dated May 2021' },
        { label: 'Rolex booklets and tags as pictured' },
        { label: 'Collectors Watches certificate of appraisal & authenticity', detail: 'On request' },
      ],
    },
    {
      kind: 'specs',
      title: 'Specifications',
      groups: [
        {
          name: 'Watch',
          rows: [
            ['Brand', 'Rolex'],
            ['Model', 'Submariner No-Date'],
            ['Reference', '124060 LN'],
            ['Serial', 'Randomized eight-digit serial'],
            ['Case', '41 mm, stainless steel'],
            ['Bezel', 'Rotatable black ceramic (Cerachrom), stainless steel'],
            ['Crystal', 'Sapphire'],
            ['Dial', 'Luminous black index'],
          ],
        },
        {
          name: 'Movement & bracelet',
          rows: [
            ['Movement', 'Automatic'],
            ['Bracelet', 'Stainless steel Oyster bracelet'],
            ['Wrist size', 'Fits up to 8.00 in'],
            ['Gender', 'Men’s'],
          ],
        },
        {
          name: 'Listing',
          rows: [
            ['SKU', 'S0625ZXXXZ80'],
            ['Location', 'Massapequa Park, NY'],
          ],
        },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'Buying from our showroom',
      items: [
        { title: 'Choose how to pay', body: `Bank wire saves $${WIRE_SAVING}; card is the convenient option and includes the processing fee.` },
        { title: 'Order online or call', body: 'Check out here, or call the Massapequa Park showroom on 516-541-4040 to hold, trade in or ask questions.' },
        { title: 'Express delivery', body: 'Shipped overnight or two-day within the U.S., free, with signature confirmation.' },
        { title: '14 days to decide', body: 'Not right? Return online purchases within 14 days (up to 5% restocking fee).' },
      ],
    },
    {
      kind: 'benefits',
      title: 'A watch dealer since 1946',
      items: [
        { icon: 'clock', title: 'Since 1946', body: 'Buying and selling fine watches since opening our doors in 1946, with 1,000+ luxury watches in stock.' },
        { icon: 'wrench', title: 'Certified watchmakers', body: 'Every watch is tested and guaranteed 100% authentic by our trained, certified watchmakers.' },
        { icon: 'home', title: 'Visit a showroom', body: 'See it in person at Massapequa Park or one of our other Long Island and New Jersey locations.' },
        { icon: 'refresh', title: 'Trade-ins welcome', body: 'Part-exchange a watch or gold toward your purchase with the same team.' },
      ],
    },
    {
      kind: 'reviews',
      title: 'Rated 4.7 from 310 Google reviews',
      samples: [
        { title: 'Exactly as described', body: 'Unworn with the full set, stickers and card all there. Shipping was fast and signature-only.', name: 'Sample reviewer', meta: 'Rolex Submariner', rating: 5 },
        { title: 'Wire price made the difference', body: 'Paying by bank wire saved a few hundred dollars and the team walked me through it on the phone.', name: 'Sample reviewer', meta: 'Online order', rating: 5 },
        { title: 'Fair on my trade-in', body: 'Traded my old Datejust toward the Sub at the Lynbrook store. Straightforward and no pressure.', name: 'Sample reviewer', meta: 'Showroom', rating: 5 },
      ],
    },
    {
      kind: 'crossSell',
      title: 'Steel Rolex sports watches in stock',
      mode: 'addons',
      note: 'Same reference and similar steel Rolex sports models in the same price band, all in stock now.',
      items: [
        { title: 'Rolex Submariner No-Date 124060 (Oct. 2025)', price: 13493.31, detail: 'Black, 41 mm steel, box & papers', image: 101, url: 'https://collectorswatches.com/products/oct-2025-rolex-submariner-124060-black-41mm-stainless-steel-watch-box-papers' },
        { title: 'Rolex Submariner No-Date 114060 LN', price: 10493.01, detail: 'Black ceramic bezel, 40 mm steel', image: 102, url: 'https://collectorswatches.com/products/rolex-submariner-no-date-114060-ln-ceramic-40mm-black-stainless-steel-watch-2' },
        { title: 'Rolex Submariner Date 126610 LV “Kermit” (2024)', price: 14193.41, detail: 'Green ceramic bezel, 41 mm, box & papers', image: 103, url: 'https://collectorswatches.com/products/2024-rolex-submariner-126610-lv-41mm-green-kermit-steel-ceramic-box-papers' },
        { title: 'Rolex Explorer II 226570 (2022)', price: 10793.01, detail: 'Black dial, orange hand, 42 mm, box & papers', image: 104, url: 'https://collectorswatches.com/products/2022-rolex-explorer-ii-226570-black-orange-stainless-steel-42mm-watch-box-papers' },
      ],
    },
    {
      kind: 'faq',
      title: 'Questions about this Submariner',
      items: [
        { q: 'Is it really unworn?', a: 'Yes, it is new old stock and unworn. Minor hairlines are possible from authentication and showroom handling; ask us for extra photos or a video.' },
        { q: 'Is the Rolex warranty still valid?', a: 'The Rolex card is dated May 2021, so the 5-year Rolex warranty ran until May 2026. The movement is covered by our own 1-year warranty.' },
        { q: 'Why are there two prices?', a: 'The card price includes the card-processing fee. Pay by bank wire and that fee is waived, saving $499.72.' },
        { q: 'How fast is shipping?', a: 'Free overnight or two-day shipping within the U.S., with signature confirmation on every watch.' },
        { q: 'Can I return it?', a: 'Yes, within 14 days for online purchases. Returns may carry a restocking fee of up to 5%.' },
        { q: 'Can I see it in person?', a: 'Yes. The watch is at our Massapequa Park, NY showroom; call 516-541-4040 or book an appointment.' },
      ],
    },
    {
      kind: 'cta',
      title: 'Looking for a 124060?',
      body: 'This piece is sold out online. Tell us what you want and a specialist will source the next unworn, full-set Submariner for you.',
      label: 'Find me one like this',
    },
  ],
  signature: {
    kind: 'dossier',
    eyebrow: 'Provenance file',
    title: 'Unworn, full set, on the record',
    body: 'Tested by our certified watchmakers in Massapequa Park. These are the facts we stand behind for this Submariner.',
    ref: 'Ref. 124060 LN · Card dated May 2021',
    seal: 'Authenticated',
    image: 1,
    fields: [
      { label: 'Condition', value: 'New old stock, unworn', verified: true },
      { label: 'Box', value: 'Original Rolex inner and outer box', verified: true },
      { label: 'Papers', value: 'Rolex guarantee card dated May 2021', verified: true },
      { label: 'Rolex warranty', value: '5 years from May 2021, ended May 2026', verified: true },
      { label: 'Our warranty', value: '1-year movement warranty', verified: true },
      { label: 'Bracelet', value: 'Sized to fit up to an 8.00 in wrist', verified: true },
      { label: 'Certificate', value: 'Appraisal & authenticity, on request', verified: true },
    ],
  },
  changes: [
    {
      area: 'Stock state & CTA',
      before: 'The price row and button say “Sold out”, but the description table says “Availability: IN-STOCK”; below sit four equal buttons (Contact to purchase, Make an appointment, Call, Email).',
      after: 'One truthful stock state. Sold-out pieces lead with “Find me one like this” (lead capture with the showroom number); in-stock pieces get one Buy CTA plus one secondary.',
      why: 'Contradictory availability makes buyers doubt the whole listing, and four competing buttons split attention away from the one action that matters.',
    },
    {
      area: 'Warranty claim',
      before: 'A highlighted row reads “Fully-Transferable International Rolex Five-Year Warranty Valid Through May of 2026”, still live in December 2026.',
      after: 'The condition card states the card date (May 2021) and that the Rolex term has ended, and leads with the dealer’s own 1-year movement warranty.',
      why: 'An expired warranty presented as a benefit is a trust and compliance risk on a $12,000+ purchase.',
    },
    {
      area: 'Shipping & returns promises',
      before: 'Icons promise “Free Express Shipping” and “Hassle Free Returns”, but the policies call the card fee a “shipping fee” and allow returns within 14 days with up to a 5% restocking fee.',
      after: 'Accurate delivery (free overnight/two-day, signature) and returns (14 days, up to 5% fee) next to the CTA.',
      why: 'Shoppers who discover a fee after reading “hassle free” abandon or dispute. Stating the real terms near the CTA keeps the trust the icons were meant to create.',
      evidence: 'Baymard via grip.tools: 44% of sites don’t show the return policy on the PDP.',
    },
    {
      area: 'Price presentation',
      before: 'Two stacked prices (“$12,992.93 with Credit Card” in black, “$12,493.21 with Bank Wire” in green), a “Save approximately” line and a separate NY tax note.',
      after: 'One price with a wire/card toggle: wire is the default with a “Save $499.72” badge, and the NY sales-tax note sits under the price as context.',
      why: 'One live price is easier to read than two competing ones, and the toggle shows the saving as a choice instead of a puzzle.',
      evidence: 'Baymard via grip.tools: 67% of sites omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Title',
      before: 'The H1 is an all-caps SEO string: “UNWORN PAPERS Rolex Submariner 41mm Ceramic No-Date Black Steel 124060 LN BOX”, five lines on desktop.',
      after: '“Rolex Submariner No-Date 41 mm” as the title; reference, bezel, bracelet and “box & papers” in the subtitle and badges.',
      why: 'Readable titles are scanned faster; condition and set belong in badges, not jammed into the name.',
    },
    {
      area: 'Gallery',
      before: '3 images: a front packshot, the box and the warranty card; no wrist shot, side profile, clasp or caseback.',
      after: 'Front packshot first (eager-loaded), the box and card, then three on-brand graphics built from the store’s own photos and listing data: a zoomed dial-and-bezel detail, a size-and-fit card (41 mm, fits up to 8.00 in) and a “what comes with it” set list.',
      why: 'For an unworn claim, close-ups and the full set are the proof, and size is the next question. A shoot of this exact piece (on wrist, clasp, caseback) would strengthen it further.',
      evidence: 'Amazon recommends ≥6 images + video; Nightjar 2026: the typical Shopify store shows 4 photos per product. Baymard: 37% lack in-scale images.',
    },
    {
      area: 'Spec table',
      before: 'A 20-row table in mixed red, blue and bold styles, with condition, box, papers, guarantee and a 300-word “About Us” all inside the spec table.',
      after: 'Split into a condition card, a “what comes with it” list, a clean specs table, and a dealer-story section with four benefits.',
      why: 'Grouping by the buyer’s questions (condition, set, specs, who you buy from) makes the page scannable on mobile.',
    },
    {
      area: 'Reviews',
      before: 'A Google widget (4.7, 310 reviews) appears below the trust icons, far under the buy box; the rating is not visible above the fold.',
      after: 'The 4.7 rating and review count sit above the title and link to the reviews section.',
      why: 'Social proof matters most at the moment of decision, next to the price.',
      evidence: 'Spiegel Research Center: purchase likelihood peaks at 4.0–4.7 stars; products with reviews convert far better than those without.',
    },
    {
      area: 'Brand treatment',
      before: 'Dawn 7 with Roboto Condensed everywhere and bright blue links; the gold-on-royal-blue logo is the only heritage cue.',
      after: 'Playfair Display headings and DM Sans body on warm ivory, royal-blue CTA with gold text taken from the logo, softer corners for a showroom feel.',
      why: 'A dealer established in 1946 should look like one; typography and colour carry that credibility before any copy is read.',
    },
  ],
};

export default collectorsWatches;

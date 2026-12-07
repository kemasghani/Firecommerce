import type { PdpRevamp } from '../types';

/**
 * Affordable Swiss Watches (ASW), Audemars Piguet Code 11.59 Perpetual Calendar 26394OR.OO.D027KB.01.
 * Sources: /products/audemars-piguet-code-11-59-perpetual-calendar-ref-26394or-oo-d027kb-01(.json), PDP spec table
 * and announcement bar, JSON-LD (USD), /policies/shipping-policy, /policies/refund-policy, footer links
 * (Authenticity Pledge, How We Authenticate, Consignment). Captured 7 Dec 2026.
 */
const affordableSwiss: PdpRevamp = {
  store: {
    slug: 'affordable-swiss',
    name: 'Affordable Swiss Watches',
    domain: 'affordableswisswatchesinc.com',
    pdpUrl: 'https://affordableswisswatchesinc.com/products/audemars-piguet-code-11-59-perpetual-calendar-ref-26394or-oo-d027kb-01',
    country: 'US (NYC)',
    priority: 'Tinggi',
    category: 'Jam tangan mewah bekas',
    theme: 'Dawn 3.0.0',
    revenue: '$4.4M',
    auditNote: 'Produk luxury tapi tampil template: font default Assistant, H1 berupa keyword SEO panjang, banner kecil.',
  },
  strategy:
    'Sell an $850,000 watch like a private-client dealer: a clean model title, condition and warranty up front, insured delivery and returns beside one clear request CTA, and a specialist one tap away.',
  brand: {
    font: 'luxury',
    colors: {
      bg: '#f6f5f2',
      surface: '#ffffff',
      ink: '#0e1630',
      muted: '#4a5068',
      line: '#dcdad3',
      accent: '#9a5b3f',
      cta: '#0e1a3d',
      ctaInk: '#ffffff',
    },
    radius: 'sharp',
    wordmark: 'ASW · Affordable Swiss Watches',
    wordmarkStyle: 'caps',
    art: { direction: 'vault', deep: '#0b1430', deepInk: '#f6f5f2', tint: '#ece9e1' },
    announcement: { text: 'Speak to a specialist: call or text (917) 565-8053', verified: true, source: 'PDP announcement bar' },
    nav: ['Rolex', 'Brands', 'New arrivals', 'Pre-owned certified'],
  },
  product: {
    collection: 'Audemars Piguet',
    title: 'Audemars Piguet Code 11.59 Perpetual Calendar',
    subtitle: 'Ref. 26394OR.OO.D027KB.01 · 41 mm 18k pink gold · blue aventurine dial',
    vendor: 'Audemars Piguet',
    currency: 'USD',
    images: [
      { n: 1, alt: 'Audemars Piguet Code 11.59 Perpetual Calendar in pink gold with blue aventurine dial and blue strap, front view', role: 'packshot' },
      { n: 3, alt: 'Dial macro: blue aventurine with month, day and date subdials, moon phase and pink gold hands', role: 'detail' },
      { n: 2, alt: 'Three-quarter view of the 41 mm 18-carat pink gold case, crown and lacquered blue inner bezel', role: 'detail' },
      { n: 4, alt: 'Blue rubber-coated textured strap and pink gold lug of the Code 11.59', role: 'detail' },
      { n: 201, alt: 'Graphic: the Code 11.59 packshot with its key figures: 41 mm case, calibre 5134, 40 h power reserve, 20 m water resistance', role: 'scale', designed: true },
      { n: 202, alt: 'Graphic: zoomed crop of the blue aventurine dial showing the astronomical moon phase and calendar subdials', role: 'detail', designed: true },
    ],
    options: [],
    variants: [{ options: [], price: 850000, available: true }],
    highlights: [
      'Unworn, listed as new',
      'Balance of 2-year AP international warranty',
      'Calibre 5134 perpetual calendar, 40 h reserve',
      'Fully insured FedEx, signature required',
    ],
    summary:
      'An unworn Code 11.59 Perpetual Calendar in 18-carat pink gold: a blue aventurine dial with astronomical moon, week, day, date, month and leap-year indications, on a blue rubber-coated strap with a pink gold pin buckle.',
    badges: ['Unworn', 'Discontinued reference'],
    priceNote: { text: 'Price in USD · free fully insured FedEx Standard shipping on orders over $50,000', verified: true, source: '/policies/shipping-policy' },
  },
  buyBox: {
    ctaLabel: 'Request to purchase',
    secondaryCta: { label: 'Speak to a specialist', note: 'Call or text (917) 565-8053 · sales@aswincnyc.com' },
    quantity: false,
    delivery: {
      text: 'Ships within 48–72 hours of payment via fully insured FedEx, signature required. Free Standard delivery (3–5 business days) on orders over $50,000.',
      verified: true,
      source: '/policies/shipping-policy',
    },
    returns: {
      text: 'If the watch is not as described, request a return in writing within 48 hours of delivery.',
      verified: true,
      source: '/policies/refund-policy',
    },
    guarantee: {
      text: 'Balance of the 2-year Audemars Piguet international warranty, extendable when the watch is registered online.',
      verified: true,
      source: 'PDP specifications (Warranty row)',
    },
    trust: [
      { icon: 'shield', label: 'Authenticity Pledge', verified: true },
      { icon: 'truck', label: 'Insured FedEx, signed delivery', verified: true },
      { icon: 'badge-check', label: 'AP warranty balance', verified: true },
      { icon: 'phone', label: 'Specialist by phone or text', verified: true },
    ],
  },
  modules: [
    {
      kind: 'condition',
      title: 'Condition & set',
      grade: 'Unworn',
      gradeScale: ['Unworn', 'Excellent', 'Very good', 'Good'],
      items: [
        { label: 'Condition', value: 'Unworn (listed as new)' },
        { label: 'Warranty', value: 'Balance of 2-year Audemars Piguet international warranty' },
        { label: 'Reference status', value: 'Discontinued' },
        { label: 'Box & papers', value: 'Confirm with a specialist' },
      ],
      note: { text: 'Box, papers and warranty-card date are not stated on the listing; confirm and show them before launch.', verified: false },
    },
    {
      kind: 'stats',
      items: [
        { value: '41 mm', label: '18-carat pink gold case', verified: true },
        { value: '5134', label: 'selfwinding calibre', verified: true },
        { value: '40 h', label: 'power reserve', verified: true },
        { value: '38', label: 'jewels', verified: true },
      ],
    },
    {
      kind: 'specs',
      title: 'Specifications',
      groups: [
        {
          name: 'Watch',
          rows: [
            ['Make', 'Audemars Piguet'],
            ['Model', 'Code 11.59 Perpetual Calendar'],
            ['Reference', '26394OR.OO.D027KB.01'],
            ['Diameter', '41 mm'],
            ['Case', '18-carat pink gold'],
            ['Dial', 'Blue aventurine, 18-carat pink gold applied markers and hands'],
            ['Bezel', 'Fixed, 18-carat pink gold; lacquered blue inner bezel'],
            ['Crystal', 'Glareproofed sapphire crystal and caseback'],
            ['Water resistance', '20 m'],
          ],
        },
        {
          name: 'Movement & functions',
          rows: [
            ['Calibre', '5134, selfwinding'],
            ['Jewels', '38'],
            ['Power reserve', '40 h'],
            ['Functions', 'Perpetual calendar with week, day, date, astronomical moon, month, leap year, hours and minutes'],
          ],
        },
        {
          name: 'Strap',
          rows: [
            ['Strap', 'Blue rubber-coated strap'],
            ['Clasp', '18-carat pink gold pin buckle'],
          ],
        },
      ],
    },
    {
      kind: 'steps',
      proposed: true,
      title: 'From request to your wrist',
      intro: 'A watch at this level is a conversation, not a cart. Here is exactly what happens after you press Request.',
      items: [
        { title: 'Request', body: 'Send a request or call/text (917) 565-8053. A specialist confirms availability, condition and the full set.' },
        { title: 'Pay securely', body: 'Bank wire (fully refundable if a return is approved) or card. Card payments carry a non-refundable processing fee of 3.5% (5% for Amex and international cards).' },
        { title: 'Insured dispatch', body: 'Shipped within 48–72 hours of payment with fully insured FedEx. A signature is required; you can also collect from a FedEx Office.' },
        { title: '48-hour inspection', body: 'Inspect the watch on arrival. If it is not as described, request a return in writing within 48 hours.' },
      ],
    },
    {
      kind: 'benefits',
      title: 'The ASW standard',
      items: [
        { icon: 'shield', title: 'Authenticity Pledge', body: 'Every watch is covered by our Authenticity Pledge; see how we authenticate before you buy.' },
        { icon: 'badge-check', title: 'Manufacturer warranty', body: 'This piece carries the balance of its 2-year Audemars Piguet international warranty, extendable online.' },
        { icon: 'truck', title: 'Insured to your door', body: 'FedEx, fully insured and signature-only. We only ship where full insurance cover is available.' },
        { icon: 'refresh', title: 'Trade & consign', body: 'Trade-ins and consignment are handled by the same specialists, so you can part-exchange toward this watch.' },
      ],
    },
    {
      kind: 'faq',
      title: 'Before you request',
      items: [
        { q: 'Is the watch unworn?', a: 'Yes. The listing describes it as unworn. Ask a specialist for close-up photos and the warranty-card date before you buy.' },
        { q: 'What warranty comes with it?', a: 'The balance of the 2-year Audemars Piguet international warranty, which can be extended when the watch is registered online.' },
        { q: 'How fast and how safe is delivery?', a: 'Orders ship within 48–72 hours of payment via fully insured FedEx with a signature required. On orders over $50,000 Standard shipping (3–5 business days) is free; Express (1–2 business days) is $149.' },
        { q: 'Do you ship internationally?', a: 'Yes, via FedEx International to countries where full insurance is available (e.g. Canada $195, UK/Hong Kong $247). Import duties and taxes are paid by the buyer.' },
        { q: 'Can I return it?', a: 'Returns are accepted only if the watch is not as described, requested in writing within 48 hours of delivery and approved before shipping back. Change-of-mind returns are not accepted.' },
        { q: 'How can I pay?', a: 'Bank wire or card. Card payments carry a non-refundable 3.5% processing fee (5% for Amex and internationally issued cards); wire payments are fully refundable on an approved return.' },
      ],
    },
    {
      kind: 'cta',
      title: 'Your Code 11.59, one call away',
      body: 'A specialist will confirm availability, the full set and delivery to your door, usually by phone or text.',
      label: 'Request to purchase',
    },
  ],
  signature: {
    kind: 'dossier',
    eyebrow: 'The file on this piece',
    title: 'What we can put in writing',
    body: 'Every fact below is from this listing. Anything still to confirm is marked, and a specialist will settle it before you pay.',
    ref: 'Ref. 26394OR.OO.D027KB.01 · 41 mm 18k pink gold',
    seal: 'Authenticity Pledge',
    image: 1,
    fields: [
      { label: 'Condition', value: 'Unworn, listed as new', verified: true },
      { label: 'Warranty', value: 'Balance of the 2-year Audemars Piguet international warranty', verified: true },
      { label: 'Movement', value: 'Selfwinding calibre 5134, 38 jewels, 40 h', verified: true },
      { label: 'Reference', value: 'Discontinued', verified: true },
      { label: 'Box & papers', value: 'To confirm with a specialist', verified: false },
      { label: 'Delivery', value: 'Fully insured FedEx, signature required', verified: true },
    ],
  },
  changes: [
    {
      area: 'Title & typography',
      before: 'The H1 is the full SEO string “Audemars Piguet Code 11.59 PERPETUAL CALENDAR Ref# 26394OR.OO.D027KB.01” in default Assistant; on desktop it wraps to six lines and splits the reference mid-word (“D027K / B.01”).',
      after: 'A short Brand + model title in Cormorant, with reference, case and dial as a quiet subtitle and the reference kept intact.',
      why: 'An $850,000 watch has to look like a private-client listing. A readable title is also what shoppers scan at thumbnail and tab size.',
      evidence: 'Prospect audit: default Assistant font and long SEO-keyword H1 on a luxury product.',
    },
    {
      area: 'Primary CTA',
      before: 'A single black “INQUIRE FOR AVAILABILITY” button under a quantity stepper (quantity for a one-off watch), with no hint of what happens after clicking.',
      after: 'One “Request to purchase” CTA, “Speak to a specialist” with phone/text as the secondary action, no quantity, and a 4-step “how buying works” section.',
      why: 'High-ticket buyers convert through a specialist. Spelling out the next step removes the uncertainty that stops people from sending an inquiry.',
    },
    {
      area: 'Delivery & returns',
      before: '“Shipping calculated at checkout.” under the price; shipping and return terms sit in collapsed accordions at the bottom of the buy box.',
      after: 'Free insured FedEx over $50,000, the 48–72 h dispatch, signature-only delivery and the 48-hour not-as-described return sit right beside the CTA.',
      why: 'Insured, signed delivery is the main risk question for a six-figure order; answering it next to the CTA removes the reason to leave and ask.',
      evidence: 'Baymard via grip.tools: 44% of sites don’t show the return policy on the PDP; 67% omit a total-cost estimate near the buy button.',
    },
    {
      area: 'Condition & warranty',
      before: '“Unworn” only appears inside the Description accordion; the AP warranty is the last row of a 16-row spec table; box and papers are not mentioned anywhere.',
      after: 'A condition card (Unworn grade, warranty balance, discontinued reference, box & papers) directly under the fold, with stat tiles for the key specs.',
      why: 'Condition, warranty and full set drive the value of a luxury watch. Burying them makes the price look unexplained.',
    },
    {
      area: 'Gallery',
      before: '4 images, all brand-style renders (front, side, dial, strap) on white; no wrist shot, no caseback, no box and papers.',
      after: 'Front packshot first (eager-loaded), dial macro, case and strap, then two on-brand graphics built from the store’s own photos and spec table: a size card (41 mm, calibre 5134, 40 h, 20 m) and a zoomed moon-phase dial detail.',
      why: 'Renders can be found anywhere; size and complications have to be readable without opening the spec table. A shoot of this exact piece (on wrist, caseback, box and papers) would prove it is in hand and is the next step.',
      evidence: 'Baymard via grip.tools: 37% lack in-scale images and 31% lack an “included accessories” image. Nightjar 2026: typical Shopify store shows 4 photos per product.',
    },
    {
      area: 'Payment transparency',
      before: 'A “Pay later with Klarna” banner sits under an $850,000 price, while the 3.5–5% non-refundable card fee is only mentioned inside the refund policy.',
      after: 'The Klarna widget is removed; wire vs card and the card fee are explained in the buying steps and FAQ.',
      why: 'An irrelevant financing widget cheapens the listing, and a fee discovered after paying damages trust and invites chargebacks.',
    },
    {
      area: 'Mobile above the fold',
      before: 'Two announcement bars (phone/email plus an SMS legal notice) and a three-line breadcrumb push the title below the first screen; WhatsApp and Chat bubbles cover the title.',
      after: 'One slim announcement bar, no breadcrumb wall, and the title, price and CTA visible within the first scroll; contact lives in the buy box.',
      why: 'On mobile the first screen has to show what it is and what it costs.',
      evidence: 'Baymard via grip.tools: mobile PDP UX is worse than desktop (62% vs 52% mediocre or worse).',
    },
    {
      area: 'Brand treatment',
      before: 'Generic Dawn 3.0 look: white page, black button, Assistant font; the navy ASW logo is the only brand signal.',
      after: 'Midnight navy and rose-gold accents taken from the logo, Cormorant headings with Montserrat body, sharp corners.',
      why: 'Luxury buyers judge credibility from presentation before they read a spec.',
    },
  ],
};

export default affordableSwiss;

/**
 * Industry research behind the homepage's "why the product page" section. Every figure was read on the
 * source page (checked 2026-12-07) and carries that source; nothing here is ours or estimated.
 * Figures we could not trace to a primary source (e.g. "53% leave after 3 s") are deliberately left out.
 */

export interface Source {
  name: string;
  year: string;
  url: string;
}

export interface Bar {
  label: string;
  /** Percent (0–100) unless the chart says otherwise. */
  value: number;
}

const baymardCart: Source = { name: 'Baymard Institute, cart abandonment', year: '2026', url: 'https://baymard.com/lists/cart-abandonment-rate' };
const baymardPdp: Source = { name: 'Baymard Institute, product page benchmark (155+ sites)', year: '2026', url: 'https://baymard.com/research/product-page' };
const deloitte: Source = {
  name: 'Deloitte, Milliseconds Make Millions (37 brands, 30M+ sessions)',
  year: '2020',
  url: 'https://web.dev/case-studies/milliseconds-make-millions',
};
const soasta: Source = {
  name: 'Google/SOASTA research, cited in Deloitte’s Milliseconds Make Millions',
  year: '2017',
  url: 'https://www.deloitte.com/content/dam/assets-zone2/ie/en/docs/services/consulting/2023/Milliseconds_Make_Millions_report.pdf',
};
const spiegel: Source = { name: 'Spiegel Research Center with PowerReviews', year: '2017', url: 'https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales' };
const powerReviews: Source = { name: 'PowerReviews survey of 8,153 US shoppers', year: '2023', url: 'https://www.powerreviews.com/power-of-reviews-2023' };
const littledata: Source = {
  name: 'Littledata Shopify benchmark, 458 stores, Aug–Nov',
  year: '2026',
  url: 'https://www.littledata.io/average/ecommerce-conversion-rate-(all-devices)',
};

/** Why shoppers abandon a cart (share of shoppers who abandoned, “just browsing” excluded). */
export const abandonment = {
  rate: 70.22,
  rateLabel: 'of online carts are abandoned (average of 50 studies)',
  reasons: [
    { label: 'Extra costs too high (shipping, tax, fees)', value: 40 },
    { label: 'Delivery was too slow', value: 20 },
    { label: 'Didn’t trust the site with card details', value: 19 },
    { label: 'Had to create an account', value: 18 },
    { label: 'Returns policy wasn’t satisfactory', value: 13 },
    { label: 'Couldn’t see the total cost up front', value: 12 },
  ] satisfies Bar[],
  /** Which of these a product page can answer before checkout. */
  pdpAnswers: ['Extra costs too high (shipping, tax, fees)', 'Delivery was too slow', 'Didn’t trust the site with card details', 'Returns policy wasn’t satisfactory', 'Couldn’t see the total cost up front'],
  source: baymardCart,
};

/** How often leading sites get the product page wrong. */
export const pdpGaps = {
  headline: { value: 62, label: 'of leading mobile sites have “mediocre” or worse product page UX' },
  items: [
    { label: 'don’t show a total cost estimate near “Buy”', value: 67 },
    { label: 'don’t use buttons for size selection', value: 57 },
    { label: 'don’t show or link the return policy on the product page', value: 44 },
    { label: 'don’t provide in-scale images', value: 37 },
  ] satisfies Bar[],
  source: baymardPdp,
};

/** Speed: how load time moves bounce and conversion. */
export const speed = {
  bounce: [
    { label: '1 s → 3 s', value: 32 },
    { label: '1 s → 5 s', value: 90 },
    { label: '1 s → 6 s', value: 106 },
    { label: '1 s → 10 s', value: 123 },
  ] satisfies Bar[],
  bounceLabel: 'Increase in the probability of a bounce as load time grows',
  bounceSource: soasta,
  tenth: [
    { value: '+8.4%', label: 'conversions in retail, mobile' },
    { value: '+9.2%', label: 'average order value in retail, mobile' },
  ],
  tenthLabel: 'from 0.1 s faster across all four speed metrics',
  tenthSource: deloitte,
};

/** Reviews on the product page. */
export const reviews = {
  lift: { value: '270%', label: 'more likely to be bought: a product with five reviews vs one with none' },
  peak: { value: '4.0–4.7', label: 'is where purchase likelihood peaks, not at a perfect 5.0' },
  liftSource: spiegel,
  noReviews: { value: 45, label: 'of shoppers won’t buy a product with no ratings or reviews' },
  noReviewsSource: powerReviews,
};

/** Median Shopify conversion rate by industry (%), and where the top 10% sit. */
export const benchmarks = {
  median: 1.4,
  top10: 4.1,
  industries: [
    { label: 'Health & supplements', value: 2.8 },
    { label: 'Beauty & skincare', value: 2.8 },
    { label: 'Food & beverage', value: 2.1 },
    { label: 'Fashion & apparel', value: 1.1 },
    { label: 'Home & furniture', value: 1.0 },
    { label: 'Jewelry & accessories', value: 0.9 },
  ] satisfies Bar[],
  source: littledata,
};

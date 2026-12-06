/**
 * ROI calculator math: pure, typed, no DOM. The page renders the defaults at build time with
 * `computeRoi(ROI_DEFAULTS)` and the browser script calls the same function on every input, so the
 * numbers before and after hydration always agree.
 *
 * Model (matches the original calculator):
 * - orders = sessions × conversion rate; revenue = orders × AOV
 * - lifts apply to conversion rate and AOV independently
 * - extra ad spend keeps today's MER (revenue ÷ ad spend), so spend grows with revenue
 */

export interface RoiInputs {
  /** Monthly sessions. */
  sessions: number;
  /** Conversion rate in percent, e.g. 1.3 for 1.3%. */
  conversionRate: number;
  /** Average order value in dollars. */
  aov: number;
  /** Monthly ad spend in dollars. */
  adSpend: number;
  /** Gross margin in percent. */
  grossMargin: number;
  /** Monthly CRO investment in dollars. */
  investment: number;
  /** Conversion-rate lift in percent (slider, 0–50). */
  crLift: number;
  /** AOV lift in percent (slider, 0–50). */
  aovLift: number;
}

export interface RoiResult {
  newConversionRate: number;
  newAov: number;
  monthlyRevenueIncrease: number;
  yearlyRevenueIncrease: number;
  monthlyProfitIncrease: number;
  /** Profit lift ÷ investment. `null` when there's no investment to divide by. */
  roiMultiple: number | null;
  cacBefore: number;
  cacAfter: number;
  extraAdSpend: number;
}

export const ROI_DEFAULTS: RoiInputs = {
  sessions: 200_000,
  conversionRate: 1.3,
  aov: 150,
  adSpend: 250_000,
  grossMargin: 60,
  investment: 8_500,
  crLift: 10,
  aovLift: 10,
};

export const MAX_LIFT = 50;

const safe = (n: number) => (Number.isFinite(n) && n > 0 ? n : 0);

export function computeRoi(raw: RoiInputs): RoiResult {
  const sessions = safe(raw.sessions);
  const cr = safe(raw.conversionRate) / 100;
  const aov = safe(raw.aov);
  const spend = safe(raw.adSpend);
  const margin = safe(raw.grossMargin) / 100;
  const investment = safe(raw.investment);
  const lc = Math.min(safe(raw.crLift), MAX_LIFT) / 100;
  const la = Math.min(safe(raw.aovLift), MAX_LIFT) / 100;

  const ordersBefore = sessions * cr;
  const ordersAfter = ordersBefore * (1 + lc);
  const revenueBefore = ordersBefore * aov;
  const revenueAfter = ordersAfter * aov * (1 + la);
  const monthlyRevenueIncrease = revenueAfter - revenueBefore;
  const monthlyProfitIncrease = monthlyRevenueIncrease * margin;

  return {
    newConversionRate: cr * 100 * (1 + lc),
    newAov: aov * (1 + la),
    monthlyRevenueIncrease,
    yearlyRevenueIncrease: monthlyRevenueIncrease * 12,
    monthlyProfitIncrease,
    roiMultiple: investment ? monthlyProfitIncrease / investment : null,
    cacBefore: ordersBefore ? spend / ordersBefore : 0,
    cacAfter: ordersAfter ? spend / ordersAfter : 0,
    extraAdSpend: revenueBefore ? (spend * revenueAfter) / revenueBefore - spend : 0,
  };
}

/**
 * Reads what people actually type: "200,000", "200.000", "1,3" and "1.3" all work.
 * In percent fields a lone comma is always a decimal separator.
 */
export function parseNumber(text: string, percent = false): number {
  let s = text.replace(/[^0-9.,]/g, '');
  const c = s.lastIndexOf(',');
  const d = s.lastIndexOf('.');
  if (c > -1 && d > -1) s = c > d ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
  else if (c > -1) s = !percent && /^[1-9]\d{0,2}(,\d{3})+$/.test(s) ? s.replace(/,/g, '') : s.replace(',', '.');
  else if (!percent && /^[1-9]\d{0,2}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  const n = parseFloat(s);
  return Number.isNaN(n) ? 0 : n;
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const usdCents = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
const plain = (digits: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: digits });
const num0 = plain(0);
const num1 = plain(1);
const num2 = plain(2);

/** Every string the UI shows, keyed by output name. Shared by the build-time render and the script. */
export function formatRoi(inputs: RoiInputs, r: RoiResult) {
  return {
    rev: `+ ${usd.format(r.monthlyRevenueIncrease)}`,
    rev12: `+ ${usd.format(r.yearlyRevenueIncrease)}`,
    profit: `+ ${usd.format(r.monthlyProfitIncrease)}`,
    roi: r.roiMultiple === null ? '–' : `${num1.format(r.roiMultiple)}x`,
    cac: `${usd.format(r.cacBefore)} → ${usd.format(r.cacAfter)}`,
    extra: `+ ${usd.format(r.extraAdSpend)}`,
    crChange: `Conversion rate ${num2.format(inputs.conversionRate)}% → ${num2.format(r.newConversionRate)}%`,
    aovChange: `Order value ${usdCents.format(inputs.aov)} → ${usdCents.format(r.newAov)}`,
  } satisfies Record<string, string>;
}

export type RoiOutputKey = keyof ReturnType<typeof formatRoi>;

/** Formats an input value for display after blur (e.g. 200000 → "200,000"). */
export function formatInput(n: number, decimals: number): string {
  return decimals === 0 ? num0.format(n) : plain(decimals).format(n);
}

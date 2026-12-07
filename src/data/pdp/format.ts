import type { Currency } from './types';

const locales: Record<Currency, string> = { USD: 'en-US', AUD: 'en-AU', GBP: 'en-GB', CAD: 'en-CA' };
const cache = new Map<string, Intl.NumberFormat>();

/** "$1,299" / "£45.00": whole numbers drop the cents (luxury/high-ticket convention). Shared by build and client. */
export function money(value: number, currency: Currency): string {
  const whole = Number.isInteger(value);
  const key = `${currency}${whole}`;
  if (!cache.has(key)) {
    cache.set(key, new Intl.NumberFormat(locales[currency], { style: 'currency', currency, minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }));
  }
  return cache.get(key)!.format(value);
}

/** Rating as the store shows it: 4.96 stays 4.96 (never rounded up to 5.0); whole numbers get one decimal. */
export const ratingText = (average: number): string => (Number.isInteger(average) ? average.toFixed(1) : String(Number(average.toFixed(2))));

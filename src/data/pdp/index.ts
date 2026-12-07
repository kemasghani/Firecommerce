/** Registry of all store revamps, in the prospect list's order. */
import type { Brand, PdpRevamp } from './types';

/** PDF order (#1–#20). */
export const order = [
  'glass-slipper', 'body-basics', 'alsurplus', 'alabama-appliance', 'affordable-swiss',
  'elsewhere-pods', 'kachel', 'oppspot', 'hayaa', 'wicked-gear',
  'kloth', 'dovetail-social', 'collectors-watches', 'fare-dinkum', 'pinkhill',
  'maddaloni', 'vsr-imports', 'hella-heels', 'really-well-made', 'lume',
] as const;

const modules = import.meta.glob<PdpRevamp>('./stores/*.ts', { eager: true, import: 'default' });
const bySlug = new Map(Object.values(modules).map((r) => [r.store.slug, r]));

/** All revamps that exist, in PDF order. */
export const revamps: PdpRevamp[] = order.flatMap((slug) => bySlug.get(slug) ?? []);

/** Neutral look for the overview and compare pages (our report, not a store). */
export const reportBrand: Brand = {
  font: 'modern',
  colors: { bg: '#f6f5f2', surface: '#ffffff', ink: '#16181d', muted: '#565a63', line: '#e2e0da', accent: '#3b4cca', cta: '#16181d', ctaInk: '#ffffff' },
  radius: 'soft',
  wordmark: 'PDP Revamp',
  art: { direction: 'studio', deep: '#16181d', deepInk: '#f6f5f2', tint: '#eeece6' },
  nav: [],
};

/** The prospect list's priority (Indonesian) as shown on the English report pages. */
export const priorityLabel = (p: PdpRevamp['store']['priority']) => (p === 'Tinggi' ? 'High priority' : 'Medium priority');

/**
 * The product sold on the homepage: Claude skill files (.md) plus the full course, through a Polar checkout.
 * Copy here only states what the owner told us.
 * Pricing: the product costs `price` ($199) in Polar. The promo code is a real Polar discount, and the countdown on the
 * page runs to `promo.endsAt`, which must equal that discount's `ends_at` in Polar: change both together. Never a
 * timer that restarts per visitor or a code that keeps working after the timer ends (fake urgency is misleading under
 * Australian Consumer Law and in the other markets). After `endsAt` the page shows $199 and no code, even before a
 * rebuild.
 */
export const offer = {
  eyebrow: 'Claude skills + full course',
  title: 'Rebuild your product pages with our Claude skills',
  body: 'Claude skill files for auditing and redesigning Shopify product pages, plus the full course on how to use them.',
  includes: [
    { kind: 'file', title: 'Claude skill files', body: '.md files to load into Claude' },
    { kind: 'course', title: 'The full course', body: 'Unlocked when you buy' },
  ],
  label: 'What you get',
  /** The product's price in Polar, in US dollars. */
  price: 199,
  promo: {
    code: 'WELCOME99',
    /** price with the code: Polar discount "Welcome offer: $100 off" */
    price: 99,
    endsAt: '2026-12-08T19:11:00Z',
    label: 'Code',
    endsIn: 'Code ends in',
    copy: 'Copy code',
    copied: 'Copied',
    failed: 'Copy failed',
    note: 'Code already filled in at checkout.',
  },
  note: 'Pay once, in US dollars.',
  /** The Polar checkout link (https://buy.polar.sh/…). Empty: no buy button is shown. */
  checkout: 'https://buy.polar.sh/polar_cl_jkism1JTFK6NGHPWibMRs0YpTMlNdONk1C39t3wSzDW',
  buy: 'Get the skills + course',
  /** the button while the code is on */
  buyPromo: 'Get it for $99',
  soon: 'Checkout opens soon',
  secure: 'Secure checkout by Polar',
  /** /thanks/: where Polar sends the buyer after paying (the checkout link's success URL). */
  thanks: {
    eyebrow: 'Payment received',
    title: 'Thank you. You are in.',
    body: 'Polar has emailed your receipt. Your skill files and course access go to the same email address. Nothing there? Check spam, then write to us.',
    home: 'Back to the homepage',
  },
  /** The agency service, now under the offer. */
  agency: { label: 'Rather have us do it?', link: 'Send us a product page' },
};

/** `$99`: no decimals for whole amounts. */
export const money = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

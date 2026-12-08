/**
 * The product sold on the homepage: Claude skill files (.md) plus the full course, through a Polar checkout.
 * Copy here only states what the owner told us. Pricing rule (Australian Consumer Law and the other markets):
 * $199 is struck through only as a launch price, and `price.note` must stay true. When launch ends, set `was` to
 * undefined and `now` to the real price; never leave a "was" price the product does not return to.
 */
export const offer = {
  eyebrow: 'Claude skills + full course',
  title: 'Rebuild your product pages with our Claude skills',
  body: 'Claude skill files for auditing and redesigning Shopify product pages, plus the full course on how to use them.',
  includes: [
    { title: 'Claude skill files (.md)', body: 'Download them, load them into Claude and run them on your own store.' },
    { title: 'Full course, unlocked', body: 'Access comes with your purchase.' },
  ],
  price: {
    was: 199 as number | undefined,
    now: 99,
    badge: 'Launch price',
    note: 'Goes to $199 after launch. Pay once, in US dollars.',
  },
  /** The Polar checkout link (https://buy.polar.sh/…). Empty: no buy button is shown. */
  checkout: 'https://buy.polar.sh/polar_cl_jkism1JTFK6NGHPWibMRs0YpTMlNdONk1C39t3wSzDW',
  buy: 'Get the skills + course',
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

/**
 * Copy for /contact: the review request form, the live request ticket beside it, and the email the form sends us.
 * Imported by the page and by the Worker (worker/index.ts), so it has no imports of its own.
 */

export const contactPage = {
  title: 'Book a Shopify Product Page Consultation | FireCommerce',
  description: 'Book a consultation with FireCommerce. Start with one Shopify product page: we reply with where it loses shoppers and what we would change first.',
  eyebrow: 'Contact',
  heading: 'Book a consultation',
  body: 'Start with the product page that matters most. We reply by email with where it loses shoppers and what we would change first.',
  markets: 'For Shopify brands in the UAE, Australia, the Philippines and Malaysia.',
  orWrite: 'Or write to',
  mailSubject: 'Product page review',
};

/** The form, top to bottom. Field names are the wire format the Worker reads. */
export const contactForm = {
  label: 'Review request',
  url: {
    label: 'The product page',
    start: 'Start here',
    hint: 'Copy it from your browser\'s address bar. Your best seller, or the page your ads point to.',
    paste: ['Paste', ' link'] as const,
    placeholder: 'yourstore.com/products/name',
    error: 'Paste the link to one product page, like yourstore.com/products/name.',
  },
  traffic: {
    legend: 'Where its shoppers come from',
    hint: 'Optional. Pick any that apply.',
    options: ['Paid social', 'Google ads', 'Email and SMS', 'Organic search', 'Not sure yet'],
  },
  tried: {
    label: 'What you already tried on it',
    hint: 'Optional. New photos, a review app, a bundle offer: anything helps.',
  },
  name: { label: 'Your name', hint: 'Optional.' },
  email: {
    label: 'Your email',
    hint: 'We reply from hello@fireecommerce.com.',
    error: 'Enter an email address we can reply to, like you@yourstore.com.',
  },
  submit: 'Send for review',
  sending: 'Sending',
  note: 'No mailing list. We use what you send only to reply.',
  privacy: 'Privacy policy',
  /** Shown when the send fails: everything typed stays, and a prefilled email is offered instead. */
  failed: 'That did not send. What you typed is still here: try again, or',
  failedLink: 'send it from your email app',
  sent: {
    heading: 'It is on our desk',
    body: (host: string, email: string) => `We will go through ${host} and reply to ${email} from hello@fireecommerce.com.`,
    again: 'Send another page',
    /** The no-JavaScript landing page, which cannot repeat what was typed. */
    plain: 'We will go through your product page and reply from hello@fireecommerce.com.',
    home: 'Back to the homepage',
  },
};

/** The ticket that fills in as the form is typed, then gets stamped when it is sent. */
export const contactTicket = {
  title: 'Product page review',
  rows: { page: 'Page', traffic: 'Traffic', tried: 'Tried', reply: 'Reply to' },
  needs: 'Still needed:',
  needsPage: 'the page link',
  needsEmail: 'your email',
  ready: 'Ready to send',
  stamp: 'Received',
};

/** The email the Worker sends us for each request. Plain text, so nothing a shopper typed can render as markup. */
export const contactMail = {
  from: { email: 'form@fireecommerce.com', name: 'FireCommerce form' },
  subject: (host: string) => `Product page review: ${host}`,
  intro: 'New product page review request',
  rows: { page: 'Page', traffic: 'Traffic', tried: 'Tried', name: 'Name', email: 'Email' },
  none: '(not given)',
  outro: 'Reply to this email to answer them directly.',
};

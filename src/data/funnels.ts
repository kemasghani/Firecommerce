/**
 * Copy and form definitions for the conversion funnels: /contact, /get-proposal, /diagnostic and the
 * ROI calculator. Forms are described as data so the markup (and its native validation) comes from
 * one renderer: `src/components/funnels/FormField.astro`.
 */
import type { Faq } from '@/data/home';
import type { RoiInputs } from '@/components/funnels/roi';

export interface Choice {
  label: string;
  value: string;
}

interface FieldBase {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  /** Full width in two-column grids. */
  wide?: boolean;
}

export type Field =
  | (FieldBase & {
      kind: 'text' | 'email' | 'tel' | 'url';
      autocomplete?: string;
      placeholder?: string;
      minlength?: number;
    })
  | (FieldBase & { kind: 'textarea'; rows?: number; placeholder?: string })
  | (FieldBase & { kind: 'select'; choices: Choice[]; placeholder?: string })
  | (FieldBase & { kind: 'radio' | 'checkbox'; choices: Choice[] });

export interface FormSuccess {
  title: string;
  body: string;
}

/* -------------------------------------------------------------------------- */
/* Shared choices                                                             */
/* -------------------------------------------------------------------------- */

const revenueChoices: Choice[] = [
  { label: 'Less than $1M', value: 'lt-1m' },
  { label: '$1M – $10M', value: '1m-10m' },
  { label: '$10M – $25M', value: '10m-25m' },
  { label: '$25M – $50M', value: '25m-50m' },
  { label: '$50M+', value: '50m-plus' },
];

/* -------------------------------------------------------------------------- */
/* /contact                                                                   */
/* -------------------------------------------------------------------------- */

export const contactPage = {
  title: 'Contact Us | SplitBase',
  description:
    'Can we help with your next CRO project? Need ecommerce landing pages, or a data-driven Shopify design? Get in Touch.',
  heading: "Let's Talk",
  body: 'Get in touch with one of our ecommerce growth experts.',
  address: ['160 Saint Viateur Est, Suite 509', 'Montreal, Quebec', 'H2T 1A8, Canada'],
  fields: [
    { kind: 'text', name: 'name', label: 'Full Name', required: true, autocomplete: 'name' },
    { kind: 'email', name: 'email', label: 'Email Address', required: true, autocomplete: 'email' },
    { kind: 'text', name: 'company', label: 'Company', autocomplete: 'organization' },
    { kind: 'tel', name: 'phone', label: 'Phone', autocomplete: 'tel' },
    { kind: 'textarea', name: 'message', label: 'How can we help?', required: true, rows: 5 },
  ] satisfies Field[],
  submit: 'Send Message',
  success: {
    title: 'Thank you! Your submission has been received!',
    body: 'This is a demo clone, so your message wasn’t sent anywhere. On the real site, a growth expert replies within one business day.',
  } satisfies FormSuccess,
};

/* -------------------------------------------------------------------------- */
/* /get-proposal (multi-step, like the original's Typeform)                   */
/* -------------------------------------------------------------------------- */

export interface ProposalStep {
  title: string;
  hint?: string;
  fields: Field[];
}

export const proposalPage = {
  title: 'Get a Proposal | SplitBase',
  description:
    'Work With Us. Request a Free Proposal and See How We Can Work Together To Increase Your Conversions.',
  heading: 'Get your free, custom proposal',
  body: "Take 30 seconds to enter your information below, after which you'll be able book a free call where we'll discuss your goals, opportunities, and solutions. No pressure. No obligation. Just clarity.",
  steps: [
    {
      title: 'What do you need help with?',
      hint: 'Choose all that apply.',
      fields: [
        {
          kind: 'checkbox',
          name: 'services',
          label: 'Services',
          required: true,
          choices: [
            { label: 'Ecommerce Conversion Optimization (CRO)', value: 'cro' },
            { label: 'Landing Page Design & Optimization', value: 'landing-pages' },
            { label: 'Conversion-Backed Website Redesign', value: 'redesign' },
          ],
        },
      ],
    },
    {
      title: 'Nice to meet you. What’s your name?',
      fields: [
        { kind: 'text', name: 'first-name', label: 'First name', required: true, autocomplete: 'given-name' },
        { kind: 'text', name: 'last-name', label: 'Last name', required: true, autocomplete: 'family-name' },
      ],
    },
    {
      title: 'Where can we reach you?',
      fields: [
        { kind: 'email', name: 'email', label: 'Work email', required: true, autocomplete: 'email', wide: true },
        { kind: 'tel', name: 'phone', label: 'Phone (optional)', autocomplete: 'tel', wide: true },
      ],
    },
    {
      title: 'Tell us about your brand',
      fields: [
        { kind: 'text', name: 'company', label: 'Brand name', required: true, autocomplete: 'organization', wide: true },
        {
          kind: 'url',
          name: 'website',
          label: 'Website',
          required: true,
          autocomplete: 'url',
          placeholder: 'https://yourbrand.com',
          wide: true,
        },
      ],
    },
    {
      title: 'What’s your annual online revenue?',
      fields: [{ kind: 'radio', name: 'revenue', label: 'Annual online revenue', required: true, choices: revenueChoices }],
    },
    {
      title: 'Anything else we should know?',
      hint: 'Goals, timelines, what you’ve tried so far. Optional.',
      fields: [{ kind: 'textarea', name: 'notes', label: 'Your goals', rows: 4, wide: true }],
    },
  ] satisfies ProposalStep[],
  success: {
    title: 'Thanks! Your proposal request is in.',
    body: 'This is a demo clone, so nothing was submitted. On the real site, the team reviews your goals and emails you within one business day.',
  } satisfies FormSuccess,
  /** Names of the testimonials (from proof.ts) shown under the form. */
  testimonials: ['Diego Camejo', 'Anthony Rumbello'],
};

/* -------------------------------------------------------------------------- */
/* /diagnostic                                                                */
/* -------------------------------------------------------------------------- */

export const diagnosticPage = {
  title: 'Free CRO Diagnostic for DTC Brands | SplitBase',
  description:
    'Get a free 30-minute CRO diagnostic for DTC brands doing $10M+ a year. Find your conversion gaps, benchmark your brand and get a custom CRO strategy.',
  heading: 'Get Your Free CRO Diagnostic',
  body: 'We’ll identify how you can hit your growth goals with conversion optimization and A/B testing, using the same framework we’ve used to generate millions for 8- & 9-figure brands like Dr Squatch, Amika, and Transparent Labs.',
  cta: 'Get My Free Diagnostic Today',
  scheduler: {
    title: 'Book your 1-1 CRO Diagnostic Call',
    meta: ['30 minutes', 'Video call', 'With Raphael Paulin-Daigle, Founder'],
    note: 'Live calendar booking is coming soon. Send your details and we’ll email you a few times that work.',
  },
  formTitle: 'Request your diagnostic',
  fields: [
    { kind: 'text', name: 'name', label: 'Full name', required: true, autocomplete: 'name' },
    { kind: 'email', name: 'email', label: 'Work email', required: true, autocomplete: 'email' },
    { kind: 'url', name: 'website', label: 'Website', required: true, autocomplete: 'url', placeholder: 'https://yourbrand.com' },
    {
      kind: 'select',
      name: 'revenue',
      label: 'Annual online revenue',
      required: true,
      placeholder: 'Select a range',
      choices: revenueChoices,
    },
    {
      kind: 'select',
      name: 'timing',
      label: 'Best time for a call',
      choices: [
        { label: 'Mornings (ET)', value: 'morning' },
        { label: 'Afternoons (ET)', value: 'afternoon' },
        { label: 'Any time', value: 'any' },
      ],
      placeholder: 'Any time',
    },
    {
      kind: 'textarea',
      name: 'challenge',
      label: 'What’s your biggest conversion challenge right now?',
      rows: 3,
      wide: true,
    },
  ] satisfies Field[],
  submit: 'Request My Diagnostic',
  success: {
    title: 'You’re on the list!',
    body: 'This is a demo clone, so no request was sent. On the real site, you’d get an email within one business day with times for your 30-minute diagnostic.',
  } satisfies FormSuccess,
  logosHeading: 'Trusted by 100+ brands',
  benefits: {
    title: 'Here’s what you’ll get out of this 30-min CRO diagnostic',
    items: [
      {
        icon: 'search',
        title: 'Uncover Your CRO Gaps',
        body: 'We’ll ask you questions about your CRO challenges, needs, goals, traffic acquisition strategies, and tech stack.',
      },
      {
        icon: 'trend-up',
        title: 'Benchmark Your Brand',
        body: 'We’ll evaluate how your brand ranks against our 9 essential factors to CRO success for ecommerce. No best-practice bullshit.',
      },
      {
        icon: 'calendar',
        title: 'Get Custom CRO Strategy',
        body: 'You’ll get a roadmap, timeline and full breakdown of a custom CRO strategy that will allow you to hit your goals. Backed by thousands of experiments and our work with 100+ brands.',
      },
    ] as const,
  },
  fit: {
    title: 'Is This Right For You?',
    body: 'This diagnostic is built for DTC ecommerce brands doing $10M or more in annual revenue.',
    lead: 'Book a call if:',
    items: [
      'You’re spending on paid ads but not seeing the ROAS you used to',
      'You feel like you’re leaving money on the table but don’t know where',
      'Have been running some tests, but haven’t been able to move the needle',
      'You want a testing strategy based on data, not guesswork',
      'You have traffic, but know your site should convert better and you don’t know what to change next',
      'Or if you don’t have the bandwidth or expertise to do CRO in-house',
    ],
  },
  testimonialsHeading:
    'We’ve been helping brands scale with CRO for over a decade, and generate $100M+ in additional revenue for our clients, every single year.',
  testimonialsBody: 'We know how to grow brands, but hear it from the ones that matter the most:',
  founder: {
    title: 'Meet Our Founder, Raphael Paulin-Daigle',
    paragraphs: [
      'I founded SplitBase over a decade ago after years of obsessing over what makes people buy online. Since then, we’ve run over 10,000 A/B tests and generated more than $100 million in additional revenue for brands like Dr. Squatch, Kiehl’s, Hyperice, and Amika.',
      'Here’s what I’ve learned: most brands don’t have a traffic problem. They have a conversion problem. Somewhere between the click and checkout, revenue slips away.',
      'We dig into the patterns behind why people buy (or don’t), run experiments based on real data, and help you turn more of your existing traffic into revenue.',
    ],
  },
  faqEyebrow: 'Got more questions?',
  faqTitle: 'Frequently Asked Questions',
  faqs: [
    {
      q: 'Who will do the diagnostic?',
      a: 'You’ll be speaking directly with Raphael Paulin-Daigle, SplitBase’s founder. After 13+ years running CRO for 8 and 9 figure DTC brands, he’ll bring that experience to your call and give you insights you can actually use.',
    },
    {
      q: 'What do I need to prepare before the diagnostic?',
      a: 'Just three numbers: your monthly website sessions, your current conversion rate, and your AOV. That’s all we need to get started. We’ll do the rest live on the call and walk you through everything step by step.',
    },
    {
      q: 'Will you try to sell me something?',
      a: 'No. This call is 100% focused on giving you a clear CRO strategy for your brand. If it turns out we’re a good fit to work together and you want to explore that, then we can book a separate conversation. But there is no pressure or obligation to do so.',
    },
  ] satisfies Faq[],
  closing: 'Get Your Free CRO Diagnostic Today, 100% On Us',
};

/* -------------------------------------------------------------------------- */
/* /conversion-optimization-roi-calculator                                    */
/* -------------------------------------------------------------------------- */

export interface RoiField {
  key: keyof RoiInputs;
  label: string;
  prefix?: string;
  suffix?: string;
  decimals: number;
  percent?: boolean;
  advanced?: boolean;
}

export interface RoiOutput {
  key: 'rev' | 'rev12' | 'profit' | 'roi' | 'cac' | 'extra';
  label: string;
  advanced?: boolean;
  /** Highlight the value in green (positive growth). */
  positive?: boolean;
}

export const roiPage = {
  title: 'Conversion Optimization ROI Calculator',
  description:
    'Use this calculator to calculate the possible sales increase you could gain through conversion optimization for your ecommerce store.',
  heading: 'Conversion Optimization ROI Calculator',
  body: 'Enter your numbers below to calculate the potential ROI and revenue increase you could gain through conversion optimization.',
  fields: [
    { key: 'sessions', label: 'Monthly sessions', decimals: 0 },
    { key: 'conversionRate', label: 'Conversion rate', suffix: '%', decimals: 2, percent: true },
    { key: 'aov', label: 'Average order value', prefix: '$', decimals: 2 },
    { key: 'adSpend', label: 'Monthly ad spend', prefix: '$', decimals: 0, advanced: true },
    { key: 'grossMargin', label: 'Gross margin', suffix: '%', decimals: 1, percent: true, advanced: true },
    { key: 'investment', label: 'Monthly CRO investment', prefix: '$', decimals: 0, advanced: true },
  ] satisfies RoiField[],
  sliderHint: 'Slide to set your lift in conversion rate and order value. On average, 15% is realistic.',
  outputs: [
    { key: 'rev', label: 'Monthly revenue increase' },
    { key: 'rev12', label: 'Revenue increase over 12 months', positive: true },
    { key: 'profit', label: 'Monthly gross profit increase', advanced: true, positive: true },
    { key: 'roi', label: 'Return on CRO investment (profit lift ÷ investment)', advanced: true },
    { key: 'cac', label: 'Blended CAC (ad spend ÷ orders)', advanced: true },
    { key: 'extra', label: 'Extra monthly ad spend at today’s MER', advanced: true },
  ] satisfies RoiOutput[],
  nudge: 'Want to make these numbers a reality?',
  nudgeCta: { label: 'Book a free CRO diagnostic call →', href: '/diagnostic' },
  closing: 'Ready to grow and take your ecommerce sales to the next level?',
  closingCta: { label: 'Contact Us', href: '/get-proposal' },
};

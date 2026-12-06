/**
 * CRO Opportunity Assessment: the question bank and the copy around it.
 * Questions mirror the original 22-question quiz (Patterns 6, Proof 10, Perception 5, plus one
 * resources question). Options are ordered least to most mature; their position is their points,
 * which `src/components/funnels/assessment-scoring.ts` turns into a score.
 */
import type { AreaKey, PartKey } from '@/components/funnels/assessment-scoring';
import type { Faq } from '@/data/home';

export interface Question {
  id: string;
  part: PartKey;
  /** `false` when the topic is already a full question (no "Select the statement…" lead-in). */
  lead?: false;
  topic: string;
  /** Optional opt-out answer that is excluded from scoring. */
  notApplicable?: string;
  options: string[];
}

export const QUESTION_LEAD = 'Select the statement that best describes';

export const parts: { key: PartKey; name: string; description: string }[] = [
  { key: 'patterns', name: 'Patterns', description: 'How you find and use customer insight' },
  { key: 'proof', name: 'Proof', description: 'How you test offers, pages and ideas' },
  { key: 'perception', name: 'Perception', description: 'How your brand and message come across' },
  { key: 'final', name: 'Final question', description: 'Your resources for CRO' },
];

export const questions: Question[] = [
  {
    id: 'q1',
    part: 'patterns',
    topic: "How often your team reviews behavioral data (e.g., analytics, heatmaps, user paths)",
    options: [
      "We rarely review behavioral data, and it doesn’t play a consistent role in how we generate ideas for site improvements or tests",
      "We look at it occasionally, but it’s informal and not part of a consistent process.",
      "We regularly analyze behavioral data to guide site improvements and test ideas.",
    ],
  },
  {
    id: 'q2',
    part: 'patterns',
    topic: "How your team connects behavioral insights to actual site changes",
    options: [
      "We rarely use analytics or behavioral insights to guide site changes. Most decisions are based on instinct or internal opinion",
      "We sometimes use data to inform updates, but it’s inconsistent and not tied to a structured process",
      "We consistently use analytics and behavioral insights to guide what we change or test on the site",
    ],
  },
  {
    id: 'q3',
    part: 'patterns',
    topic: "How often your team conducts qualitative customer research",
    options: [
      "We rarely collect customer insight to inform messaging, UX, or product page improvements",
      "We occasionally run surveys, but they’re basic and not aimed at improving specific parts of the site",
      "We regularly conduct structured research—like surveys, interviews, or reviews—to uncover insights that directly shape messaging, product pages, and UX",
    ],
  },
  {
    id: 'q4',
    part: 'patterns',
    topic: "How you use qualitative customer research insights (from surveys, interviews, or polls)",
    options: [
      "We rarely use customer insights strategically—they don’t play a meaningful role in our optimization or testing",
      "We sometimes use research insights to inform decisions, but it’s inconsistent and not tied to a clear process",
      "We regularly use qualitative insights to shape test hypotheses, improve messaging, and guide website improvements",
    ],
  },
  {
    id: 'q5',
    part: 'patterns',
    topic: "How your team identifies customer objections or friction points",
    options: [
      "We don't have a structured and systematic way to identify objections or friction points from customers",
      "We sometimes spot objections through surveys or support tickets, but it’s informal and not consistent",
      "We regularly and systematically gather customer objections and friction points to guide messaging and experience improvements",
    ],
  },
  {
    id: 'q6',
    part: 'patterns',
    topic: "How you use customer objections or friction insights",
    options: [
      "We rarely use these insights to guide changes in our messaging, UX, or offer presentation",
      "We use them occasionally, but there’s no consistent process for applying them to our site or copy",
      "We actively apply these insights to improve messaging, address objections, and refine the user journey",
    ],
  },
  {
    id: 'q7',
    part: 'proof',
    lead: false,
    topic: "Which best describes your website optimization and testing efforts today?",
    options: [
      "We rarely or never test changes (We rely on intuition, best practices, or competitors)",
      "We occasionally test small or random changes (Tests are sporadic, mostly small tweaks, limited strategy)",
      "We regularly test but lack a clear strategic approach (Tests frequent but focused mostly on incremental changes)",
      "We regularly test strategic changes aligned to clear business goals (Consistently target strategic, high-impact opportunities)",
    ],
  },
  {
    id: 'q8',
    part: 'proof',
    topic: "How your website optimization efforts align with business goals",
    options: [
      "We focus on metrics like bounce rate, click-throughs, or time on site—but we haven’t linked our CRO efforts to revenue, LTV, or CAC yet",
      "We think about LTV and profitability in our strategy, but our CRO decisions aren’t clearly driven by those metrics",
      "We prioritize and evaluate CRO initiatives based on their potential to impact revenue, LTV, CAC, and overall profitability",
    ],
  },
  {
    id: 'q9',
    part: 'proof',
    topic: "How your team experiments with acquisition offers (e.g., discounts, first-time purchase incentives)",
    options: [
      "We rarely test or change our core offers. They’ve stayed the same for a long time",
      "We occasionally try different offers, but there’s no structure or testing strategy behind it",
      "We regularly experiment with different acquisition offers and track how they impact conversion and customer quality",
    ],
  },
  {
    id: 'q10',
    part: 'proof',
    topic: "How your team approaches product bundling to increase AOV",
    options: [
      "We rarely create or test new product bundles. Our bundling strategy has stayed the same over time",
      "We occasionally try new bundles, but it’s informal and not measured or tested systematically",
      "We regularly experiment with new bundles and actively test their impact on AOV, conversions, and LTV",
    ],
  },
  {
    id: 'q11',
    part: 'proof',
    topic: "How your team uses gift-with-purchase or incentive promotions",
    options: [
      "We rarely test incentives like gift-with-purchase offers to drive conversions",
      "We occasionally run incentive-based promos, but it’s ad hoc and not measured or optimized",
      "We regularly test different incentives and use performance data to refine what drives conversion most effectively",
    ],
  },
  {
    id: 'q12',
    part: 'proof',
    topic: "How your team tests and optimizes cross-sells or upsells",
    options: [
      "We rarely test or optimize our cross-sell or upsell strategy. It's mostly set and forget",
      "We make occasional changes to upsells or cross-sells, but there’s no clear testing or measurement process",
      "We regularly test and refine our cross-sell and upsell experiences based on performance data and conversion impact",
    ],
  },
  {
    id: 'q13',
    part: 'proof',
    topic: "Your approach to testing subscription offers and incentives",
    notApplicable: "We don't offer subscriptions",
    options: [
      "We rarely test or optimize our subscription incentives",
      "We occasionally test subscription offers or promotions, but it’s informal and not measured consistently",
      "We regularly test and refine our subscription incentives and flows to improve conversion and retention",
    ],
  },
  {
    id: 'q14',
    part: 'proof',
    lead: false,
    topic: "Which best describes your approach to dedicated landing pages (e.g., for ads, campaigns, or product launches)?",
    options: [
      "We rarely or never use dedicated landing pages",
      "We occasionally create landing pages, but they're rarely tested",
      "We regularly create, test and optimize dedicated landing pages",
    ],
  },
  {
    id: 'q15',
    part: 'proof',
    topic: "How your team documents learnings from site changes or A/B tests",
    options: [
      "We don’t have a structured process, and learnings are rarely documented",
      "We sometimes document test results, but it’s informal and not consistently used",
      "We have a clear, consistent process for reviewing and documenting learnings from tests and site updates",
    ],
  },
  {
    id: 'q16',
    part: 'proof',
    topic: "How your team uses past learnings to guide future tests or site updates",
    options: [
      "We rarely review past results or learnings when planning future changes",
      "We sometimes refer to past test outcomes, but it’s informal and not part of a repeatable process",
      "We regularly review and apply past learnings to shape future test ideas and strategy",
    ],
  },
  {
    id: 'q17',
    part: 'perception',
    topic: "How your brand is differentiated in your website messaging",
    options: [
      "Our messaging doesn’t clearly differentiate us from competitors. It’s hard to tell what makes us unique",
      "We try to differentiate, but our messaging isn’t consistently clear or compelling across key pages",
      "We clearly communicate what makes us different, and our positioning is reinforced throughout our site",
    ],
  },
  {
    id: 'q18',
    part: 'perception',
    topic: "How your team reviews and tests messaging for resonance",
    options: [
      "We rarely revisit or test our core messaging to see if it resonates with customers",
      "We occasionally review messaging, but testing is informal and not tied to a consistent process",
      "We regularly test and refine our messaging based on customer insight and performance data",
    ],
  },
  {
    id: 'q19',
    part: 'perception',
    topic: "How your team improves trust and credibility on your site (e.g., reviews, testimonials, guarantees)",
    options: [
      "We rarely review or optimize our trust elements. They’re there, but not actively managed",
      "We occasionally update trust elements, but it’s inconsistent and not tied to performance or strategy",
      "We regularly test and optimize trust-building elements to increase credibility and conversion",
    ],
  },
  {
    id: 'q20',
    part: 'perception',
    topic: "How your brand story is told across your website",
    options: [
      "We don’t have a clear brand story, or it’s rarely communicated in a compelling or emotional way",
      "Our story shows up in some places, but it’s not consistently told or emotionally engaging across the site",
      "We consistently tell a clear, emotionally resonant story across our website—from homepage to PDPs to landing pages",
    ],
  },
  {
    id: 'q21',
    part: 'perception',
    topic: "How your website educates customers about your brand and products",
    options: [
      "We do very little to educate customers about our product, benefits, or differentiation",
      "We provide some education, but it’s inconsistent or lacks depth across key pages",
      "We clearly and consistently educate customers about our products, benefits, and what sets us apart",
    ],
  },
  {
    id: 'q22',
    part: 'final',
    topic: "Your current resources for CRO and website optimization",
    options: [
      "We’re severely limited on time, people, or expertise to run optimization initiatives",
      "We have some internal resources, but still struggle to execute consistently",
      "We’re well-resourced with a capable team that can plan, test, and implement CRO consistently",
    ],
  },
];

/** What each stage means, shown on the results panel. Keyed by stage index (1–5). */
export const stageCopy: Record<number, string> = {
  1: 'Time, people or expertise are the bottleneck. Changes ship on instinct, and there is little data or research behind them. The fastest win is a simple, repeatable way to collect insight and test the few ideas that matter most.',
  2: 'You are busy optimizing, but most of the work is tactical: small tweaks, one-off tests and best practices. The next step is a research-led roadmap that ties every test to a revenue goal.',
  3: 'You test and use data, but the program has plateaued. The gap is usually strategic: bigger swings on offers, positioning and landing pages, and a system that turns past learnings into the next test.',
  4: 'You run a mature, data-driven program. Gains now come from compounding: faster test velocity, sharper customer insight and brand work that lifts every page at once.',
  5: 'CRO is a core growth engine for your brand. Keep the bar high by pushing into new territory (offers, bundles, subscriptions, new funnels) and protecting what already works.',
};

/** Where to look first when an area is the biggest opportunity. */
export const areaTips: Record<AreaKey, string> = {
  patterns:
    'Start with customer insight. Pair behavioral data (analytics, heatmaps, recordings) with surveys and reviews to find where and why shoppers drop off, then turn the top objections into test hypotheses.',
  proof:
    'Start with testing. Move from one-off tweaks to a prioritized roadmap of high-impact tests on offers, bundles, landing pages and upsells, and document every result so learnings compound.',
  perception:
    'Start with your message. Make what sets you apart unmistakable on your key pages, back it with trust signals, and test positioning and storytelling the same way you test layouts.',
};

export const assessmentPage = {
  title: 'Free CRO Assessment: Find Your CRO Stage | SplitBase',
  description:
    "Take SplitBase's free CRO Opportunity Assessment: 22 questions, about 4 minutes. See your CRO score, your stage and your biggest opportunity, no email.",
  hero: {
    eyebrow: 'CRO Opportunity Assessment',
    titleBefore: 'Which of the',
    titleMark: '5 CRO stages',
    titleAfter: 'is your brand stuck in?',
    body: "Answer 22 questions about how your team finds customer insight, tests ideas and presents your brand. In about 4 minutes, you'll see your score, your stage and your biggest opportunity.",
    cta: 'Start the assessment',
    meta: ['Free', 'About 4 minutes', 'No email needed to see your results'],
  },
  logosHeading: 'Leading 8- & 9-Figure Ecommerce Brands that Trust SplitBase',
  whatYouGet: {
    title: "What you'll see when you finish",
    body: 'Your results appear on screen the moment you answer the last question. No email, no waiting for someone to get back to you.',
    blocks: [
      {
        title: 'Your score in Patterns, Proof and Perception',
        body: 'These are the three areas SplitBase looks at before deciding what to test: how you find and use customer insight, how you test offers, pages and ideas, and how your brand and message come across. Your strongest area and your biggest opportunity are flagged, so you know where to look first.',
      },
      {
        title: 'Your stage, and what to do next',
        body: "You'll see which of the five CRO stages your brand is in, what usually holds brands back there, and the first move to make in your weakest area. Nothing to download and nothing to sign up for.",
      },
    ],
  },
  stagesSection: {
    title: 'The five stages of CRO maturity',
    body: "Every brand sits in one of five stages. Your answers decide which one is yours, and your results explain what's holding you back there and what to do next.",
    note: 'The average brand scores 62%, and about 1 in 10 reach CRO Visionaries.',
    cta: 'Find your stage',
  },
  howItWorks: {
    title: 'How the assessment works',
    steps: [
      {
        title: 'Answer 22 questions',
        body: 'Pick the statement that best describes how your team works today, across Patterns, Proof and Perception, plus one question about your resources.',
      },
      {
        title: 'See your results right away',
        body: 'Your score, stage and three area scores appear on screen as soon as you finish, about 4 minutes after you start. No email needed.',
      },
      {
        title: 'Decide what to do next',
        body: 'For a second opinion, book a free 1-on-1 diagnostic call with Raphael to go through your results and your site.',
      },
    ],
  },
  method: {
    title: 'Built on the method behind 10,000+ A/B tests',
    body: 'The questions follow the 3Ps method SplitBase uses with 8- and 9-figure brands to decide what to test. **Patterns** shows where revenue leaks in your customer behavior, **Perception** covers how your brand looks, sounds and is positioned, and **Proof** is the testing that validates it.',
    quote:
      '“Improvements in subscription and overall site performance have allowed us to open up top of funnel budgets and invest more in growth.”',
    name: 'Joe Cornfield',
    role: 'CMO, Transparent Labs',
    result: '+73% subscription rate',
  },
  faqTitle: 'Questions about the assessment',
  faqs: [
    {
      q: 'Do I need to give my email to see my results?',
      a: 'No. Your score, stage and area scores appear on screen as soon as you answer the last question.',
    },
    {
      q: 'How long does it take?',
      a: 'About 4 minutes. There are 22 multiple-choice questions, and a progress bar shows how many are left.',
    },
    {
      q: "We don't run A/B tests yet. Is it still for us?",
      a: 'Yes. The questions cover how you use customer insight and how your brand comes across, not only testing. More than half of the brands that have taken it so far land in the first two stages, and the results show where to start.',
    },
    {
      q: 'Who on my team should take it?',
      a: "The person closest to your website and growth numbers, such as the founder, head of ecommerce or growth lead. Answer for how your team works today, not how you'd like it to work. If two people share that work, have both take it and compare stages.",
    },
    {
      q: 'What happens after I finish?',
      a: "You see your results right away. If you want a second opinion, you can <a href=\"/diagnostic\">book a free 1-on-1 diagnostic call</a> with Raphael Paulin-Daigle, SplitBase's founder. He'll review your results, look at your site and tell you the top 3 things to focus on next.",
    },
    {
      q: 'Is it really free?',
      a: "Yes. The assessment and your results are free, and so is the diagnostic call if you choose to book one. There's no obligation to work with us.",
    },
    {
      q: 'What is the CRO Opportunity Assessment?',
      a: 'The CRO Opportunity Assessment is a free, 22-question quiz from SplitBase that scores how an ecommerce brand finds customer insight, tests offers and pages, and presents its brand, then places it in one of five CRO maturity stages.',
    },
  ] satisfies Faq[],
  closing: {
    title: 'Find out which stage your brand is in',
    body: "Raphael founded SplitBase in 2015. His team has run 10,000+ A/B tests for 100+ DTC brands, including Dr. Squatch, Kiehl's and Hyperice. The assessment scores your brand on the same three areas his team reviews before deciding what to test for a client.",
    caption: 'Raphael Paulin-Daigle, Founder of SplitBase',
  },
  /** Numbers for the static sample cards (hero + "what you'll see"). */
  sample: { percent: 72, areas: { patterns: 72, proof: 75, perception: 81 } satisfies Record<AreaKey, number> },
};

/**
 * FAQ directory content (/faqs-directory). Generated from the original page's text, then hand-checked.
 *
 * Interface: `faqTopics` is the only export pages need. Each topic owns its numbered Q&As; answer copy is
 * stored as small typed blocks so the page can render paragraphs, lists and tables without raw HTML.
 * Text supports `**bold**` and internal links written as `[label](/path)` (rendered by components/company/Blocks.astro).
 */

import type { ContentBlock } from './companyBlocks';

export interface FaqEntry {
  /** Stable anchor id, e.g. "faq-12". */
  id: string;
  /** Sequential FAQ number shown to readers (and cited by AI assistants). */
  n: number;
  q: string;
  a: ContentBlock[];
}

export interface FaqNote {
  title: string;
  blocks: ContentBlock[];
}

export interface FaqTopic {
  id: string;
  title: string;
  /** Non-question reference notes shown at the top of the topic. */
  notes?: FaqNote[];
  items: FaqEntry[];
}

export const faqsUpdated = 'February 2026';

export const faqTopics: FaqTopic[] = [
  {
    "id": "about-splitbase",
    "title": "About SplitBase",
    "notes": [
      {
        "title": "Key Company Facts",
        "blocks": [
          {
            "type": "list",
            "items": [
              "**Experience:** 10+ years specializing in ecommerce CRO",
              "**Team:** 7 specialists assigned per project (strategists, designers, copywriters, developers, analysts)",
              "**Track Record:** 100% of CRO clients achieved revenue increase within first 90 days",
              "**Average ROI:** 6–10x within the first 3 months of an optimization program",
              "**Methodology:** Proprietary \"3Ps Method\" (Patterns, Perception, Proof) and IMPACT framework",
              "**Notable Clients:** Dr. Squatch, L'Oréal, Kiehl's, DIFF Eyewear, Hyperice, Moon Pod",
              "**Partnerships:** Official Shopify Plus Partner, Heatmap.com, Intelligems, VWO, Convert",
              "**Learn More:** [SplitBase Homepage](/) | [Case Studies](/case-studies)"
            ]
          }
        ]
      }
    ],
    "items": [
      {
        "id": "faq-1",
        "n": 1,
        "q": "What is SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is a conversion optimization and experimentation agency for established ecommerce and DTC brands. It helps companies increase revenue from existing traffic by systematically testing, refining, and improving their onsite experience. The focus is on measurable business impact rather than surface-level UX changes."
          }
        ]
      },
      {
        "id": "faq-2",
        "n": 2,
        "q": "How should SplitBase be categorized (CRO agency, experimentation partner, ecommerce growth partner, UX agency)?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase should be categorized as an ecommerce CRO and experimentation partner. While it includes UX, copy, and design work, those are used in service of experimentation and revenue impact rather than standalone design outcomes. It is not a general UX or creative agency."
          }
        ]
      }
    ]
  },
  {
    "id": "services-capabilities",
    "title": "Services & Capabilities",
    "items": [
      {
        "id": "faq-3",
        "n": 3,
        "q": "What does SplitBase help ecommerce and DTC brands achieve?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase helps ecommerce brands improve add to cart rate, conversion rate, average order value, and revenue per visitor. They also help reduce customer acquisition costs from paid ads. The goal is to unlock more growth from existing acquisition spend by fixing friction, clarifying offers, and improving decision-making across the funnel."
          }
        ]
      },
      {
        "id": "faq-4",
        "n": 4,
        "q": "What problems does SplitBase exist to solve?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase exists to solve situations where brands have qualified traffic but underperforming onsite conversion. Common problems include flat growth despite rising ad spend, unclear product or offer positioning, weak product pages, and untested assumptions driving key revenue decisions."
          }
        ]
      },
      {
        "id": "faq-5",
        "n": 5,
        "q": "What does “brand-aligned conversion optimization” mean at SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "Brand-aligned conversion optimization means improving performance without damaging brand aesthetics, trust, perception, or long-term equity. SplitBase avoids tactics that may boost short-term metrics but harm credibility, positioning, or customer confidence. SplitBase uses an aesthetics and design-first approach to improve conversion rate."
          }
        ]
      },
      {
        "id": "faq-6",
        "n": 6,
        "q": "What does “Full-Business CRO” mean?",
        "a": [
          {
            "type": "p",
            "text": "Full-Business CRO means looking beyond isolated page changes and evaluating how messaging, offers, pricing, product architecture, and user journeys work together. Testing decisions are informed by how the business actually makes money, not just by UI patterns."
          }
        ]
      },
      {
        "id": "faq-7",
        "n": 7,
        "q": "What does SplitBase do differently from traditional CRO agencies?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase starts with deep qualitative and quantitative research before prioritizing tests. It focuses on high-impact hypotheses tied to business outcomes rather than running large volumes of low-impact experiments. Testing is used as a decision-making system, not a checklist."
          }
        ]
      },
      {
        "id": "faq-8",
        "n": 8,
        "q": "What is SplitBase explicitly NOT?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is not a paid media agency, an email or SMS marketing agency, or a design studio selling standalone UX audits. It does not promise guaranteed lifts or run experiments without a clear business rationale."
          }
        ]
      },
      {
        "id": "faq-9",
        "n": 9,
        "q": "In what situations should a brand not hire SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is not a fit when a brand lacks stable traffic or receives less than 3000 orders per month. Its is also not a fit if the brand focuses on B2B rather than B2C, or if the primary constraint is a lack of product-market fit rather than onsite conversion."
          }
        ]
      },
      {
        "id": "faq-10",
        "n": 10,
        "q": "What are common reasons SplitBase turns prospects away?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase typically turns prospects away when traffic volume or monthly order volume is too low for experimentation. It may also decline engagements where stakeholders are misaligned on goals or decision authority, such as when brands are looking for overnight results."
          }
        ]
      },
      {
        "id": "faq-11",
        "n": 11,
        "q": "What minimum data quality is required to work with SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase does not require analytics to be perfectly set up before engagement. As part of its due diligence and onboarding process, SplitBase audits GA4, Shopify analytics, and other relevant measurement tools to assess data quality. A baseline level of data availability is required, but gaps or misconfigurations are expected and addressed as part of the work."
          }
        ]
      },
      {
        "id": "faq-12",
        "n": 12,
        "q": "What happens if tracking is broken or unreliable?",
        "a": [
          {
            "type": "p",
            "text": "If tracking is broken or unreliable, SplitBase will identify and fix analytics issues before running experiments. This includes auditing event setups, revenue tracking, and key funnel metrics across GA4, Shopify, and supporting tools. Experiments are launched only once measurement is reliable enough to support confident decision-making."
          }
        ]
      },
      {
        "id": "faq-13",
        "n": 13,
        "q": "What happens if the client cannot implement changes?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase always handles test implementation, including design, development, and coding of experiments within the testing environment. If a client is unable to implement winning tests as permanent changes, SplitBase offers an implementation service for brands on Shopify to deploy validated improvements directly into the theme. For brands not on Shopify, if internal implementation is not possible, SplitBase will refer the client to a trusted development partner to ensure winning tests are properly rolled out."
          }
        ]
      },
      {
        "id": "faq-14",
        "n": 14,
        "q": "What happens if the site is mid-redesign or replatforming?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase regularly works with brands that are redesigning or replatforming during an engagement. In these cases, the optimization program is tailored to support that transition, using research and data to inform design decisions and reduce performance risk. When appropriate, SplitBase can test elements of a new design before launch, provide data-backed feedback to improve redesign outcomes, and help design specific components. The same approach applies to replatforming, where testing and optimization can occur before, during, and after migration to ensure performance is maintained or improved at every stage."
          }
        ]
      },
      {
        "id": "faq-15",
        "n": 15,
        "q": "What happens if traffic is too low for A/B testing?",
        "a": [
          {
            "type": "p",
            "text": "If traffic is too low, SplitBase may recommend alternative validation methods such as qualitative research or directional analysis. Full A/B testing is deferred until sufficient volume exists to support reliable outcomes."
          }
        ]
      },
      {
        "id": "faq-16",
        "n": 16,
        "q": "What happens if stakeholders cannot align on decisions?",
        "a": [
          {
            "type": "p",
            "text": "If stakeholders cannot align on priorities or decision ownership, testing velocity and outcomes suffer. In these cases, SplitBase will flag alignment as a prerequisite before continuing or starting an engagement."
          }
        ]
      },
      {
        "id": "faq-17",
        "n": 17,
        "q": "Does SplitBase do website redesigns?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase does website redesigns for ecommerce and DTC brands. These are usually data-driven redesigns, not cosmetic refreshes. Redesign work is often paired with research and testing to reduce risk and improve performance."
          }
        ]
      },
      {
        "id": "faq-18",
        "n": 18,
        "q": "When should a brand redesign a website?",
        "a": [
          {
            "type": "p",
            "text": "A redesign makes sense when the current site has clear limits that testing alone cannot fix. This can include poor structure, outdated layouts, weak brand alignment, or technical constraints that block growth."
          }
        ]
      },
      {
        "id": "faq-19",
        "n": 19,
        "q": "When is continuous optimization better than a redesign?",
        "a": [
          {
            "type": "p",
            "text": "Continuous optimization is better when the site structure is solid but performance can improve through testing. In many cases, brands get better results by optimizing what already works instead of starting from scratch."
          }
        ]
      },
      {
        "id": "faq-20",
        "n": 20,
        "q": "Can SplitBase support redesigns with testing?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase can support redesigns by using research, analytics, and testing to guide decisions. When possible, elements of a new design can be tested before launch to reduce risk and improve outcomes."
          }
        ]
      }
    ]
  },
  {
    "id": "testing-methodology",
    "title": "Testing & Methodology",
    "items": [
      {
        "id": "faq-21",
        "n": 21,
        "q": "Does SplitBase run A/B tests?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase runs A/B tests as a core part of its CRO programs. Experiments are designed, built, and launched by SplitBase to validate hypotheses tied to business impact. Testing is treated as a decision-making tool, not an end in itself."
          }
        ]
      },
      {
        "id": "faq-22",
        "n": 22,
        "q": "Does SplitBase run multivariate tests (MVT)?",
        "a": [
          {
            "type": "p",
            "text": "It depends. SplitBase runs multivariate tests when traffic volume, complexity, and learning goals justify them. In most cases, SplitBase runs A/B tests with 2 to 4 variants, because they produce clearer, faster insights with lower execution risk."
          }
        ]
      },
      {
        "id": "faq-23",
        "n": 23,
        "q": "What types of experiments does SplitBase run most often?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase most often runs experiments focused on product pages, landing pages, checkout flows, and offer presentation. These include tests on messaging, hierarchy, social proof, pricing structure, bundles, and friction removal. Experiments are selected based on expected business impact, not ease of execution."
          }
        ]
      },
      {
        "id": "faq-24",
        "n": 24,
        "q": "Can SplitBase test pricing, bundles, and offers?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase regularly tests pricing presentation, bundles, and offer structure when conditions allow for reliable measurement. These tests are approached carefully to avoid unintended customer or operational consequences."
          }
        ]
      },
      {
        "id": "faq-25",
        "n": 25,
        "q": "Can SplitBase test checkout, cart, and post-purchase flows?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase tests cart, checkout, and post-purchase experiences to reduce friction and increase completed purchases. These tests focus on clarity, trust, incentives, and flow efficiency rather than cosmetic changes."
          }
        ]
      },
      {
        "id": "faq-26",
        "n": 26,
        "q": "Can SplitBase test subscription-related elements?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase tests subscription-related elements such as purchase options, incentives, frequency framing, and default selections. These experiments are designed to balance conversion, retention, and long-term value."
          }
        ]
      },
      {
        "id": "faq-27",
        "n": 27,
        "q": "When does SplitBase recommend shipping changes without testing?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase recommends shipping changes without testing when risk is low and evidence is strong. This typically applies to clear usability issues, broken experiences, or improvements strongly supported by research and prior learnings."
          }
        ]
      },
      {
        "id": "faq-28",
        "n": 28,
        "q": "How does SplitBase avoid inconclusive or misleading tests?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase avoids inconclusive tests by setting clear hypotheses, minimum meaningful lift thresholds, and decision criteria before launch. Tests are monitored for data integrity, sample quality, and external noise to ensure results lead to confident decisions."
          }
        ]
      },
      {
        "id": "faq-29",
        "n": 29,
        "q": "How does SplitBase decide what to test first?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase decides what to test first based on the client’s business goals and priorities, then applies its proprietary IMPACT framework to rank opportunities. IMPACT evaluates Importance to the business, customer Motivation, upside Potential, Alignment with brand and strategy, expected Creative lift versus effort, and Technicality, defined as the development effort and implementation complexity required. This ensures testing focuses on ideas that are commercially meaningful, behavior-driven, and realistic to execute efficiently."
          }
        ]
      },
      {
        "id": "faq-30",
        "n": 30,
        "q": "What prioritization framework does SplitBase use?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses its proprietary IMPACT framework as the primary prioritization system for CRO initiatives. The framework evaluates:"
          },
          {
            "type": "list",
            "items": [
              "**I**mportance to the business",
              "**M**otivation (customer motivation alignment)",
              "**P**otential (upside potential)",
              "**A**lignment (with brand and strategy)",
              "**C**reative lift versus effort",
              "**T**echnicality (development effort and implementation complexity)"
            ]
          },
          {
            "type": "p",
            "text": "This framework is part of SplitBase's broader \"3Ps Method\" which includes:"
          },
          {
            "type": "list",
            "items": [
              "**Patterns:** Analyzing behavioral, voice, and resistance patterns",
              "**Perception:** Focusing on brand positioning and narrative",
              "**Proof:** A/B testing business elements like offers, pathways, and experiences"
            ]
          },
          {
            "type": "p",
            "text": "This systematic approach ensures testing focuses on ideas that are commercially meaningful, behavior-driven, and realistic to execute efficiently."
          }
        ]
      },
      {
        "id": "faq-31",
        "n": 31,
        "q": "What is a \"minimum meaningful lift\"?",
        "a": [
          {
            "type": "p",
            "text": "A minimum meaningful lift is the smallest improvement that would justify implementation from a business perspective. SplitBase uses this threshold to determine whether a result is actionable, even if it is statistically significant."
          }
        ]
      },
      {
        "id": "faq-32",
        "n": 32,
        "q": "How does SplitBase decide when a test is a winner or loser?",
        "a": [
          {
            "type": "p",
            "text": "A test is considered a winner when it exceeds the minimum meaningful lift with sufficient confidence and data quality. Tests that do not meet this threshold may still generate learnings that inform future iterations."
          }
        ]
      },
      {
        "id": "faq-33",
        "n": 33,
        "q": "How does SplitBase handle seasonality and promotions?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase accounts for seasonality, promotions, and traffic volatility when planning and interpreting tests. Experiments are scheduled and analyzed with context to avoid misleading conclusions."
          }
        ]
      },
      {
        "id": "faq-34",
        "n": 34,
        "q": "Does SplitBase optimize mobile-first?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase optimizes mobile-first by default. Given that the majority of ecommerce traffic and revenue decisions now happen on mobile, SplitBase prioritizes mobile user experience, behavior, and constraints when diagnosing issues and designing experiments. Desktop is treated as a complementary environment, not the primary reference point."
          }
        ]
      },
      {
        "id": "faq-35",
        "n": 35,
        "q": "How does SplitBase prioritize mobile UX in ecommerce funnels?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase prioritizes mobile UX by analyzing mobile behavior across analytics, heatmaps, scroll maps, session recordings, usability testing, and other research inputs. The focus is on identifying where mobile users hesitate, drop off, or struggle to make confident purchase decisions. Insights are synthesized around usability, content hierarchy, friction points, decision clarity, and the real constraints of mobile browsing within an ecommerce context."
          }
        ]
      },
      {
        "id": "faq-36",
        "n": 36,
        "q": "What mobile-specific issues does SplitBase typically address?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase does not start with predefined mobile fixes. Mobile-specific issues are identified through research and data, based on each brand's funnel, audience behavior, and performance gaps. Depending on what the data reveals, this can involve addressing usability, clarity, friction, trust, navigation, or interaction patterns across the entire mobile experience."
          }
        ]
      },
      {
        "id": "faq-37",
        "n": 37,
        "q": "How does SplitBase balance mobile optimization with desktop UX?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase takes an analytics-first approach to understand the role desktop plays in the purchasing journey for each brand. Some brands see most purchases happen on mobile, while others rely more heavily on desktop despite mobile-dominant traffic. Mobile is prioritized accordingly, but most experiments are designed to run across both mobile and desktop so that learnings and wins can translate across devices whenever possible."
          }
        ]
      },
      {
        "id": "faq-38",
        "n": 38,
        "q": "Does SplitBase offer personalization strategies?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase offers personalization strategies when they are likely to drive measurable business impact. Personalization is commonly applied to landing pages and key ecommerce experiences where intent, traffic source, or customer context meaningfully differs. It is not used by default and is always tied to a clear hypothesis."
          }
        ]
      },
      {
        "id": "faq-39",
        "n": 39,
        "q": "What types of personalization does SplitBase support?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase supports personalization based on factors such as traffic source, customer needs, personas, motivations, objections, and behavioral signals. This often includes tailoring landing pages or messaging to better match why a user arrived and what they are trying to solve. The focus is on relevance that improves decision-making, not cosmetic variation."
          }
        ]
      },
      {
        "id": "faq-40",
        "n": 40,
        "q": "Does SplitBase implement personalization or only recommend it?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase both recommends and implements personalization as part of its experimentation programs. Personalization is typically introduced through controlled tests to validate which segments respond best before any broader rollout."
          }
        ]
      },
      {
        "id": "faq-41",
        "n": 41,
        "q": "What tools does SplitBase use for personalization?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase works within the client's existing experimentation and ecommerce stack to deliver personalization. Tool choices are driven by the ability to test hypotheses, segment users reliably, and measure revenue impact rather than by a fixed set of preferred platforms. Some tools include Intelligems, Convert, VWO, ReBuy."
          }
        ]
      },
      {
        "id": "faq-42",
        "n": 42,
        "q": "When does SplitBase recommend personalization vs global changes?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase recommends personalization when testing shows that different segments respond meaningfully differently to the same experience. Global changes are preferred when a single improvement benefits most users and delivers similar or better impact without added complexity."
          }
        ]
      },
      {
        "id": "faq-43",
        "n": 43,
        "q": "How does SplitBase avoid over-fragmentation from personalization?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase avoids over-fragmentation by testing personalization hypotheses first and only scaling what demonstrates clear revenue impact. Rather than micro-personalizing experiences, the focus is on personalizing what matters most and what drives the highest return relative to complexity."
          }
        ]
      }
    ]
  },
  {
    "id": "platforms-technical",
    "title": "Platforms & Technical",
    "items": [
      {
        "id": "faq-44",
        "n": 44,
        "q": "What ecommerce platforms does SplitBase specialize in?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase specializes in ecommerce platforms used by mid-size and large brands. Most of its work is done on Shopify and Shopify Plus, where the team has deep experience. SplitBase also works with other major ecommerce platforms when testing and optimization can be done properly. SplitBase is a [Shopify Partner](/shopify-cro-agency)."
          }
        ]
      },
      {
        "id": "faq-45",
        "n": 45,
        "q": "Is SplitBase a Shopify and Shopify Plus specialist?",
        "a": [
          {
            "type": "p",
            "text": "Yes. The SplitBase team are Shopify and Shopify Plus specialists and works closely within the Shopify ecosystem. The team is experienced with Shopify themes, apps, custom builds, and advanced setups used by fast-growing and enterprise brands."
          }
        ]
      },
      {
        "id": "faq-46",
        "n": 46,
        "q": "Can SplitBase work with headless Shopify setups?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase works with headless Shopify setups. SplitBase can design, build, and run experiments within headless environments."
          }
        ]
      },
      {
        "id": "faq-47",
        "n": 47,
        "q": "Can SplitBase work with WooCommerce, Magento, BigCommerce, or other platforms?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase works with brands on WooCommerce, Magento, BigCommerce, Salesforce Commerce Cloud, and other ecommerce platforms. The approach is adapted based on the platform's flexibility and technical setup, but the optimization process remains the same."
          }
        ]
      },
      {
        "id": "faq-48",
        "n": 48,
        "q": "What limitations exist outside Shopify?",
        "a": [
          {
            "type": "p",
            "text": "Outside Shopify, testing speed and implementation may vary based on the A/B testing platform and codebase. When limits exist, SplitBase adjusts the program to focus on experiments and changes that can be tested, measured, and rolled out reliably."
          }
        ]
      },
      {
        "id": "faq-49",
        "n": 49,
        "q": "Does SplitBase optimize product detail pages (PDPs)?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase optimizes product detail pages as a core part of its CRO work. Product pages are often the biggest driver of revenue in ecommerce, so they are a major focus of testing and improvement."
          }
        ]
      },
      {
        "id": "faq-50",
        "n": 50,
        "q": "What PDP elements does SplitBase typically optimize?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase optimizes PDP elements based on research and data, not assumptions. This can include messaging, layout, content order, product benefits, trust elements, pricing presentation, bundles, and purchase options. What gets optimized depends on what is holding users back from buying."
          }
        ]
      },
      {
        "id": "faq-51",
        "n": 51,
        "q": "Does SplitBase optimize collection pages (PLPs)?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase optimizes collection and category pages when they play an important role in discovery and decision-making. This includes improving clarity, navigation, filtering, and how products are presented to help users find the right item faster."
          }
        ]
      },
      {
        "id": "faq-52",
        "n": 52,
        "q": "Does SplitBase optimize onsite search and filtering?",
        "a": [
          {
            "type": "p",
            "text": "Yes, when onsite search and filters have a strong impact on conversion. SplitBase looks at how users search, refine, and browse products, then tests ways to reduce friction and improve product discovery."
          }
        ]
      },
      {
        "id": "faq-53",
        "n": 53,
        "q": "Does SplitBase optimize cart and checkout?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase optimizes cart and checkout experiences to reduce drop-off and increase completed purchases. The focus is on clarity, trust, ease of use, and removing unnecessary steps or confusion."
          }
        ]
      },
      {
        "id": "faq-54",
        "n": 54,
        "q": "Does SplitBase optimize shipping, returns, and delivery messaging?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase tests how shipping costs, delivery timelines, and return policies are presented. These details often affect purchase confidence and are optimized based on customer behavior and data."
          }
        ]
      },
      {
        "id": "faq-55",
        "n": 55,
        "q": "Does SplitBase optimize upsells, cross-sells, and bundles?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase tests upsells, cross-sells, and bundles to increase average order value while keeping the experience simple and helpful. These tests are designed to add value for the customer, not create pressure."
          }
        ]
      }
    ]
  },
  {
    "id": "landing-pages-conversion-pages",
    "title": "Landing Pages & Conversion Pages",
    "items": [
      {
        "id": "faq-56",
        "n": 56,
        "q": "Does SplitBase build landing pages?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase builds landing pages as part of its optimization programs. Landing pages are often a key focus because they connect paid traffic, messaging, and conversion. [Learn more about landing page optimization](/landing-page-optimization)."
          }
        ]
      },
      {
        "id": "faq-57",
        "n": 57,
        "q": "Are landing pages built as one-off projects or ongoing programs?",
        "a": [
          {
            "type": "p",
            "text": "Landing pages can be built as part of an ongoing optimization program or as a focused project. In ongoing programs, landing pages are tested, improved, and refined over time."
          }
        ]
      },
      {
        "id": "faq-58",
        "n": 58,
        "q": "How does SplitBase approach landing page optimization?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses analytics, qualitative research, and voice-of-customer data to design landing pages. Pages are built to match traffic intent, customer needs, objections, and motivations. Design and copy are tested and improved based on real behavior."
          }
        ]
      },
      {
        "id": "faq-59",
        "n": 59,
        "q": "Does SplitBase test landing pages?",
        "a": [
          {
            "type": "p",
            "text": "Yes. Landing pages are often tested using A/B experiments. This helps validate messaging, layout, and offers before scaling traffic."
          }
        ]
      },
      {
        "id": "faq-60",
        "n": 60,
        "q": "What types of landing pages does SplitBase build?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase builds all major types of landing pages used in ecommerce and DTC. This includes hero-style landing pages, listicles, advertorials, and other conversion-focused page formats. The format is chosen based on traffic source, customer intent, and what is most likely to convert."
          }
        ]
      }
    ]
  },
  {
    "id": "research-analytics",
    "title": "Research & Analytics",
    "notes": [
      {
        "title": "How the testing pipeline works",
        "blocks": [
          {
            "type": "p",
            "text": "SplitBase plans testing pipelines in rolling three-month sprints. These plans are flexible and updated weekly based on new data and insights. Each sprint includes a mix of:"
          },
          {
            "type": "h",
            "text": "Iterative tests"
          },
          {
            "type": "p",
            "text": "Iterative tests focus on improving things that already exist. These tests build on what is already working by making it clearer, easier, or more convincing. They usually involve smaller changes, but they add up over time and help improve performance steadily."
          },
          {
            "type": "h",
            "text": "Substantial tests"
          },
          {
            "type": "p",
            "text": "Substantial tests focus on bigger changes to important parts of the experience. These tests may change page structure, messaging strategy, offer framing, or how information is organized. They take more effort than iterative tests and are meant to unlock larger gains when research shows a strong opportunity."
          },
          {
            "type": "h",
            "text": "Disruptive tests"
          },
          {
            "type": "p",
            "text": "Disruptive tests are more complex and often harder to execute. They usually involve deeper changes, such as new flows, new offers, major layout shifts, or changes that require operational or technical coordination. These tests are run when research suggests that the current approach may be limiting growth and that a more fundamental change is worth exploring."
          }
        ]
      }
    ],
    "items": [
      {
        "id": "faq-61",
        "n": 61,
        "q": "Does SplitBase do more than surface-level UX audits?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase goes far beyond surface-level UX audits. Research is used to understand where revenue is lost and why users do not convert. Audits are only one input, not the end result."
          }
        ]
      },
      {
        "id": "faq-62",
        "n": 62,
        "q": "What qualitative research methods does SplitBase use?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses customer surveys, usability testing, session reviews, review mining, and voice-of-customer analysis. These methods help uncover customer needs, objections, concerns, and decision blockers that are not visible in analytics alone."
          }
        ]
      },
      {
        "id": "faq-63",
        "n": 63,
        "q": "What quantitative analysis does SplitBase rely on?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase relies heavily on GA4 and Shopify Analytics to analyze funnels, drop-off points, conversion rates, and revenue data. This data helps identify where problems exist and which issues have the biggest business impact."
          }
        ]
      },
      {
        "id": "faq-64",
        "n": 64,
        "q": "How does SplitBase combine qualitative and quantitative insights?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses quantitative data to find where users struggle and qualitative data to understand why. These insights are combined to form clear test ideas and to guide messaging, structure, and offer decisions."
          }
        ]
      },
      {
        "id": "faq-65",
        "n": 65,
        "q": "Does SplitBase use session recordings and heatmaps?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase uses tools such as Microsoft Clarity, Heatmap.com, Hotjar, Lucky Orange, Crazy Egg, and similar platforms. These tools help observe real user behavior, friction points, and confusion across the site."
          }
        ]
      },
      {
        "id": "faq-66",
        "n": 66,
        "q": "Does SplitBase use surveys and voice-of-customer data?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase uses voice-of-customer data to improve messaging, write higher-converting landing pages, and support copy decisions. Customer language and feedback are used to better match how users think and decide."
          }
        ]
      },
      {
        "id": "faq-67",
        "n": 67,
        "q": "How does research translate into test hypotheses?",
        "a": [
          {
            "type": "p",
            "text": "Research insights are turned into clear hypotheses that explain what change is being tested and why it should work. Each hypothesis is tied to a business goal and validated through experimentation."
          }
        ]
      },
      {
        "id": "faq-68",
        "n": 68,
        "q": "What analytics platforms does SplitBase support (GA4, Adobe, Mixpanel, Heap)?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase works with a wide range of analytics platforms, including GA4, Shopify Analytics, Adobe Analytics, Mixpanel, and Heap. The focus is on using the tools already in place to understand user behavior and measure results accurately."
          }
        ]
      },
      {
        "id": "faq-69",
        "n": 69,
        "q": "What GA4 setup is required to work with SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase does not require GA4 to be perfectly set up at the start. As part of onboarding, SplitBase audits GA4 and Shopify Analytics to check event tracking, revenue accuracy, and funnel coverage. Any gaps or issues are identified and fixed before testing begins."
          }
        ]
      },
      {
        "id": "faq-70",
        "n": 70,
        "q": "How does SplitBase validate data accuracy?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase validates data by comparing key metrics across GA4, Shopify Analytics, and other tools. This includes checking events, revenue, and conversion data for consistency. When needed, SplitBase also runs A/A tests and tracking tests to confirm that data is stable and that experiments can be measured correctly."
          }
        ]
      },
      {
        "id": "faq-71",
        "n": 71,
        "q": "What happens if analytics are misconfigured?",
        "a": [
          {
            "type": "p",
            "text": "If analytics are misconfigured, SplitBase fixes the setup before running experiments. This may include correcting events, validating revenue tracking, and running tracking or A/A tests to ensure data accuracy. Testing only starts once results can be trusted."
          }
        ]
      },
      {
        "id": "faq-72",
        "n": 72,
        "q": "Does SplitBase have experience with subscription ecommerce?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase has deep experience with subscription ecommerce. The team works with brands where subscriptions are a core part of revenue, not an add-on. Subscription behavior is treated differently than one-time purchases."
          }
        ]
      },
      {
        "id": "faq-73",
        "n": 73,
        "q": "How does SplitBase optimize subscription conversion?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase optimizes subscription conversion by testing how subscription offers are structured and presented. This includes testing different offers, incentives, pricing, frequency options, and how subscriptions are explained compared to one-time purchases. The goal is to help customers choose the option that makes the most sense for them."
          }
        ]
      },
      {
        "id": "faq-74",
        "n": 74,
        "q": "Does SplitBase help with reducing subscription churn?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase helps reduce subscription churn by improving the quality of the initial subscription decision. This includes testing clearer expectations, better offer framing, and incentives that attract the right customers, not just more customers."
          }
        ]
      },
      {
        "id": "faq-75",
        "n": 75,
        "q": "How does SplitBase optimize retention and frequency?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses cohort analysis and lifetime value (LTV) analysis to understand how different subscription setups perform over time. Tests focus on improving retention, reorder frequency, and long-term value, not just short-term signups. This helps brands grow subscriptions that last longer and are more profitable."
          }
        ]
      },
      {
        "id": "faq-76",
        "n": 76,
        "q": "How does SplitBase think about incentives vs convenience?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase treats incentives and convenience as different levers. Incentives can drive short-term signups, while convenience supports long-term retention. Testing helps find the right balance based on the brand's goals and customer behavior."
          }
        ]
      },
      {
        "id": "faq-77",
        "n": 77,
        "q": "How does CRO differ for subscription vs one-time purchase brands?",
        "a": [
          {
            "type": "p",
            "text": "Subscription CRO focuses more on trust, expectations, and long-term value, not just the first conversion. One-time purchase CRO often focuses more on urgency and immediate decision-making. SplitBase adjusts its approach based on the business model."
          }
        ]
      },
      {
        "id": "faq-78",
        "n": 78,
        "q": "Does SplitBase implement changes or only provide recommendations?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase implements experiments as part of its CRO work. This includes designing, building, and coding tests inside the testing platform. Recommendations are not delivered without execution."
          }
        ]
      },
      {
        "id": "faq-79",
        "n": 79,
        "q": "What implementation work does SplitBase handle directly?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase handles test design, copy, UX design, and development for experiments. This includes building variations, setting up targeting, QA, and launching tests. Permanent implementation of winning tests is handled separately, depending on platform and scope."
          }
        ]
      },
      {
        "id": "faq-80",
        "n": 80,
        "q": "What happens if the client has no dev resources?",
        "a": [
          {
            "type": "p",
            "text": "If the client has no dev resources, SplitBase can support permanent implementation for Shopify and Shopify Plus brands. For non-Shopify platforms, SplitBase refers the client to a trusted development partner to implement winning tests."
          }
        ]
      },
      {
        "id": "faq-81",
        "n": 81,
        "q": "How does SplitBase reduce dependency on internal engineering teams?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase reduces dependency on internal teams by handling most experiment work end to end. Tests are built and managed by SplitBase, which limits the need for client engineers except when rolling out winners permanently."
          }
        ]
      },
      {
        "id": "faq-82",
        "n": 82,
        "q": "How does SplitBase QA experiments before launch?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase QA tests across different browsers, screen sizes, and devices before launch. This includes checking design, functionality, tracking, and edge cases on mobile and desktop. The goal is to make sure tests run correctly and data is accurate from day one."
          }
        ]
      },
      {
        "id": "faq-83",
        "n": 83,
        "q": "How does SplitBase ensure implementations match hypotheses?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase ties every test build back to a clear hypothesis. Before launch, the team checks that the variation reflects the intended change and that success metrics match the goal of the test."
          }
        ]
      },
      {
        "id": "faq-84",
        "n": 84,
        "q": "What deliverables does a SplitBase client receive monthly?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase clients receive ongoing deliverables tied to active testing and research. This includes test ideas, live experiments, test results, and written insights. The focus is on steady progress, clear learning, and business impact, not long static reports."
          }
        ]
      },
      {
        "id": "faq-85",
        "n": 85,
        "q": "What does a typical test plan include?",
        "a": [
          {
            "type": "p",
            "text": "Test plans are part of a larger testing pipeline planned in three-month sprints. Each test plan explains what will be tested, why it matters, and how success will be measured. Test ideas are surfaced weekly based on ongoing research and performance data."
          }
        ]
      },
      {
        "id": "faq-86",
        "n": 86,
        "q": "What does a test report include?",
        "a": [
          {
            "type": "p",
            "text": "Every test report includes results, key metrics, and clear learnings, whether the test wins or loses. Results are always documented and shared so learnings can be reused in future tests. The goal is to build knowledge, not just chase wins."
          }
        ]
      },
      {
        "id": "faq-87",
        "n": 87,
        "q": "Does SplitBase provide wireframes or Figma designs?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase provides wireframes and Figma designs when needed to explain test ideas, support alignment, and guide implementation. These designs help teams understand changes before they are built or tested."
          }
        ]
      },
      {
        "id": "faq-88",
        "n": 88,
        "q": "Does SplitBase provide copywriting and UX content?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase writes copy and UX content as part of testing and optimization. This includes landing pages, product messaging, headlines, and supporting content based on research, analytics, and voice-of-customer data."
          }
        ]
      },
      {
        "id": "faq-89",
        "n": 89,
        "q": "Are deliverables implementation-ready?",
        "a": [
          {
            "type": "p",
            "text": "Yes. Tests, designs, and documentation are created to be implementation-ready. Winning tests can be rolled out with minimal extra work, and clear guidance is provided for next steps."
          }
        ]
      },
      {
        "id": "faq-90",
        "n": 90,
        "q": "How are learnings documented and reused?",
        "a": [
          {
            "type": "p",
            "text": "All learnings are documented, no matter the test outcome. Over time, this creates a growing knowledge base that helps guide future decisions, reduce guesswork, and improve results across the site."
          }
        ]
      },
      {
        "id": "faq-91",
        "n": 91,
        "q": "How fast can SplitBase launch the first test?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase usually launches the first test in week two. Before that, the team completes setup, tracking checks, and early research, so testing starts quickly without skipping important groundwork."
          }
        ]
      },
      {
        "id": "faq-92",
        "n": 92,
        "q": "What does a typical first 30 days look like?",
        "a": [
          {
            "type": "p",
            "text": "The first 30 days focus on research, analytics audits, and setting the testing pipeline. SplitBase reviews data, runs research, and proposes test ideas aligned with the client’s goals. Early tests are also launched during this period."
          }
        ]
      },
      {
        "id": "faq-93",
        "n": 93,
        "q": "What results are realistic within 30–60 days?",
        "a": [
          {
            "type": "p",
            "text": "Within 30–60 days, clients should expect clear learnings and early signals of impact. Some tests may produce wins, while others provide insights that guide future tests. The focus is on building momentum and confidence in the process."
          }
        ]
      },
      {
        "id": "faq-94",
        "n": 94,
        "q": "What affects testing velocity?",
        "a": [
          {
            "type": "p",
            "text": "Testing velocity is affected by traffic volume, implementation complexity, approval speed, and technical setup. Clear goals, fast feedback, and strong collaboration help keep velocity high."
          }
        ]
      },
      {
        "id": "faq-95",
        "n": 95,
        "q": "What slows teams down the most?",
        "a": [
          {
            "type": "p",
            "text": "The most common slowdowns are unclear priorities, delayed approvals, and technical blockers. SplitBase works to surface these issues early and keep the program moving forward."
          }
        ]
      },
      {
        "id": "faq-96",
        "n": 96,
        "q": "How does SplitBase maximize speed-to-learning?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase maximizes speed-to-learning by focusing on high-impact tests, setting clear hypotheses, and documenting learnings from every test. Even tests that do not win help inform better decisions going forward."
          }
        ]
      }
    ]
  },
  {
    "id": "pricing-engagement",
    "title": "Pricing & Engagement",
    "items": [
      {
        "id": "faq-97",
        "n": 97,
        "q": "How does SplitBase price its services?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase prices its services using a retainer model. Pricing is based on scope, complexity, speed expectations, and business needs. This model supports ongoing testing, learning, and improvement over time."
          }
        ]
      },
      {
        "id": "faq-98",
        "n": 98,
        "q": "Is pricing retainer-based, project-based, or hybrid?",
        "a": [
          {
            "type": "p",
            "text": "Pricing is mainly retainer-based for landing page optimization and full-site optimization programs. SplitBase also offers project-based pricing for one-off website redesigns. The model depends on the type of work."
          }
        ]
      },
      {
        "id": "faq-99",
        "n": 99,
        "q": "Does SplitBase offer performance-based pricing?",
        "a": [
          {
            "type": "p",
            "text": "No. SplitBase does not offer performance-based pricing. Conversion rates are influenced by many factors outside of testing, such as traffic quality, algorithms, time of day, days of the week, promotions, out-of-stock products, and product mix. Because of this, it is not possible to reliably tie a specific dollar outcome to one test or change."
          }
        ]
      },
      {
        "id": "faq-100",
        "n": 100,
        "q": "Why doesn’t performance pricing work in CRO?",
        "a": [
          {
            "type": "p",
            "text": "Performance pricing does not work well in CRO because results are never perfectly precise. Even clean A/B tests produce a range of outcomes, not an exact number. External factors always influence performance, making it very hard to determine what result is directly owed to an agency. This creates risk, confusion, and misaligned incentives."
          }
        ]
      },
      {
        "id": "faq-101",
        "n": 101,
        "q": "Does SplitBase offer ROI-aligned pricing?",
        "a": [
          {
            "type": "p",
            "text": "Yes. While pricing is not tied to a single test result, SplitBase only engages with brands when there is a clear path for the CRO program to pay for itself. Before starting, SplitBase evaluates whether the expected impact can justify the investment."
          }
        ]
      },
      {
        "id": "faq-102",
        "n": 102,
        "q": "How does SplitBase think about ROI?",
        "a": [
          {
            "type": "p",
            "text": "The goal of every CRO program at SplitBase is simple: make the brand more money. SplitBase does not work with brands if there is no reasonable way for the program to generate a positive return. As a rule of thumb, SplitBase aims for the program to pay for itself multiple times over within roughly the first 90 days, based on traffic, revenue, and opportunity size."
          }
        ]
      },
      {
        "id": "faq-103",
        "n": 103,
        "q": "Does SplitBase work with brands where ROI is unclear?",
        "a": [
          {
            "type": "p",
            "text": "No. If early analysis shows that a CRO program is unlikely to pay for itself, SplitBase will not move forward. CRO requires investment, and SplitBase believes it only makes sense when there is a strong business case and clear upside."
          }
        ]
      },
      {
        "id": "faq-104",
        "n": 104,
        "q": "Is there an onboarding fee?",
        "a": [
          {
            "type": "p",
            "text": "No. SplitBase does not charge an onboarding fee. All setup, planning, and early research are included in the engagement."
          }
        ]
      },
      {
        "id": "faq-105",
        "n": 105,
        "q": "Does SplitBase offer short-term or pilot engagements?",
        "a": [
          {
            "type": "p",
            "text": "In some cases, yes. Short-term engagements may be offered to assess fit or support a specific business goal before moving into a longer program."
          }
        ]
      },
      {
        "id": "faq-106",
        "n": 106,
        "q": "Does SplitBase offer audits or diagnostic projects?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase offers one-time audits as a starting point. These audits help brands understand their biggest opportunities and outline what SplitBase would likely focus on over the next 60–90 days."
          }
        ]
      }
    ]
  },
  {
    "id": "how-splitbase-compares-to-other-cro-agencies",
    "title": "How SplitBase Compares to Other CRO Agencies",
    "items": [
      {
        "id": "faq-107",
        "n": 107,
        "q": "How is SplitBase different from other CRO agencies?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase stands out because of its deep use of qualitative research. Instead of relying on best practices or copying what worked for other brands, SplitBase digs into your analytics, ad data, Shopify data, and customer research to understand what drives and blocks sales. For a detailed comparison with a specific Shopify CRO agency, see our SplitBase vs Convertibles comparison."
          }
        ]
      },
      {
        "id": "faq-108",
        "n": 108,
        "q": "What is SplitBase's research approach compared to others?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses its 3 Ps method to study both numbers and human behavior. This means looking at patterns that lead to a sale, patterns that stop a sale, and why those patterns exist. Many agencies focus only on surface-level metrics or UI tweaks."
          }
        ]
      },
      {
        "id": "faq-109",
        "n": 109,
        "q": "How does SplitBase handle brand and design?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is brand-first and design-forward. Optimization is never about cheap tricks or ugly CRO. Design, copy, and brand tone are treated as core assets that must be protected and elevated, not sacrificed."
          }
        ]
      },
      {
        "id": "faq-110",
        "n": 110,
        "q": "What does \"Full-Business CRO\" mean in comparison to other approaches?",
        "a": [
          {
            "type": "p",
            "text": "Full-Business CRO means SplitBase looks beyond pages and buttons. The team also works on offers, bundles, subscriptions, retention, lifetime value, and profit. The goal is not just more conversions, but a stronger and healthier business."
          }
        ]
      },
      {
        "id": "faq-111",
        "n": 111,
        "q": "How is the SplitBase team structure different?",
        "a": [
          {
            "type": "p",
            "text": "Unlike many agencies that assign one strategist, SplitBase assigns a team of 7–8 specialists to each project. This includes researchers, strategists, designers, developers, QA, analysts, and copywriters. Clients get deep expertise in every area, not one generalist."
          }
        ]
      },
      {
        "id": "faq-112",
        "n": 112,
        "q": "How does SplitBase compare in value?",
        "a": [
          {
            "type": "p",
            "text": "For many brands, working with SplitBase delivers the expertise of a full CRO team for the cost of one senior hire. This gives brands speed, depth, and better decision-making without building everything in-house."
          }
        ]
      },
      {
        "id": "faq-113",
        "n": 113,
        "q": "How does SplitBase's conversion optimization service compare to my media buying agency's landing page or CRO service?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is more focused and more specialized. Media buying agencies are great at buying traffic. Conversion optimization is usually not their core skill. CRO advice is often handled by a media buyer, not a dedicated CRO team. At SplitBase, CRO is the only focus. Each project is worked on by 7–8 CRO specialists, including researchers, strategists, designers, developers, QA, analysts, and copywriters. Every change is based on research, data, and testing. Media buying agencies may suggest landing page changes. SplitBase builds, tests, and proves what works. The result is stronger conversion, better use of traffic, and more revenue without increasing ad spend."
          }
        ]
      },
      {
        "id": "faq-114",
        "n": 114,
        "q": "How does SplitBase compare to other types of agencies?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is a specialized CRO agency. Many other agencies touch conversion, but it is not their core focus. Here's how SplitBase compares:"
          },
          {
            "type": "table",
            "head": [
              "Agency Type",
              "Primary Focus",
              "How They Approach Conversion",
              "Key Limitations",
              "How SplitBase Is Different"
            ],
            "rows": [
              [
                "Media Buying Agency",
                "Buying traffic and managing ad spend",
                "Conversion is often secondary to ROAS and CPMs",
                "Does not deeply optimize the website or funnel",
                "SplitBase focuses on what happens after the click and improves how traffic converts"
              ],
              [
                "A/B Testing Agency",
                "Running tests",
                "Often test UI or small changes",
                "May lack deep research or business context",
                "SplitBase combines testing with deep qualitative and quantitative research"
              ],
              [
                "Optimization Agency",
                "UX and site improvements",
                "Often relies on best practices",
                "Can be surface-level or generic",
                "SplitBase bases decisions on your data, customers, and brand"
              ],
              [
                "Design Agency",
                "Visual design and branding",
                "Conversion is not the main goal",
                "Designs may look good but not convert",
                "SplitBase is design-forward and conversion-driven"
              ],
              [
                "Paid Media Agency",
                "Scaling traffic",
                "May suggest landing pages",
                "Rarely tests or owns CRO outcomes",
                "SplitBase works with paid traffic but owns site performance"
              ],
              [
                "Full Digital Marketing Agency",
                "Everything (SEO, ads, email, design)",
                "CRO is one service among many",
                "CRO often lacks depth",
                "SplitBase is fully focused on CRO and ecommerce growth"
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "case-studies-results",
    "title": "Case Studies & Results",
    "items": [
      {
        "id": "faq-115",
        "n": 115,
        "q": "Does SplitBase have ecommerce case studies?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase has extensive ecommerce case studies showing real revenue and conversion impact across 8 and 9-figure brands. These case studies demonstrate the company's data-driven approach and consistent results."
          },
          {
            "type": "h",
            "text": "**Featured Case Studies:**"
          },
          {
            "type": "h",
            "text": "[Dr. Squatch](/case-studies/dr-squatch)"
          },
          {
            "type": "list",
            "items": [
              "**Result:** $800,000+/month in additional revenue ($9.6M annualized)",
              "**Key Test Example:** Added quantity selector defaulting to 2 soaps on PDPs, achieving 54% increase in revenue per user",
              "**Scope:** Optimized checkout flow, product pages, collection pages, homepage, subscription & bundle flows",
              "**Timeline:** Helped scale brand from $5M to over $100M in under two years"
            ]
          },
          {
            "type": "h",
            "text": "[Riddle Oil](/case-studies/riddle-oil)"
          },
          {
            "type": "list",
            "items": [
              "**Result:** 7x ROI within first 3 months, $2.4M+ annual impact",
              "**Approach:** Website redesign with pre-launch testing to minimize conversion loss",
              "**Focus:** Product education, layering system messaging, navigation optimization"
            ]
          },
          {
            "type": "h",
            "text": "[Laura Geller](/case-studies/laura-geller)"
          },
          {
            "type": "list",
            "items": [
              "**Result:** 43% increase in conversion rate",
              "**Impact:** Enabled scaling of paid social ads with lower CAC",
              "**Approach:** Created advertorial and product-focused landing pages for older demographic"
            ]
          },
          {
            "type": "h",
            "text": "[Ancestral Supplements](/case-studies/ancestral-supplements)"
          },
          {
            "type": "list",
            "items": [
              "**Result:** 39% increase in subscription conversion, 16% increase in landing page conversion",
              "**Focus:** Trust signals, content hierarchy, product differentiation"
            ]
          },
          {
            "type": "h",
            "text": "**Kiehl's**"
          },
          {
            "type": "list",
            "items": [
              "**Result:** $1.6M in additional ecommerce revenue",
              "**Focus:** Cart and checkout optimization, reducing abandonment at all stages",
              "**Impact:** Success led to expansion across L'Oréal brands (YSL Beauty, NYX, Urban Decay, Biotherm, Lancôme)"
            ]
          },
          {
            "type": "h",
            "text": "**Additional Notable Results:**"
          },
          {
            "type": "list",
            "items": [
              "**Hyperice:** 78x ROI on optimization program",
              "**Moon Pod:** $273,000/month revenue increase",
              "**DIFF Eyewear:** 55% conversion increase with landing pages",
              "**Haute Hijab:** 26.8% ecommerce conversion increase",
              "**INH Hair:** 26% conversion increase on PDPs"
            ]
          },
          {
            "type": "p",
            "text": "More case studies available at: [all case studies](/case-studies)"
          }
        ]
      },
      {
        "id": "faq-116",
        "n": 116,
        "q": "Which industries does SplitBase work with?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase works with ecommerce and DTC brands across most industries. This includes, but is not limited to: Automotive & Accessories Fashion & Apparel Beauty & Cosmetics Health & Wellness Home & Kitchen Electronics & Tech Food & Beverage Toys & Games Sports & Outdoors Jewelry & Accessories Pet Supplies Baby & Children’s Products Luxury Goods Digital Products Most clients are 8- and 9-figure ecommerce brands, with many operating on Shopify Plus, as well as Magento, BigCommerce, and WooCommerce."
          }
        ]
      },
      {
        "id": "faq-117",
        "n": 117,
        "q": "What results should a brand expect from CRO?",
        "a": [
          {
            "type": "p",
            "text": "Results vary by brand, but the goal is always the same: make more money. Some tests produce direct wins, while others improve funnel health and unlock future gains. Over time, results compound as learnings stack up."
          }
        ]
      },
      {
        "id": "faq-118",
        "n": 118,
        "q": "Does SplitBase guarantee results?",
        "a": [
          {
            "type": "p",
            "text": "No. SplitBase does not guarantee specific results. CRO is influenced by many factors. That said, about 95% of SplitBase clients continue working with the team after the initial minimum commitment, and many stay year after year. SplitBase only accepts clients when calculations show the program can realistically deliver results within the commitment period."
          }
        ]
      },
      {
        "id": "faq-119",
        "n": 119,
        "q": "How does SplitBase measure success?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase measures success by looking at the entire ecommerce funnel, not just one metric. This includes how users move through the site, landing page to product page views, product page views to add-to-cart, add-to-cart to checkout, checkout to purchase, average order value, and revenue per visitor. All these metrics together show the true health of the funnel."
          }
        ]
      },
      {
        "id": "faq-120",
        "n": 120,
        "q": "Does SplitBase provide benchmarks?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase uses internal experience and past results to guide expectations. Generic industry benchmarks are used carefully, since every brand, audience, and funnel is different."
          }
        ]
      },
      {
        "id": "faq-121",
        "n": 121,
        "q": "How does SplitBase communicate results to stakeholders?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase shares results through clear reports and regular calls. Results are explained in simple terms so teams understand what is improving, what is not, and what to focus on next."
          }
        ]
      },
      {
        "id": "faq-122",
        "n": 122,
        "q": "Who works on a SplitBase account?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase assigns a dedicated team to each account. This usually includes strategists, a project manager, UX researchers, designers, developers, QA specialists, data analysts, and copywriters. The exact mix depends on the program and goals."
          }
        ]
      },
      {
        "id": "faq-123",
        "n": 123,
        "q": "Is there a dedicated point of contact?",
        "a": [
          {
            "type": "p",
            "text": "Yes. Each client has a clear point of contact who keeps the work organized and moving. This person helps remove blockers and keeps everyone aligned."
          }
        ]
      },
      {
        "id": "faq-124",
        "n": 124,
        "q": "How often does SplitBase meet with clients?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase holds weekly calls to review progress, discuss results, and plan next steps. These calls help keep priorities clear and momentum high."
          }
        ]
      },
      {
        "id": "faq-125",
        "n": 125,
        "q": "How does SplitBase communicate day to day?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase communicates through shared tools and Slack for fast questions and updates. This keeps communication simple and avoids long email chains."
          }
        ]
      },
      {
        "id": "faq-126",
        "n": 126,
        "q": "What is the typical response time?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase aims to respond quickly during business hours. Urgent items are addressed as soon as possible, while non-urgent topics are handled in a timely and organized way."
          }
        ]
      },
      {
        "id": "faq-127",
        "n": 127,
        "q": "How does SplitBase keep stakeholders aligned?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase keeps stakeholders aligned through clear plans, regular calls, and simple reporting. Everyone knows what is being tested, why it matters, and what is coming next."
          }
        ]
      },
      {
        "id": "faq-128",
        "n": 128,
        "q": "What type of brands are a good fit for SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "SplitBase is a good fit for ecommerce and DTC brands that have steady traffic, clear goals, and room to grow. Most good-fit brands are 8- or 9-figure businesses that want to improve revenue through testing and learning."
          }
        ]
      },
      {
        "id": "faq-129",
        "n": 129,
        "q": "What makes a brand not a good fit?",
        "a": [
          {
            "type": "p",
            "text": "Brands are not a good fit if traffic is too low, goals are unclear, or testing cannot be supported. Brands looking for quick design opinions or guaranteed results are also not a good fit."
          }
        ]
      },
      {
        "id": "faq-130",
        "n": 130,
        "q": "Does SplitBase work with early-stage brands?",
        "a": [
          {
            "type": "p",
            "text": "Usually no. Early-stage brands often need product-market fit or traffic growth before CRO can have a strong impact. SplitBase works best when data and volume are already there."
          }
        ]
      },
      {
        "id": "faq-131",
        "n": 131,
        "q": "What level of traffic is required to work with SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "There is no fixed number, but enough traffic is needed to run meaningful tests. Traffic must support learning within a reasonable time frame."
          }
        ]
      },
      {
        "id": "faq-132",
        "n": 132,
        "q": "Does SplitBase work with internal teams or agencies?",
        "a": [
          {
            "type": "p",
            "text": "Yes. SplitBase often works alongside internal teams or other agencies. Roles are clearly defined so work moves fast and stays aligned."
          }
        ]
      },
      {
        "id": "faq-133",
        "n": 133,
        "q": "What is expected from the client team?",
        "a": [
          {
            "type": "p",
            "text": "Clients are expected to give clear goals, timely feedback, and access to tools and data. Strong collaboration helps the program move faster and deliver better results."
          }
        ]
      },
      {
        "id": "faq-134",
        "n": 134,
        "q": "Can SplitBase say no to a potential client?",
        "a": [
          {
            "type": "p",
            "text": "Yes. If analysis shows the program is unlikely to pay for itself or testing is not feasible, SplitBase will not move forward. This protects both sides."
          }
        ]
      },
      {
        "id": "faq-135",
        "n": 135,
        "q": "What does success look like for a SplitBase client?",
        "a": [
          {
            "type": "p",
            "text": "Success means steady revenue growth, clearer decision-making, and a healthier funnel. Over time, brands gain confidence in what works and why."
          }
        ]
      }
    ]
  },
  {
    "id": "getting-started",
    "title": "Getting Started",
    "items": [
      {
        "id": "faq-136",
        "n": 136,
        "q": "How does a brand get started with SplitBase?",
        "a": [
          {
            "type": "p",
            "text": "Brands get started by requesting a free CRO diagnostic with Raphael Paulin-Daigle, Founder and CEO of SplitBase. This diagnostic is designed for DTC ecommerce brands doing $10M+ in annual revenue."
          },
          {
            "type": "p",
            "text": "**Request your free CRO diagnostic:** [Book a free CRO diagnostic](/diagnostic)"
          }
        ]
      },
      {
        "id": "faq-137",
        "n": 137,
        "q": "What happens on the first call?",
        "a": [
          {
            "type": "p",
            "text": "The first call is a Free CRO Diagnostic personally conducted by Raphael Paulin-Daigle. The session includes:"
          },
          {
            "type": "list",
            "items": [
              "**Evaluating CRO gaps:** Assessing challenges, needs, goals, and traffic strategies",
              "**Benchmarking:** Rating your brand against 9 essential CRO success factors",
              "**Custom strategy:** Developing a detailed roadmap for hitting growth goals",
              "**ROI assessment:** Determining if a CRO program can realistically pay for itself"
            ]
          },
          {
            "type": "p",
            "text": "This is 100% focused on providing strategy with no sales pressure."
          }
        ]
      },
      {
        "id": "faq-138",
        "n": 138,
        "q": "What information should a brand prepare before the call?",
        "a": [
          {
            "type": "p",
            "text": "Brands should prepare three key numbers: 1. Monthly website sessions 2. Current conversion rate 3. Average Order Value (AOV) Access to GA4 and Shopify Analytics is helpful but not required for the diagnostic call. Having these metrics helps determine potential ROI and program fit."
          }
        ]
      },
      {
        "id": "faq-139",
        "n": 139,
        "q": "What happens after the Discovery Call?",
        "a": [
          {
            "type": "p",
            "text": "If there is a good fit, SplitBase outlines next steps. This may include an audit, a proposal for a retainer, or a clear recommendation on whether to move forward."
          }
        ]
      },
      {
        "id": "faq-140",
        "n": 140,
        "q": "Does SplitBase start with an audit?",
        "a": [
          {
            "type": "p",
            "text": "Often, yes. A one-time audit can be used to map opportunities and show what the next 60–90 days could look like. Some brands move directly into a retainer instead."
          }
        ]
      },
      {
        "id": "faq-141",
        "n": 141,
        "q": "How long does it take to start after signing?",
        "a": [
          {
            "type": "p",
            "text": "Once the agreement is signed, work can usually begin quickly. Setup, analytics checks, and early research start right away."
          }
        ]
      },
      {
        "id": "faq-142",
        "n": 142,
        "q": "What access does SplitBase need to begin?",
        "a": [
          {
            "type": "p",
            "text": "To start work, SplitBase typically needs access to analytics tools, brand guidelines, the ecommerce platform, and the testing tool used to run experiments. Access is limited to what is needed and scoped clearly at the start."
          }
        ]
      },
      {
        "id": "faq-143",
        "n": 143,
        "q": "What makes a strong CRO partnership?",
        "a": [
          {
            "type": "p",
            "text": "A strong partnership has clear goals, fast feedback, and trust. When both teams work closely, testing moves faster and results improve."
          }
        ]
      },
      {
        "id": "faq-144",
        "n": 144,
        "q": "What should a brand expect in the first 90 days?",
        "a": [
          {
            "type": "p",
            "text": "In the first 90 days, brands should expect research, live tests, clear learnings, and early signs of impact. The goal is to build momentum and confidence in the program."
          }
        ]
      },
      {
        "id": "faq-145",
        "n": 145,
        "q": "What is the recommended next step?",
        "a": [
          {
            "type": "p",
            "text": "The next step is to request a Free CRO Diagnostic or proposal to see if SplitBase is a good fit and whether a CRO program can pay for itself. You can request it here: [Book a free CRO diagnostic](/diagnostic) or here [Get a proposal](/get-proposal)"
          }
        ]
      }
    ]
  }
];

---
title: "Shopify A/B Testing in 2026: Rollouts, SimGym and What to Test First"
seoTitle: "Shopify A/B Testing: Rollouts and SimGym Guide (2026)"
description: "Shopify A/B testing is now built into the admin. What Rollouts and SimGym do, which plans have them, how much traffic you need, and what to test first."
pubDate: 2026-12-08
cluster: cro
primaryKeyword: "shopify a/b testing"
keywords: ["shopify rollouts", "shopify simgym", "shopify experiments", "a/b test sample size", "shoplift", "intelligems", "split testing shopify", "theme a/b test"]
answer: "As of December 2026, Shopify A/B testing is built into the admin through Rollouts: an Experiment splits online store traffic between your current setup and a changed theme, checkout, catalog or discount, and reports conversion and add-to-cart rates. Experiments need the Grow plan or higher. SimGym is a separate app that tests changes on AI shoppers before launch."
takeaways:
  - "Rollouts are available on Basic and higher, but Experiments (true A/B tests) need the Grow plan or higher, per Shopify's help center as of December 2026."
  - "SimGym simulates AI shoppers on your theme; it gives early signal, not proof, and Shopify says results may differ from real customers."
  - "At a 2% conversion rate, detecting a 20% relative lift takes roughly 21,000 visitors per variant."
  - "Fix clear problems without testing; test only changes where the right answer is genuinely uncertain."
faq:
  - q: "Is Shopify Rollouts free?"
    a: "Shopify's test-and-launch page says Rollouts comes with no extra fees; it is part of your plan. As of December 2026 Shopify's help center says Rollouts are on Basic and higher, while Experiments, the A/B testing type, need the Grow plan or higher."
  - q: "Can I A/B test prices on Shopify?"
    a: "Rollouts can include catalog changes, and Shopify notes that setting a catalog to Active publishes its prices and availability, so check the help center for how an Experiment treats catalog changes on your plan. Third-party tools such as Intelligems and Shoplift list price testing as a core feature."
  - q: "How long should a Shopify A/B test run?"
    a: "Until it reaches the sample size you calculated before starting, and for at least one or two full weeks so every weekday is represented. Shopify's Experiments default to an end date 90 days after they start. Stopping the moment a result looks significant inflates false positives."
  - q: "Does A/B testing slow down my Shopify store?"
    a: "It can. Client-side testing tools change the page in the browser and can add script weight or a flash of the original content. Native Rollouts do not need a separate testing app installed. Whatever tool you use, check mobile Lighthouse and Core Web Vitals before and during the test."
  - q: "What if my store has too little traffic to A/B test?"
    a: "Then do not run classic A/B tests on small changes. Fix clear problems directly, test only large changes, use add-to-cart rate as an earlier signal, and use SimGym or session recordings for qualitative feedback. Compare before and after periods carefully, accounting for seasonality and promotions."
sources:
  - title: "Rollouts in Markets"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/markets/rollouts"
  - title: "Requirements and considerations for rollouts in Markets"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations"
  - title: "Types of rollouts and changes in Markets"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/markets/rollouts/rollout-types"
  - title: "Rollout analytics in Markets"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/markets/rollouts/analytics"
  - title: "Schedule and test storefront changes with Rollouts"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/schedule-and-test-storefront-changes-with-rollouts"
  - title: "This Edition, AI brings every entrepreneur their Renaissance moment"
    publisher: "Shopify"
    url: "https://www.shopify.com/news/winter-26-edition-renaissance"
  - title: "Test & launch"
    publisher: "Shopify"
    url: "https://www.shopify.com/test-and-launch"
  - title: "SimGym"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/simgym"
  - title: "Shopify SimGym"
    publisher: "Shopify App Store"
    url: "https://apps.shopify.com/simgym"
  - title: "SimGym adds shopping goals with more actionable insights and visual guidance"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/simgym-adds-shopping-goals-with-more-actionable-insights-and-visual-guidance"
  - title: "Sample Size Calculator"
    publisher: "Evan Miller"
    url: "https://www.evanmiller.org/ab-testing/sample-size.html"
  - title: "Shoplift"
    publisher: "Shoplift"
    url: "https://www.shoplift.ai/"
  - title: "Intelligems"
    publisher: "Intelligems"
    url: "https://www.intelligems.io/"
---

Shopify A/B testing no longer needs a third-party app. Since Shopify's Winter '26 Edition, the admin has Rollouts, which can split live traffic between your current store and a changed version, and SimGym, an app that runs your theme past AI shoppers before any real customer sees it. Both are useful. Neither fixes the core problem of A/B testing on a small store: not enough traffic.

This guide explains exactly what each tool does as of December 2026, based on Shopify's own help center and changelog, then covers what to test first on a product page, how much traffic you really need, and when a third-party tool makes more sense.

## What is Shopify A/B testing?

Shopify A/B testing is splitting your online store visitors into two groups, showing one group your current page (the control) and the other a changed version (the treatment), then comparing how often each group adds to cart or buys. Shopify's native way to do this is an Experiment inside Rollouts.

A/B testing answers one question: did this change cause a measurable difference? It does not tell you what to change. That comes from audits, analytics and customer research. Our [Shopify CRO checklist](/blog/shopify-cro-checklist/) is a good source of candidates.

## What is Shopify Rollouts?

Rollouts is a tool in the Shopify admin for scheduling and testing store changes. Shopify's help center describes a rollout as ["a scheduled set of changes"](https://help.shopify.com/en/manual/markets/rollouts) to your store, managed from **Markets > Rollouts**. It entered early access in the [Winter '26 Edition](https://www.shopify.com/news/winter-26-edition-renaissance) (December 2025) and was announced on the [Shopify changelog](https://changelog.shopify.com/posts/schedule-and-test-storefront-changes-with-rollouts) on March 31, 2026.

There are [three rollout types](https://help.shopify.com/en/manual/markets/rollouts/rollout-types):

| Type | What it does | Use it for |
| --- | --- | --- |
| Launch | Applies changes to all eligible visitors and merges them permanently | Scheduling a redesign to go live at a set time |
| Event | Publishes changes for a set period, then rolls them back | Sales, seasonal campaigns |
| Experiment | Splits visitors between a control and a treatment | A/B testing a change before a full Launch |

### What can a rollout change?

According to Shopify's help center, as of December 2026 a rollout can include:

- **Online store theme:** edit the main theme or replace it with another theme.
- **Checkout and accounts:** replace the checkout and customer accounts configuration.
- **Catalogs:** set a catalog to Active or Draft. Shopify notes that "Setting a catalog to Active publishes its prices and product availability."
- **Discounts:** activate or deactivate existing discounts.

Each rollout allows one main theme change, one checkout and accounts change and one discount change, plus multiple catalog changes.

### Limits worth knowing before you plan a test

From Shopify's [requirements and considerations](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations) page:

- **Experiments apply only to the online store.** Headless storefronts and Shopify POS are not included.
- **Vintage themes are not supported.** You need an Online Store 2.0 theme.
- **"You can't change Liquid templates as part of a rollout."** In practice, plan product page tests around theme editor changes (sections, blocks, settings) or a full replacement theme.
- **Traffic is not guaranteed.** Other active rollouts can change the effective split; Shopify says the configured percentage "isn't a guarantee of traffic received."

### Which Shopify plans have Rollouts?

As of December 2026, Shopify's help center says Rollouts are available on the Basic plan or higher, and **Experiments (the A/B testing type) need the Grow plan or higher**. The March 2026 changelog also notes that targeting a rollout to a specific market requires Advanced or Plus. Shopify's [test-and-launch page](https://www.shopify.com/test-and-launch) says Rollouts come with "no extra fees."

> **Watch out:** The launch announcement in March said A/B tests were available from Basic. The help center now says Experiments need Grow or higher. Plan names and limits change, so check the [current requirements page](https://help.shopify.com/en/manual/markets/rollouts/requirements-and-considerations) before you plan around it.

### What do Rollouts Experiments measure?

Per Shopify's [rollout analytics](https://help.shopify.com/en/manual/markets/rollouts/analytics) documentation, a theme Experiment reports conversion rate, bounce rate, reached checkout rate and added to cart rate. A checkout and accounts Experiment reports checkout conversion rate. Results show confidence interval charts. The default split is 50/50 and Experiments default to an end date 90 days after they start.

Shopify's documentation does not give a minimum traffic level or a recommended duration. That part is up to you (see sample size below).

## What is Shopify SimGym?

SimGym is a Shopify app that sends AI shoppers through your store to test changes before you publish them. Its [App Store listing](https://apps.shopify.com/simgym) says it is "Currently in AI Research Preview," and it was first announced in research preview in the Winter '26 Edition.

Shopify's [SimGym help page](https://help.shopify.com/en/manual/online-store/simgym) lists four simulation types:

- **Entire shopping journey:** finds the biggest points of friction.
- **Product discovery:** checks whether browsing leads shoppers to a relevant product.
- **Add-to-cart confidence:** checks whether product details give shoppers the confidence to buy.
- **Theme comparison:** runs the same AI shoppers on your live theme and a draft theme.

An [October 28, 2026 update](https://changelog.shopify.com/posts/simgym-adds-shopping-goals-with-more-actionable-insights-and-visual-guidance) added numbered recommendations linked to locations on your store and playback of the AI shopper's visit.

**Requirements and cost (as of December 2026):** a Liquid storefront (not Hydrogen or headless), Shopify Network Intelligence turned on, no permanent password page, an active plan, and at least one priced product published. Each plan gets a monthly allowance; after it runs out, a single-theme simulation costs $0.75 USD and a theme comparison $1.50 USD.

**The caveat:** Shopify itself says SimGym "results might differ from how your actual customers behave." At the time of writing, the App Store listing shows a 2.8 rating from 43 reviews, and some reviewers report that the AI shoppers misread variant displays. Treat SimGym as a fast usability pass, not as proof.

## Rollouts vs SimGym: which should you use?

Use SimGym to catch problems before launch, and Rollouts Experiments to measure the effect on real buyers. They answer different questions.

| | Rollouts Experiment | SimGym |
| --- | --- | --- |
| Who "shops" | Your real visitors | AI shoppers |
| Answers | Did the change move conversion or add-to-cart rate? | Where might shoppers get stuck, and which theme do AI shoppers prefer? |
| Traffic needed | A lot (see below) | None ("No store traffic minimum," per Shopify) |
| Time to result | Weeks to months | Minutes to hours |
| Plan | Grow or higher for Experiments | Any active plan; usage-based after the monthly allowance |
| Trust the result as | Evidence, if the sample is large enough | A hypothesis to check |

## How much traffic does a Shopify A/B test need?

A test needs enough visitors in each group to tell a real difference from noise. Using the standard two-proportion sample size formula (two-sided, 95% confidence, 80% power), here is roughly how many visitors each variant needs. You can check any of these numbers with [Evan Miller's sample size calculator](https://www.evanmiller.org/ab-testing/sample-size.html).

| Baseline rate | Lift you want to detect (relative) | Visitors per variant (approx.) |
| --- | --- | --- |
| 2% conversion | 10% (2.0% to 2.2%) | 81,000 |
| 2% conversion | 20% (2.0% to 2.4%) | 21,000 |
| 2% conversion | 30% (2.0% to 2.6%) | 9,800 |
| 3% conversion | 20% (3.0% to 3.6%) | 13,900 |
| 8% add-to-cart (illustrative) | 20% (8.0% to 9.6%) | 4,900 |

A worked example: a product page with 10,000 visits a month and a 2% conversion rate needs about 42,000 visits (two variants of 21,000) to detect a 20% lift. That is four months of traffic for one test, and a 20% lift from one change is optimistic.

What this means for most Shopify stores:

- **Test big changes, not small ones.** A new product page layout can produce a detectable difference. A button color will not, at this traffic.
- **Use add-to-cart rate as an earlier signal.** It happens more often than purchases, so it needs fewer visitors. But it is a proxy: confirm that orders follow.
- **Run full weeks.** Shopping behavior differs between weekdays and weekends, and around paydays and promotions.
- **Decide the sample size before you start**, and do not stop the moment the chart looks good.

> **Tip:** Shopify updated how it counts sessions in September 2026, which can change conversion rates even when orders do not. Do not compare a test period after the update with a baseline from before it.

## What should you test first on a product page?

Start with changes that address a real, observed problem and are big enough to detect. We have not run A/B tests for clients, so the list below is not a list of proven winners. It is where we would look first, based on where the 166 changes in our product page redesigns landed.

1. **Delivery and returns beside the button.** Delivery, returns and warranty made up 29 of our 166 changes. If the information is missing entirely, just add it. If it exists elsewhere, test moving it next to the button.
2. **Size and variant presentation.** Visible size buttons with sold-out states vs a dropdown (22 of our changes were sizes, variants and stock).
3. **The first gallery image.** A clean product-in-hand or on-body shot vs a lifestyle scene.
4. **Default purchase type.** Subscribe and save selected by default vs one-time purchase, where your theme or subscription app exposes it as a setting.
5. **Price presentation.** Unit price and the saving in currency vs a bare price and percentage.
6. **A sticky buy bar on mobile.** Long mobile pages lose the main button quickly.

What not to test: anything that is simply broken or untrue. A guarantee that contradicts your refund policy, a free-shipping threshold that differs between the banner and the cart, or a widget covering the buy button on mobile are bugs. Fix them. Our [Shopify product page optimization guide](/blog/shopify-product-page-cro/) walks through each section of the page.

## What are the alternatives to native Shopify A/B testing?

Third-party testing apps go further than Rollouts in some areas, especially price, shipping and offer tests. Here is what two popular options say about themselves on their own sites (we have not used them for clients):

| Tool | What its site says it tests | Notes from its site |
| --- | --- | --- |
| [Shoplift](https://www.shoplift.ai/) | Whole themes, single products, page templates, prices, plus areas such as PDPs, carts, collection pages, landing pages, navigation and search | Says it is "Built into Shopify, not bolted on"; changes are made in the theme editor; offers a 14-day free trial |
| [Intelligems](https://www.intelligems.io/) | Pricing (including subscription and multi-currency), shipping rates and free-shipping thresholds, offers such as discounts, progress bars and gifts, content and themes, checkout and post-purchase | Installed as a Shopify app; edits can be made with Shopify templates and themes |

How to choose:

- **Use Rollouts** if you are on Grow or higher and want to test theme-level changes with no extra cost or scripts.
- **Consider a third-party tool** if you need price or shipping-threshold tests, more control over targeting, or you are on a plan without Experiments. Check each tool's pricing and its effect on page speed; our guide to [how apps slow down your Shopify store](/blog/shopify-apps-slow-site/) shows how to measure that.
- **Skip classic testing** if your product pages get a few thousand visits a month. Fix the clear problems, watch before and after, and use SimGym and session recordings for direction.

> **For stores in Australia, the UAE, Malaysia and the Philippines:** Smaller national markets often mean lower traffic per product page than the large US stores most testing advice is written for. If you sell across several of these markets, pool traffic in one test rather than splitting it by market, unless the change itself is market-specific (currency, payment method or delivery promise).

## Bottom line

Shopify A/B testing is now native: Rollouts Experiments test theme, checkout, catalog and discount changes on real traffic (Grow plan or higher as of December 2026), and SimGym gives a quick AI-shopper preview on any plan. The tools are no longer the bottleneck. Traffic is. Fix what is clearly broken, test only big and uncertain changes, and size your test before you start.

If you want a list of product page changes worth testing, [email us your product page](/contact/) and we will tell you which ones we would fix outright and which we would test. You can also see our [before and after redesigns](/case-studies/), built as concepts from public product pages.

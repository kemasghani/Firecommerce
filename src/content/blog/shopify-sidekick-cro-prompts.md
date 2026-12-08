---
title: "Shopify Sidekick for CRO: 10 Prompts That Find Revenue Leaks on Your Product Pages"
seoTitle: "Shopify Sidekick for CRO: 10 Prompts to Find Leaks (2026)"
description: "Shopify Sidekick can read your sessions, sales and products. Here are 10 example CRO prompts, what each one finds, and where Sidekick stops being useful."
pubDate: 2026-12-08
cluster: ai-commerce
primaryKeyword: "shopify sidekick"
keywords: ["sidekick prompts", "shopify ai assistant", "shopify cro", "conversion rate by device shopify", "shopifyql", "sidekick skills", "shopify analytics"]
answer: "Shopify Sidekick is the AI assistant in your Shopify admin. For conversion work it can pull session, conversion, landing page, device, sales, returns and product data, chart it, run calculations and draft fixes for you to approve. It cannot see search or recommendation data, watch shopper sessions, or tell you why a shopper left."
takeaways:
  - "Name the exact metric, date range and breakdown in every prompt; Shopify says specific prompts beat general questions."
  - "Sidekick can query conversion rate, sessions by landing page and sessions by device, but not search or product recommendation data."
  - "Use it to find which product pages leak, then look at those pages on a phone to see why."
  - "Save the prompts you rerun as Sidekick skills (up to 50 per store) so the whole team asks the same question the same way."
  - "Sidekick drafts store changes for review, up to 50 per set, and nothing goes live until you publish."
faq:
  - q: "Is there a limit on how much I can use Shopify Sidekick?"
    a: "Yes. Shopify's help center says Sidekick has a **daily usage limit per store** based on your Shopify plan, shared by everyone who works in the store. When you reach it, Sidekick chat and some other AI features, such as product description generation, pause until the reset time shown in the message. Image generation has its own monthly limit."
  - q: "Can Shopify Sidekick change my store without asking?"
    a: "No. Shopify's help center says Sidekick cannot change your live store without your approval. Fields it fills are highlighted for review, and bigger edits arrive as a **Store changes** card that you review and publish. Published changes cannot be undone automatically, so check the before and after view first."
  - q: "Can Sidekick use data from my apps, like reviews or email?"
    a: "Only from supported apps you have installed, and only after you approve each use (or choose to stop being asked). Support depends on whether the app developer has added Sidekick support, so test with a simple question first, for example asking for your lowest-rated products."
  - q: "Does Sidekick work on the Shopify mobile app?"
    a: "Yes, Sidekick works on desktop, in a mobile browser and in the Shopify app, including voice mode. Some things are desktop or browser only: reviewing and publishing **Store changes** is not available in the Shopify app, and Target mode does not work on touch screens."
  - q: "Can Sidekick run an A/B test for me?"
    a: "Sidekick can help you write a hypothesis and draft the variant change, but judging a test still needs a proper experiment setup with enough traffic and a fixed end date. Our guide to native Shopify A/B testing covers how to set one up."
sources:
  - title: "Sidekick"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick"
  - title: "Getting started with Sidekick"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick/set-up"
  - title: "Getting help and guidance from Sidekick"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick/help-and-guidance"
  - title: "Using skills with Sidekick"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/ai-powered-tools/sidekick/skills"
  - title: "Best practices for using Shopify AI-powered tools"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/ai-powered-tools/best-practices"
  - title: "Behavior reports"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports"
  - title: "Managing agentic storefronts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home"
  - title: "Exponential: Shopify's Fall '26 Edition"
    publisher: "Shopify"
    url: "https://www.shopify.com/news/fall-26-edition-merchant"
---

Shopify Sidekick is now good enough to do the first hour of a conversion audit for you. Ask it the right questions and it will tell you which product pages get traffic but few sales, whether mobile lags desktop, which products come back as returns, and which listings are too thin. Ask it vague questions and you get vague charts.

Below are 10 example prompts we would use to find revenue leaks on a Shopify store, what each one surfaces, and what to do with the answer. They are illustrative: write them for your own store, products and date ranges. We also cover what Sidekick can and cannot see as of December 2026, because a prompt that asks for data Sidekick does not have will still get a confident-sounding reply.

## What can Shopify Sidekick do in 2026?

Shopify Sidekick is the AI commerce assistant built into your Shopify admin. It answers questions with your store's own data, generates ShopifyQL reports and charts, runs code to calculate and forecast, searches the web with cited sources, fills in admin forms, drafts store changes for your approval, edits theme settings, and builds Shopify Flow workflows.

The capabilities that matter for conversion work, per Shopify's [Sidekick help pages](https://help.shopify.com/en/manual/ai-powered-tools/sidekick):

- **Analytics**: generates [ShopifyQL queries](https://help.shopify.com/en/manual/ai-powered-tools/sidekick/help-and-guidance), shows line, bar or donut charts, and links you to custom explorations. It uses the page you are on as context, so asking from **Analytics** helps.
- **Calculations**: writes and runs its own code to forecast, compare or summarize store data.
- **Store changes**: drafts edits to products, collections and discounts as a **Store changes** card. A set holds up to 50 changes and expires 10 days after its last update. Nothing goes live until you publish.
- **Theme editor**: changes theme settings, adds sections and blocks your theme already has, hides or moves sections, and turns app embeds on or off. It cannot edit images inside your theme or product list.
- **Skills and memory**: saves reusable instructions as [skills](https://help.shopify.com/en/manual/ai-powered-tools/sidekick/skills) (up to 50) and remembers preferences.
- **Web search**: looks up market trends, competitors or regulations and cites its sources.

Shopify's [Fall '26 Edition](https://www.shopify.com/news/fall-26-edition-merchant) describes this as a rebuilt Sidekick, with a floating chat on every admin page and Canvas (early access) for editing your store with Sidekick.

## What Sidekick cannot tell you about conversion

Sidekick reads your admin data; it does not watch your shoppers. That one fact shapes every prompt below.

| Question | Can Sidekick answer it? | What you need instead |
| --- | --- | --- |
| Which product pages get sessions but few orders? | Yes, from sessions by landing page and conversion data | Nothing extra |
| Does mobile convert worse than desktop? | Yes, conversion rate by device | Nothing extra |
| What do shoppers search for and not find? | No. Shopify says Sidekick cannot read search or product recommendation data | The **Searches with no results** report in Analytics |
| Why did shoppers leave the product page? | No | Looking at the page on a phone, session recordings, customer questions |
| Is my delivery promise clear enough? | Only if you paste or point it at the content | A human read of the page next to your policies |
| Did a change cause the lift? | Not reliably | A controlled A/B test with a fixed end date |

The search limit is easy to miss. Shopify's [behavior reports page](https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/behaviour-reports) says you can ask Sidekick about session data, "including conversion rates, sessions by landing page, and sessions by device, but not search or product recommendation data." Open those reports yourself.

## How to write a Sidekick prompt that returns something useful

A good Sidekick prompt names the goal, the exact data and date range, the breakdown, and the output format, and limits what Sidekick may change. Shopify's own help center says naming the exact metrics and columns gives you a more useful result than a general question.

Shopify's [best practices page](https://help.shopify.com/en/manual/ai-powered-tools/best-practices) offers a template we use as the base for every prompt here:

```text
[What you want] using [which data], with [any limits like a word count or budget],
as [the format and level of detail you want]. Only change [what's in scope], and
confirm with me before making any changes that can't be undone.
```

Three habits help on top of that:

1. **Use @mentions** for specific products, collections or segments instead of describing them.
2. **Ask for a table plus three observations**, not "insights". Tables are easier to check.
3. **Ask Sidekick to state the report or query it used**, so you can open it and verify the numbers.

## 10 Shopify Sidekick prompts for finding revenue leaks

These are example prompts written for this article, not official Shopify prompts. Adjust dates, thresholds and products to your store. Results depend on your plan, data volume and staff permissions.

### 1. Find product pages that attract traffic but do not sell

```text
Using sessions by landing page for the last 90 days, list the 20 product pages
with the most sessions. For each, show sessions, sessions with cart additions,
sessions that completed checkout and conversion rate. Sort by sessions and flag
any page whose conversion rate is below my store average. Show a table.
```

**What it finds:** your highest-traffic leaks. A product page with plenty of sessions and a low add-to-cart rate has a product page problem (price clarity, variants, delivery, trust). A good add-to-cart rate but low completion points to cart or checkout. Note that Shopify counts the landing page of a session, so a shopper who enters on the homepage is not counted here.

### 2. Compare mobile and desktop at each funnel step

```text
Show my conversion rate breakdown by device type for the last 90 days:
sessions, sessions with cart additions, sessions that reached checkout and
sessions that completed checkout. Show the rate for each step and the gap
between mobile and desktop as a table.
```

**What it finds:** where mobile loses people. If mobile add-to-cart lags desktop most, look at the mobile product page first: image size, variant picker, a buy button pushed below the fold, floating app widgets covering it. Our guide to [why mobile conversion rates trail desktop](/blog/shopify-mobile-conversion-rate/) goes deeper.

### 3. Spot returns that start on the product page

```text
List the 20 products with the highest return rate in the last 6 months, with
units sold, units returned and the most common return reasons where they are
recorded. Group the reasons into size or fit, not as described, damaged and other.
```

**What it finds:** product pages that set the wrong expectation. "Not as described" and size or fit returns are usually missing information: measurements, fabric, a size chart that sits in a pop-up nobody opens. Returns only count if you record them in Shopify with reasons.

### 4. Audit thin listings across the catalog

```text
Check all active products and list those with fewer than 3 images, a
description under 80 words, or no product type. Show a table with product,
image count, description word count and what is missing. Do not change anything.
```

**What it finds:** listings that fail shoppers and AI agents at once. Shopify's Agentic section scores products on description length, image count, reviews, option names and policies (see [Shopify agentic storefronts](/blog/shopify-agentic-storefronts/)). Thin listings rank lower in AI channels and convert worse on your own site.

### 5. Catch cryptic option names

```text
List products where any option value, other than size or weight values, is a
short code of 3 characters or fewer, or contains only letters and numbers like
"BLK" or "V2". Suggest a descriptive replacement for each and show it as a table.
Do not apply the changes.
```

**What it finds:** variant names shoppers and agents cannot read. Shopify's Listing completeness check fails codes of up to 3 uppercase letters, numbers or hyphens on non-measurement options. When you are happy, ask Sidekick to draft the renames as store changes and review them before publishing.

### 6. Check product page promises against your policies

```text
Read my refund policy and shipping policy. Then read the description of
@PRODUCT and list every promise about returns, refunds, delivery times,
warranty or guarantees. For each, say whether the policy supports it, contradicts
it, or does not mention it. Show a table.
```

**What it finds:** contradictions that destroy trust at the last step. This is one of the most common patterns in our audits: a "lifetime guarantee" or "free returns" line on the product page that the refund policy does not back. Fix the copy or the policy, never leave both.

> **From our audits:** 29 of the 166 changes in our product page redesigns were about delivery, returns and warranty, mostly moving answers from policy pages to beside the buy button and making the wording match the policy.

### 7. Size your free-shipping threshold against real orders

```text
Using orders from the last 90 days, show my median order value and the share of
orders that fall within 15% below my free-shipping threshold of [amount]. Then
show how many orders already qualify. Present it as a short table.
```

**What it finds:** whether your threshold nudges orders or just exists. If many orders land just below it, show the threshold beside the price on the product page and in the cart. A threshold that shoppers only discover at checkout cannot change behavior.

### 8. Find your slowest page types

```text
Show my Largest Contentful Paint and Interaction to Next Paint by page type for
the last 30 days, and the 10 slowest product page URLs by LCP. Explain which
pages are outside the good threshold.
```

**What it finds:** whether your product pages are the slow ones. Shopify's web performance reports break LCP, INP and CLS down by page type and URL. In our lab tests, the main product image on the live pages took 4.9 s on average to appear on mobile versus 1.2 s on our rebuilt pages, so product pages are the usual suspect.

### 9. List what your apps inject into the product page

```text
In my current theme, list every app embed that is turned on and every app block
on the product template. For each, say what it appears to do. Do not turn
anything off.
```

**What it finds:** clutter and weight. A recurring pattern on mobile product pages is several apps each adding a floating widget (chat, reviews, wishlist, cookie banner) that fight for the same corner. Sidekick can turn app embeds on or off in the theme editor; test removals on an unpublished theme copy first. Our [app stack audit guide](/blog/shopify-apps-slow-site/) shows how to decide what goes.

### 10. Compare conversion by market

```text
Compare conversion rate, sessions and average order value by market for the
last 90 days. Flag any market where conversion is less than half of my best
market and list the currencies and languages each market uses.
```

**What it finds:** markets where the page itself is the barrier. For a store selling to the UAE and Australia, a gap might come from prices shown without the local currency, delivery times that only describe the home country, or no local payment option. Check the product page in that market's currency and language before blaming traffic quality.

## Turn your best prompts into Sidekick skills

A Sidekick skill is a saved set of instructions that Sidekick loads automatically when your request matches it. You can save up to 50, and Sidekick decides when a skill is relevant, so you do not pick one from a menu.

Good candidates from this list are prompts 1, 2 and 8, run monthly. Create one by asking something like "Create a skill that produces a monthly product page leak report", answer Sidekick's questions about format, and then check the result by asking "List my skills". Skills do not work in conversations where memory is turned off.

> **Tip:** Ask Sidekick to always end a report skill with "the report or query used" and a link. When a number looks off, you can open the underlying report in seconds.

## Where Sidekick stops and a product page audit starts

Sidekick tells you **where** the leak is. It rarely tells you **why**. Of the 166 changes in our product page redesigns, most were about information a shopper could not find at the moment of decision: product details (34), delivery, returns and warranty (29), sizes, variants and stock (22). None of that shows up as a column in a report. You find it by opening the leaking page on a phone and trying to buy.

So use the prompts to pick the five product pages that matter most, then audit those pages against a checklist like our [Shopify product page optimization guide](/blog/shopify-product-page-cro/). Our [before and after redesigns](/case-studies/) show what those fixes look like on real public product pages.

## Bottom line

Shopify Sidekick is a fast analyst with full access to your store data and no view of your shoppers. Give it exact metrics, date ranges and output formats, keep it in read-only mode until you trust the answer, and save the prompts that work as skills. Then take the short list it gives you and fix the pages by hand.

If you want us to look at the product pages your Sidekick report flags, [send us an email](/contact/) with the URLs.

---
title: "Shopify Upsell and Cross-Sell Guide: Bundles, Placement and What Actually Lifts Revenue"
seoTitle: "Shopify Upsell and Cross-Sell: Bundles That Work in 2026"
description: "Shopify upsell and cross-sell, done right: where offers belong, how Search & Discovery recommendations work, and what the evidence says. Read before installing."
pubDate: 2026-12-08
cluster: cro
primaryKeyword: "shopify upsell and cross-sell"
keywords: ["shopify upsell", "shopify cross-sell", "product bundles", "complementary products", "related products", "search and discovery recommendations", "post-purchase upsell", "cart drawer upsell", "frequently bought together"]
answer: "On Shopify, upsells and cross-sells lift revenue when they are relevant, few and placed where the shopper is deciding: compatible add-ons on the product page, one complementary item in the cart, and a one-click offer after payment. The free Search & Discovery app covers product page recommendations natively. Irrelevant suggestions make shoppers ignore all of them."
takeaways:
  - "An upsell offers a better version of the same product; a cross-sell offers something to use with it; a bundle packages several items as one."
  - "Baymard found one questionable recommendation can make users distrust every suggestion in the set."
  - "Shopify's free Search & Discovery app lets you hand-pick up to 10 complementary and 10 related products per product."
  - "Checkout-step upsells are Shopify Plus only; post-purchase offers run through an extension that still needs access approval for live stores."
  - "Most published uplift numbers come from the app vendors themselves, so test on your own store before you trust them."
faq:
  - q: "Do upsell apps slow down a Shopify store?"
    a: "They can. Each app that injects a widget adds scripts, styles and sometimes extra network requests to the product page and cart. Before installing, check whether the app uses theme app blocks, test your product page speed before and after, and remove apps you no longer use, since some leave code behind in the theme."
  - q: "How many products should I recommend on a product page?"
    a: "Fewer than you think. Show only the suggestions that are clearly relevant to the product, which is sometimes one or two. Baymard recommends letting the number vary with how many highly relevant items exist rather than always filling a fixed row. A short, relevant row beats a long, generic one."
  - q: "What is the difference between related and complementary products in Shopify?"
    a: "In Shopify Search & Discovery, **related products** are similar items a shopper might choose instead (substitutes), and **complementary products** are items bought alongside the product. Related products are also generated automatically; complementary products are only the ones you pick."
  - q: "Should I discount cross-sell items?"
    a: "Not by default. A relevant add-on at full price often sells because it solves a real need (a protector for suede boots, a strap for a watch). Try a small saving only if a full-price offer gets clicks but no purchases, and track margin per order when you do."
  - q: "Can I upsell on the Shopify checkout page without Shopify Plus?"
    a: "Not in the information, shipping or payment steps. Shopify limits checkout UI extensions in those steps to Shopify Plus stores. Non-Plus stores can still cross-sell on the product page, in the cart, and through post-purchase apps from the Shopify App Store, plus follow-up emails after the order."
sources:
  - title: "6 Ways to Improve the Relevance of Cross-Sells in the Cart (52% of Desktop Sites Don't Do Enough)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research-articles/product-recommendations-cart"
  - title: "Product Page Usability: Recommend Both Alternative & Supplementary Products (Only 42% Get it Right)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research-articles/product-page-suggestions"
  - title: "Customizing product recommendations with Shopify Search & Discovery"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/search-and-discovery/product-recommendations"
  - title: "Shopify Search & Discovery reports and analytics"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/search-and-discovery/analytics"
  - title: "Shopify Bundles"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/products/bundles/shopify-bundles"
  - title: "Cart Transform Function API"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/api/functions/latest/cart-transform"
  - title: "Checkout UI extensions"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/api/checkout-ui-extensions"
  - title: "Build a post-purchase product offer checkout extension"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/apps/build/checkout/product-offers/build-a-post-purchase-offer"
---

Search for Shopify upsell and cross-sell help and you land in the App Store: hundreds of apps, each promising to add offers to "every high-converting location" of your store. Installing one is easy. Getting more revenue from it is harder, because a badly chosen or badly placed offer does not just fail, it makes shoppers trust the rest of the page less.

This guide covers what actually lifts revenue: the difference between upsells, cross-sells and bundles, what independent research says about relevance, where each offer belongs, and how far Shopify's free, native tools take you before you need an app.

## What is the difference between an upsell, a cross-sell and a bundle?

An **upsell** offers a better or bigger version of the product the shopper is viewing. A **cross-sell** offers a different product to use with it. A **bundle** packages several products into one item with one price. All three aim to raise order value, but they solve different shopper questions and belong in different places.

| Offer | Shopper question it answers | Example | Best place |
| --- | --- | --- | --- |
| Upsell | "Is there a better option for me?" | The 6-pack instead of the single bag | Product page, in the variant or pack picker |
| Cross-sell (supplementary) | "What else do I need with this?" | Shoe protector with suede boots | Product page under the buy button; cart |
| Cross-sell (alternative) | "Is there something like this that fits better?" | A similar dress in another cut | Product page, lower down |
| Bundle | "Can I get the whole set in one go?" | A starter kit or routine | Product page and its own product listing |
| Post-purchase offer | "Anything to add before it ships?" | A refill at full price, one click | After payment, before the order status page |

The labels matter less than the shopper's intent. An offer that answers the question they have right now helps. One that answers a question they do not have is a distraction.

## What does the evidence say about upsells and cross-sells?

Independent evidence points to one thing above all: relevance. In usability testing, Baymard Institute observed that [even one questionable recommendation can make users lose faith in all of the product suggestions](https://baymard.com/research-articles/product-recommendations-cart) and ignore the whole set. In the same benchmark, 52% of desktop sites showed cart cross-sells that were irrelevant or based only on what other customers bought.

Baymard's earlier product page study (2014, 50 large sites) found that only [42% offered both alternative and supplementary suggestions](https://baymard.com/research-articles/product-page-suggestions) on the product page; 58% offered one type or mixed both in one row. Its advice: keep the two types in separate, clearly labelled rows.

What about the uplift numbers? Most figures you will see ("X% higher AOV with our app") come from the app vendors' own data, usually from their best-performing merchants. They may be true for those stores. They do not tell you what will happen on yours, which is why we treat any offer as a test, not a fix.

> **From our audits:** irrelevant cross-sells are a pattern on the product pages we audit. On Hella Heels AU's public page (our concept redesign, not client work), a "Complete the look" block beside a performance boot showed swimwear at 30% off. Our concept keeps the block, but fills it with add-ons that belong with that boot: a shoe protector, a grip product, and the same finish in other boot styles.

## Where should upsells and cross-sells go on Shopify?

Put each offer at the moment it answers a question: upsells inside the product or pack picker, supplementary cross-sells right under the buy button, one complementary item in the cart, and a single one-click offer after payment. Avoid stacking offers at checkout, where they compete with paying.

### On the product page

The product page is the best place for both upsells and cross-sells, because the shopper is still deciding what to buy. Practical rules:

- **Upsells live inside the choice.** Show pack sizes or the premium version as visible options next to the price, not as a pop-up after Add to cart.
- **Supplementary cross-sells go under the buy button**, one short row, each with a clear image, the full product name and price, and a one-tap add.
- **Alternatives go lower**, labelled honestly ("Similar styles"), so they do not pull people away before they have chosen.
- **Label why it is there.** Baymard recommends explaining the logic ("Often bought with this", "Fits this model") rather than a vague "Recommended for you".

### In the cart or cart drawer

The cart is for completing the order, not reopening the search. One or two complementary items that fit what is already in the cart work; alternatives to cart items do not, since they make the shopper doubt what they just chose. Prioritize items that are needed for the product to work (batteries, refills, compatible accessories), which Baymard also recommends.

A free-shipping progress bar with one suggestion to close the gap is often the most useful cart cross-sell. See [how to increase average order value on Shopify](/blog/increase-aov-shopify/) for setting the threshold.

### At checkout

As of December 2026, Shopify allows [checkout UI extensions in the information, shipping and payment steps only on Shopify Plus](https://shopify.dev/docs/api/checkout-ui-extensions). Even on Plus, be careful: the shopper is paying, and a product carousel at this point competes with the Pay button.

### After payment (post-purchase)

A post-purchase offer appears after payment and before the order status page. Shopify's [post-purchase checkout extension](https://shopify.dev/docs/apps/build/checkout/product-offers/build-a-post-purchase-offer) is still labelled beta: apps need access approval to run on live stores, any merchant can install App Store apps that use it, and only Plus merchants can install custom apps built on it.

The appeal is that the order is already placed, so the offer cannot cost you the sale. The risk is annoyance. Keep it to one relevant item, one click, and make "No thanks" obvious.

### After delivery

Email and SMS after delivery can cross-sell refills and accessories once the customer has used the product. That belongs to the wider [post-purchase experience](/blog/shopify-post-purchase-experience/), where timing matters more than placement.

## How do Shopify Search & Discovery product recommendations work?

The free Shopify Search & Discovery app is Shopify's native tool for product page recommendations. It lets you choose [up to 10 complementary and up to 10 related products per product](https://help.shopify.com/en/manual/online-store/search-and-discovery/product-recommendations), and it generates related products automatically for every product.

Key details, per Shopify's help center as of December 2026:

- **Related products** are substitutes. They are generated automatically from purchase history, then product descriptions (English storefronts only), then related collections as a fallback. You can add your own picks and hide the automatic ones for a product.
- **Complementary products** are add-ons, and only the ones you choose appear. Shopify suggests picking items that cost the same as or less than the main product.
- **Theme support is required.** Your theme needs a complementary products block in the product information section (one per product page) and a product recommendations section.
- **Built-in hygiene.** Recommendations hide items that are sold out, unpublished, gift cards, priced at zero or already in the visitor's cart.
- **Bulk editing** is possible from the Recommendations page or through the recommendation metafields, for example with Shopify Flow.

The app also reports on recommendations: [click rate, purchase rate, and products whose recommendations get low engagement](https://help.shopify.com/en/manual/online-store/search-and-discovery/analytics), for the last 30 days. Use those reports before reaching for a paid app. If complementary picks on your top products get no clicks, a smarter algorithm will not fix a relevance problem.

### When do you need an app instead?

You need a third-party app or custom work for things the native tools do not cover: cart drawer offers, post-purchase one-click offers, mix-and-match bundles, quantity-break tiers for retail shoppers, and offers that change by cart contents. Choose apps that add content through theme app blocks and remove their code cleanly when uninstalled.

## How should bundles fit into your upsell strategy?

A bundle is the cleanest cross-sell, because the add-on is already inside the product. The free [Shopify Bundles app](https://help.shopify.com/en/manual/products/bundles/shopify-bundles) handles fixed bundles (up to 30 components) and multipacks on all plans. It does not cover mix-and-match bundles, and bundles do not work with subscriptions or other purchase options.

For custom bundle logic, developers use the [Cart Transform Function API](https://shopify.dev/docs/api/functions/latest/cart-transform), which can expand one cart line into components or merge several lines into one bundle line. Its price-override operation (lineUpdate) is limited to Shopify Plus and development stores, and checkout rejects all of these operations when a selling plan such as a subscription is present.

Our view: start with two or three bundles built from products customers already buy together (look at multi-item orders), price them at full value, and add more only if they sell.

## How do you choose what to recommend?

Pick recommendations by compatibility first, then by co-purchase data, then by margin. A simple process:

1. **List what the product needs to work** (refills, protectors, compatible parts). These are your first complementary picks.
2. **Check multi-item orders** for products that appear together often.
3. **Remove anything unrelated**, discounted only to clear stock, or more expensive than the main product (as a cross-sell).
4. **Write a reason label** for each row.
5. **Review monthly** with the Search & Discovery reports, and swap out picks with low engagement.

## Do upsell apps hurt mobile conversion?

They can, mainly through clutter and speed. On phones, pop-ups after Add to cart, floating "frequently bought together" bars and auto-opening drawers cover the very thing the shopper is trying to do. Several apps injecting floating widgets on mobile is one of the patterns we see most in our audits, and mobile layout and clutter accounted for 12 of the 166 changes in our product page redesigns.

Every widget also adds scripts. Before installing, test product page speed, and audit what you already run with our guide to [apps slowing down your Shopify store](/blog/shopify-apps-slow-site/).

## How do you measure Shopify upsell and cross-sell results honestly?

Measure revenue per visitor and margin per order on the pages with offers, not just the offer's own click or attach rate. An app dashboard that reports "revenue influenced" often counts orders that would have happened anyway.

The cleanest test is a holdout: show the offer to half of visitors and not the other half, then compare revenue per visitor. If your traffic is too low for that, compare full weeks before and after one change and watch conversion rate as closely as AOV.

## Bottom line

Upsells and cross-sells work when they feel like help: the right pack size inside the picker, one compatible add-on under the buy button, one cart suggestion, one optional offer after payment. Start with Shopify's free Search & Discovery and Bundles apps, make relevance the rule, and treat vendor uplift numbers as claims to test. For how this fits the rest of the page, see our [Shopify product page optimization guide](/blog/shopify-product-page-cro/) and our [before and after product page redesigns](/case-studies/). If you want us to look at where offers sit on your product page, [get in touch by email](/contact/).

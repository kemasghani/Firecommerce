---
title: "Shopify Scripts to Functions Migration Guide (After the June 2026 Shutdown)"
seoTitle: "Shopify Scripts to Functions: 2026 Migration Guide"
description: "Shopify Scripts to Functions after the June 30, 2026 shutdown: map each Script to a Function, rebuild your checkout rules and test them. See the guide."
pubDate: 2026-12-08
cluster: development
primaryKeyword: "shopify scripts to functions"
keywords: ["shopify scripts deprecation", "shopify functions", "discount function api", "delivery customization", "payment customization", "cart transform", "script editor retired", "scripts customizations report"]
answer: "Shopify Scripts were retired on June 30, 2026 and no longer run on any store. To replace them, rebuild line item Scripts with the Discount Function API (or Cart Transform for price and bundle presentation), shipping Scripts with Delivery Customization plus delivery discounts, and payment Scripts with Payment Customization, using a public app or your own custom app."
takeaways:
  - "Editing Scripts ended April 15, 2026 and execution ended June 30, 2026; there is no way to turn them back on."
  - "Line item Scripts become Discount Functions or Cart Transform; shipping Scripts become Delivery Customization; payment Scripts become Payment Customization."
  - "Public App Store apps with Functions work on any plan; custom apps that contain Functions need Shopify Plus."
  - "Functions are pure: everything they need must come from the input query, including configuration stored in metafields."
  - "Once a discount moves to a Function, say so on the product page, or shoppers will not know it exists."
faq:
  - q: "Can I still edit or re-enable a Shopify Script?"
    a: "No. Shopify stopped allowing edits and new Scripts on April 15, 2026, and all Scripts stopped running on June 30, 2026. The Help Center says Scripts and the Script Editor app were retired and no longer run on any store. Any logic they handled has to be rebuilt with Functions or an app."
  - q: "Do I need Shopify Plus to use Shopify Functions?"
    a: "Not for public apps. Stores on any plan can use App Store apps that contain Functions. Only Shopify Plus stores can use custom apps that contain Function APIs, and some Function capabilities, such as Cart Transform's lineUpdate operation, are limited to Plus and development stores."
  - q: "Should I use an app or build a custom Function?"
    a: "Use a public app when an existing one covers your rule exactly, because the developer maintains it. Build a custom app when the logic is specific to your business (B2B pricing by tag, a regional shipping rule, a payment rule tied to cart contents) and you are on Plus with a developer to maintain it."
  - q: "Which languages can Shopify Functions be written in?"
    a: "Shopify's CLI offers Rust, JavaScript and TypeScript templates when you generate a Function extension. Shopify recommends Rust as the most performant choice for staying within platform limits, while JavaScript is often easier for teams that already write storefront code."
  - q: "How many discount Functions can run on one store?"
    a: "Shopify's Discount Function API allows a maximum of 25 active discount functions per store. They run at the same time and do not know about each other, and how their results combine depends on the combination settings on each discount."
sources:
  - title: "Shopify Scripts and the Script Editor app"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/checkout-settings/script-editor"
  - title: "Shopify Scripts deprecation: editing ends April 15, execution ends June 30, 2026"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/shopify-scripts-can-no-longer-be-edited-or-published"
  - title: "Shopify Scripts will be deprecated on June 30, 2026"
    publisher: "Shopify Developer Changelog"
    url: "https://shopify.dev/changelog/shopify-scripts-will-be-deprecated-on-june-30-2026"
  - title: "Shopify Scripts customizations report now available"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/shopify-scripts-customizations-report-now-available-to-accelerate-migration"
  - title: "About Shopify Functions"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/apps/build/functions"
  - title: "Discount Function API"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/functions/2026-10/discount"
  - title: "Delivery Customization Function API"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/functions/2026-10/delivery-customization"
  - title: "Payment Customization Function API"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/functions/2026-10/payment-customization"
  - title: "Cart Transform Function API"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/functions/2026-10/cart-transform"
  - title: "Create the payments function"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/apps/build/checkout/payments/create-payments-function"
---

Shopify Scripts to Functions is no longer a migration you can plan for later. As of December 2026, the deadline has passed: Shopify's Help Center says Shopify Scripts and the Script Editor app "were retired on June 30, 2026", and Scripts no longer run on any store. If your store relied on them, the discounts, shipping rules and payment rules they applied have stopped.

This guide is for both situations: stores that migrated in a hurry and want to check the result, and stores that only noticed after June 30 that something changed at checkout. It maps each type of Script to the Shopify Function that replaces it, walks through a rebuild, and shows a short, working example.

## What happened to Shopify Scripts?

Shopify Scripts were small Ruby programs, a Shopify Plus feature, that changed line item prices, shipping rates and payment methods in the cart and checkout. Shopify Functions replaced them: logic packaged in an app, compiled to WebAssembly and run by Shopify at specific points in checkout.

| Date | What happened | Source |
| --- | --- | --- |
| February 4, 2025 | Shopify releases a personalized Scripts customizations report that suggests Function-based alternatives | [Shopify Changelog](https://changelog.shopify.com/posts/shopify-scripts-customizations-report-now-available-to-accelerate-migration) |
| April 15, 2026 | Scripts can no longer be edited or published | [Shopify Changelog](https://changelog.shopify.com/posts/shopify-scripts-can-no-longer-be-edited-or-published) |
| June 30, 2026 | All Scripts stop running | [Shopify Developer Changelog](https://shopify.dev/changelog/shopify-scripts-will-be-deprecated-on-june-30-2026) |
| December 2026 | Help Center lists Scripts and the Script Editor as retired | [Shopify Help Center](https://help.shopify.com/en/manual/checkout-settings/script-editor) |

## What to do if your Scripts stopped and you did not migrate

When a Script stops, checkout simply falls back to Shopify's default behavior. Nothing shows an error. Typical symptoms:

- **Automatic tier or BOGO discounts no longer apply**, so shoppers pay full price for offers you still advertise.
- **Shipping rates you used to hide reappear**, or rates show in the wrong order or with old names.
- **Payment methods you used to hide come back**, such as cash on delivery on high-value orders.
- **Wholesale or VIP pricing by customer tag disappears.**

Triage in this order:

1. **Stop advertising what no longer works.** Remove or pause banners, product page badges and emails that promise an offer a Script used to apply. A price that jumps at checkout is a classic reason shoppers leave (see [why shoppers abandon Shopify checkout](/blog/shopify-checkout-abandonment/)).
2. **List what the Scripts did.** Use the Scripts customizations report if your admin still shows it, any Script source kept by your developer or agency, and your own notes on offers and checkout rules.
3. **Look for an existing app** for each rule before building anything (see the mapping below).
4. **Rebuild the rest with a custom Function** if you are on Plus.

## How do you map Shopify Scripts to Functions?

You map Shopify Scripts to Functions by what each Script changed. Line item Scripts become Discount Functions, or Cart Transform when they changed how a line looks. Shipping Scripts become Delivery Customization, plus a delivery discount for cheaper rates. Payment Scripts become Payment Customization. This table uses the current API names (API version 2026-10).

| Script type | What it typically did | Replace with |
| --- | --- | --- |
| Line item Script | Percentage or fixed discounts, tiered pricing, buy X get Y, prices by customer tag | **Discount Function API** (target `cart.lines.discounts.generate.run`) |
| Line item Script | Changed the price, title or image shown for a line, or bundled lines | **Cart Transform Function API** (`linesMerge`, `lineExpand`, `lineUpdate`) |
| Shipping Script | Hid, renamed or reordered shipping rates | **Delivery Customization Function API** (hide, rename, move) |
| Shipping Script | Discounted shipping rates | **Discount Function API** (target `cart.delivery-options.discounts.generate.run`) |
| Payment Script | Hid, renamed or reordered payment methods | **Payment Customization Function API** (hide, rename, move) |
| (No Script equivalent) | Blocked checkout when the cart broke a rule | **Cart and Checkout Validation Function API** |

A few limits to know before you design, from Shopify's API reference:

- **Discounts:** a store can activate up to 25 discount functions. They run concurrently with no knowledge of each other, and combinations follow each discount's combination settings ([Discount Function API](https://shopify.dev/docs/api/functions/2026-10/discount)).
- **Delivery customizations:** up to 25 per store. The input does not include the discount codes a buyer entered; to react to a discount, read a metafield on it through `cart.discountApplications` ([Delivery Customization API](https://shopify.dev/docs/api/functions/2026-10/delivery-customization)).
- **Cart Transform:** one cart transform function per app per store, and only development stores or Plus stores can use apps with `lineUpdate` operations ([Cart Transform API](https://shopify.dev/docs/api/functions/2026-10/cart-transform)).
- **Functions are pure.** They cannot call the network (except the discount `fetch` targets), read the clock or generate random values. Anything they need, including your configuration, must come from the input query, usually a JSON metafield on the discount or customization.

## Public app or custom app?

Shopify's [Functions overview](https://shopify.dev/docs/apps/build/functions) is clear on availability: stores on any plan can use public App Store apps that contain Functions, while only Shopify Plus stores can use custom apps that contain Function APIs. Some capabilities are Plus-only on top of that.

Our rule of thumb: if a well-reviewed app already does your exact rule, use it, because someone else maintains it. Build a custom app when the rule is specific to you (B2B prices by tag, a regional shipping rule, a payment rule tied to what is in the cart) and you have a developer who will own it.

## Step-by-step: rebuilding a Script as a Function

1. **Write the rule down in plain language**, with real examples: "Hide cash on delivery when the cart total is 100 or more." Edge cases first: currencies, gift cards, subscriptions, B2B.
2. **Pick the API** from the mapping table.
3. **Scaffold it with Shopify CLI** inside your app: `shopify app generate extension --template payment_customization --name payment-customization`, then choose Rust, JavaScript or TypeScript.
4. **Write the input query** with only the fields your logic needs, then run `shopify app function typegen` if you use JavaScript or TypeScript.
5. **Write the logic** so it returns operations in the shape the API expects.
6. **Test locally** with `shopify app function run --input=input.json`, and replay real executions from your dev store with `shopify app function replay`.
7. **Preview on a dev store** with `shopify app dev`, which streams function logs to your terminal.
8. **Activate it**: through the app's own settings UI, or for payment rules with the Admin API's `paymentCustomizationCreate` mutation pointing at your function handle.
9. **Test checkout by hand** in every market and currency you sell in, on mobile, before you announce any offer.

## Example: hide cash on delivery above a cart total

This is the case Shopify's own [payment function tutorial](https://shopify.dev/docs/apps/build/checkout/payments/create-payments-function) builds, and it is a direct replacement for a common payment Script. The input query (`src/cart_payment_methods_transform_run.graphql`) asks for the cart total and the available payment methods:

```graphql
query CartPaymentMethodsTransformRunInput {
  cart {
    cost {
      totalAmount {
        amount
      }
    }
  }
  paymentMethods {
    id
    name
  }
}
```

The function (`src/cart_payment_methods_transform_run.js`) hides the method whose name contains "Cash on Delivery" when the total is 100 or more:

```javascript
const NO_CHANGES = { operations: [] };

export function cartPaymentMethodsTransformRun(input) {
  const cartTotal = parseFloat(input.cart.cost.totalAmount.amount ?? "0.0");
  if (cartTotal < 100) {
    return NO_CHANGES;
  }

  const cod = input.paymentMethods.find((method) =>
    method.name.includes("Cash on Delivery"),
  );
  if (!cod) {
    return NO_CHANGES;
  }

  return {
    operations: [{ paymentMethodHide: { paymentMethodId: cod.id } }],
  };
}
```

In a real store, do not hard-code the threshold: store it in a JSON metafield on the payment customization and read it in the input query, so the merchant can change it without a deploy.

> **For multi-currency stores:** Shopify's tutorial notes that if you sell to several markets, you may need to convert amounts to the store's default currency in your logic. A threshold of 100 means something very different in AED, AUD, MYR and PHP, so test each market's checkout separately.

## Do not forget the product page

When a discount lived in a Script, it was often invisible until checkout. Moving it to a Function is a good moment to fix that, because a discount nobody sees cannot change behavior on the product page.

> **From our audits:** price, offer and payment made up 14 of the 166 changes in our product page redesigns, and a free-shipping threshold missing from near the price is one of the patterns we see most. If a Function gives free shipping over a threshold, or a tier discount at three units, say it beside the price and in the cart.

Practical rules:

- Show the offer on the product page in plain words (example copy: "Buy 3, save 15%"), next to the price, driven by a theme setting or metafield so it can be switched off when the Function is.
- Show the real price after the discount in the cart, before checkout.
- If a payment method is hidden above a threshold, do not promote that method on the product page for high-value products.

Our [Shopify product page CRO guide](/blog/shopify-product-page-cro/) covers where offers and delivery promises belong. And if you also run a custom theme, keep these messages in theme blocks so they survive updates, as described in our [Shopify theme development workflow](/blog/shopify-theme-development/).

## Bottom line

Shopify Scripts are gone, so the migration question is now "what did we lose, and what replaces it?" Map each Script to a Discount, Delivery Customization, Payment Customization or Cart Transform Function, prefer a maintained public app where one fits, build custom Functions on Plus where it does not, and test every market at checkout. Then make sure the product page tells shoppers what the new logic does. If you want us to check that your offers show up where shoppers decide, [send us the product page](/contact/).

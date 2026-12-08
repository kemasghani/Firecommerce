---
title: "Post-Purchase Experience on Shopify: Turning First Orders into Repeat Customers"
seoTitle: "Post-Purchase Experience on Shopify: 2026 Setup Guide"
description: "Set up the post purchase experience on Shopify: thank you and order status pages, shipping updates, Shop tracking, reviews, replenishment and WhatsApp. Read on."
pubDate: 2026-12-08
cluster: customer-experience
primaryKeyword: "post purchase experience"
keywords: ["order status page", "thank you page", "checkout extensibility", "shipping notifications", "shop app tracking", "review request email", "replenishment email", "whatsapp order updates"]
answer: "The post-purchase experience is everything a customer sees after paying: the thank you page, order confirmation, order status page, shipping and delivery updates, returns, review requests and the messages that bring them back. On Shopify, most of it runs on built-in notifications, the order status page, Shop tracking and apps added through the checkout and accounts editor."
takeaways:
  - "checkout.liquid and Additional scripts no longer run on Shopify's Thank you and Order status pages; customizations now use app blocks and pixels."
  - "Shopify sends Shipping confirmation, Shipping update, Out for delivery and Delivered emails, but the last two depend on tracking events from your carrier or fulfillment app."
  - "Shopify's own SMS notifications cover only order confirmations in a short list of countries, so WhatsApp updates in the UAE, Malaysia and the Philippines need an app."
  - "Time review requests from the delivery date, not the order date, so customers have used the product before you ask."
  - "Good post-purchase starts on the product page: delivery, returns and warranty answers were the second-largest group of changes in our redesigns."
faq:
  - q: "What is a good post-purchase email sequence?"
    a: "A simple sequence is: order confirmation, shipping confirmation with tracking, out for delivery, delivered, a how-to-use or care message a few days after delivery, a review request once the customer has used the product, then a replenishment or win-back message timed to how long the product lasts. Keep marketing out of the transactional messages."
  - q: "Can I still add tracking scripts to the Shopify thank you page?"
    a: "Not through Additional scripts. Shopify's Thank you page supports app pixels, and you can create a custom pixel for tracking that no app covers. Visual additions such as surveys or upsells use app blocks placed in the checkout and accounts editor."
  - q: "Should I turn off Shop app tracking?"
    a: "Usually not. Track with Shop is on by default and gives customers live tracking and delivery notifications at no cost to you. It only works well if you add a valid tracking number and carrier to every fulfillment. Turn it off only if it conflicts with a tracking experience you already run."
  - q: "How soon after delivery should I ask for a review?"
    a: "Ask once the customer has had time to use the product: a few days for consumables and apparel, longer for products that take weeks to show results. Shopify's Shop channel lets you set its review request anywhere from 1 to 180 days after delivery, which shows how much this varies by product."
  - q: "Do post-purchase upsell pages work with buy now, pay later?"
    a: "Not always. Shopify's developer docs say the post-purchase offer page does not appear when the customer paid with an installment or wallet service such as Klarna, Affirm, Apple Pay or Google Pay. Check how it behaves with the BNPL providers you offer before you count on it."
sources:
  - title: "checkout.liquid"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid"
  - title: "Order status script tags"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status"
  - title: "Customization options for Thank you and Order status pages"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/upgrade-thank-you-order-status/additional-scripts"
  - title: "How order status pages work"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages"
  - title: "Setting up customer notifications"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications"
  - title: "Setting up SMS notifications"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/orders/notifications/sms-notifications"
  - title: "Delivery tracking with Shop"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/shop/delivery-tracking"
  - title: "Managing Shop product reviews"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/manage"
  - title: "Self-serve returns and cancellations"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns"
  - title: "Creating and managing marketing automations in Shopify Messaging"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create"
  - title: "Shopify Messaging now supports WhatsApp marketing"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/shopify-messaging-now-supports-whatsapp-marketing"
  - title: "Template categorization"
    publisher: "Meta for Developers"
    url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization"
  - title: "About product offers"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/apps/build/checkout/product-offers/post-purchase"
---

The post purchase experience is where a first order becomes a customer, or becomes a support ticket and a one-off sale. The shopper has paid, they cannot touch the product yet, and every message you send either reassures them or makes them wonder. Most Shopify stores spend heavily to win that first order and leave what happens next on default settings.

This guide walks through the post-purchase journey on Shopify as it works in December 2026: the Thank you and Order status pages after the end of `checkout.liquid`, shipping notifications, Shop app tracking, review requests, replenishment and loyalty, plus WhatsApp for stores selling in the UAE, Malaysia and the Philippines.

## What is the post-purchase experience?

The post-purchase experience is every interaction a customer has with your store after they pay: the Thank you page, order confirmation, order status page, shipping and delivery updates, unboxing, returns, review requests and the messages that invite a second order. Its job is to keep the customer confident until delivery and give them a reason to come back.

It has two halves. The first, from payment to delivery, is about reassurance: what did I buy, when will it arrive, where is it now. The second, after delivery, is about use and return: how do I get the most from it, how do I send it back if it is wrong, and when should I buy again.

## The post-purchase timeline on Shopify

| Moment | What the customer wants to know | Shopify tool | Set up |
| --- | --- | --- | --- |
| Right after payment | Did it work? What happens next? | Thank you page | Delivery estimate, what to expect, app blocks for a survey or offer |
| Minutes later | A record of the order | Order confirmation email (or SMS where supported) | Clear items, total, delivery estimate, link to order status |
| Before shipping | Can I change or cancel it? | Order status page, self-serve cancellations | Policy and contact options visible |
| Shipped | When will it arrive? | Shipping confirmation email, Shop app | Tracking number and carrier on every fulfillment |
| In transit | Where is it now? | Shipping update, Out for delivery, Delivered emails; order status page | Carrier tracking events flowing into Shopify |
| After delivery | How do I use it? Is it right? | Marketing automations, returns | Care or how-to message, self-serve returns |
| Used for a while | Was it good? | Review request (Shop channel or a reviews app) | Timed from delivery |
| Running out | Time to buy again | Replenishment, win-back automations, Buy again button | Timed to how long the product lasts |

## The Thank you and Order status pages after checkout.liquid

The biggest change to Shopify's post-purchase pages is that the old customization methods are gone. Shopify's [checkout.liquid documentation](https://shopify.dev/docs/storefronts/themes/architecture/layouts/checkout-liquid) says `checkout.liquid` and Additional scripts were sunset for the Thank you and Order status pages on August 28, 2025. Script tags on those pages followed: sunset for Plus stores on August 28, 2025 and for all other stores on August 26, 2026, according to Shopify's [order status script tag guide](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation/order-status).

As of December 2026 both dates have passed. If your store relied on Additional scripts for conversion tracking, an affiliate pixel or a post-purchase survey, that code no longer runs. Check your conversion numbers in your ad platforms against Shopify's order count; a sudden gap after either date is the tell.

What replaces it, per Shopify's [customization options for these pages](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/upgrade-thank-you-order-status/additional-scripts):

- **Tracking and analytics:** the Thank you page supports app pixels, and you can create a custom pixel for anything an app does not cover.
- **Visual additions:** apps add blocks (surveys, offers, content) that you place in the checkout and accounts editor. Shopify says eligible apps can customize these two pages on Basic plans and higher.
- **Content:** default text is editable, and Shopify's Checkout Blocks app can add text, links or images to the Thank you page header and footer.
- **Reorder:** the Order status page shows a Buy again button by default.
- **Returns and cancellations:** the Order status page includes self-serve return requests. On Advanced or Plus plans you can turn self-serve returns and cancellations on or off per market.

> **Tip:** keep the Thank you page calm. The customer just paid; the most valuable thing on that page is a clear delivery estimate and what happens next. One relevant offer or a one-question survey ("How did you hear about us?") is plenty.

A separate option is a post-purchase offer page, shown after payment and before the Thank you page. Shopify's [developer docs](https://shopify.dev/docs/apps/build/checkout/product-offers/post-purchase) list it as beta, needing an access request for live stores, and note it does not appear when the customer paid with an installment or wallet service such as Klarna, Affirm, Apple Pay or Google Pay. If many of your customers pay with BNPL, test what they actually see before you plan around it.

## Shipping notifications that answer "where is my order?"

Shopify sends four shipping emails by default, listed in its [customer notification settings](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications):

1. **Shipping confirmation:** sent when an order is fulfilled.
2. **Shipping update:** sent when tracking information changes.
3. **Out for delivery:** sent when a tracking event says the parcel is out for delivery.
4. **Delivered:** sent when a tracking event says it was delivered.

The last two depend on tracking events "received from the carrier or fulfillment app," and Shopify notes that sources, accuracy and timing vary by carrier. They are not available for local delivery orders, which get a separate confirmation when you mark them delivered. If your local courier does not feed tracking events into Shopify, your customers never get the two most reassuring emails.

The [order status page](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages) behaves the same way. For supported carriers it updates in real time and shows the parcel on a map; for others it shows a tracking number that links to the carrier's site.

> **Watch out:** Shopify's own [SMS notifications](https://help.shopify.com/en/manual/orders/notifications/sms-notifications) now cover only the order confirmation, and only when the customer gave a phone number instead of an email. Customers do not receive shipping notifications by SMS, and the feature is limited to a list of countries that includes Australia but not the UAE, Malaysia or the Philippines. For shipping updates by text or WhatsApp, you need an app.

Every unanswered "where is it?" becomes a support ticket. How customer accounts and self-serve tracking cut those tickets is covered in our guide to [Shopify customer accounts](/blog/shopify-customer-accounts/).

## Shop app tracking

Shop is Shopify's shopping app, and it tracks orders for you. According to Shopify's [delivery tracking guide](https://help.shopify.com/en/manual/online-sales-channels/shop/delivery-tracking), Track with Shop is on by default for all Shopify stores. Customers who use Shop get real-time status updates, delivery notifications and live map tracking. You can turn the link off in Settings > Checkout, in the Customer contact method section.

Shop only works as well as your fulfillment data. Shopify's requirement is simple: add a valid tracking number and shipping carrier when you fulfill. Split shipments need their own tracking numbers. Shop also shows automated delivery dates by default on product pages, cart, checkout and tracking, which you can turn off under Sales channels > Shop > Settings. If your real delivery times differ from those estimates, fix the estimate or turn it off; a wrong promise is worse than none.

## WhatsApp order updates for our markets

If your customers in the UAE, Malaysia or the Philippines already message you on WhatsApp, it is the natural place for order updates too. There are two different jobs here, and Shopify covers them differently as of December 2026:

- **Marketing messages.** Shopify [added WhatsApp marketing to Shopify Messaging](https://changelog.shopify.com/posts/shopify-messaging-now-supports-whatsapp-marketing) on July 29, 2026. Its [automation templates](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create) for abandoned browse, cart and checkout recovery can send by WhatsApp, and messages go only to customers who opted in.
- **Order and shipping updates.** We found no native Shopify order notification over WhatsApp. These run through apps that connect to Meta's WhatsApp Business Platform.

Meta's [template rules](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization) matter for the second job. Order updates count as "utility" templates when they are non-promotional and specific to the customer's order. A template that mixes an order update with a promotion is treated as marketing, which changes its category and how it is billed. So keep the shipping message about the shipment, and send the offer separately to people who opted in to marketing.

> **For UAE stores:** if you offer cash on delivery, a WhatsApp message on the day of delivery with the amount due and a way to reschedule can save a wasted courier trip. Write it in Arabic and English if your customers use both, and keep it strictly transactional so it stays a utility message.

Recovering abandoned carts over WhatsApp, SMS and push is a separate topic, covered in [abandoned cart recovery beyond email](/blog/abandoned-cart-recovery-sms-whatsapp/).

## Review requests that customers answer

The best review request goes out after the customer has used the product, which means timing it from delivery, not from the order date. Shopify's Shop channel lets you send its review request anywhere from 1 to 180 days after delivery, according to its [Shop product reviews settings](https://help.shopify.com/en/manual/online-sales-channels/shop/product-reviews/manage). That range is a good reminder that the right delay depends on the product: a snack can be reviewed in days, a skincare product in weeks.

What works:

- **Trigger from the Delivered event** where your carrier provides it, with a fallback delay from fulfillment.
- **Ask about one product** at a time, with a photo of it, and make the first step one tap (a star rating).
- **Ask a specific question** rather than "leave a review": "How did the fit compare to your usual size?" gives future shoppers the answer they need on your product page.
- **Route unhappy customers to help,** not just to a public review form.

Example copy (illustrative): "Your linen pants arrived last week. How is the fit? Tap a star to rate them, it takes 10 seconds. If something is not right, reply to this email and we will sort it out."

Reviews are worth the effort because they come back to the product page as trust. Where they should sit on the page, and why "reviews missing or far below the buy button" is a pattern we see in our audits, is covered in [trust signals that convert](/blog/ecommerce-trust-signals/).

## Replenishment, win-back and loyalty

For products that run out, the second order is the business. Shopify Messaging includes post-purchase automation templates: "Thank customers after they purchase" (after the first and second orders), "Upsell customers after their first purchase" and "Win back customers" after a set time since the last order.

Make them specific:

- **Replenishment:** time the reminder to how long the product lasts. If a bag typically lasts four weeks, remind at about three weeks, with a direct link to the same product and size.
- **Win-back:** wait longer than your normal repurchase cycle before sending, or you are just discounting people who were going to buy anyway.
- **Buy again:** the Order status page and customer accounts show a Buy again button; link to it from replenishment messages.

Loyalty programs work best when the reward is easy to understand and appears where the customer is already looking: on the order status page, in the account, in the post-purchase email. Be careful with loyalty launchers that add another floating button to every mobile page; our audit of [how apps slow your Shopify store](/blog/shopify-apps-slow-site/) explains why.

## Post-purchase starts on the product page

Most post-purchase problems are expectation problems. A customer who did not know delivery takes eight days, or that returns cost them a shipping fee, will contact you after buying.

> **From our audits:** of the 166 changes logged across our product page redesigns, 29 were about delivery, returns and warranty, the second-largest group after product info. The recurring pattern: shipping, returns and warranty answers hidden in policy pages instead of beside the buy button, and guarantees on the product page that were vaguer than, or contradicted, the refund policy. The redesigns are concepts built from each store's public product page, not client work.

Fix those on the product page and the post-purchase journey gets quieter. Our [Shopify product page CRO guide](/blog/shopify-product-page-cro/) shows where each answer belongs.

## Post-purchase checklist

- Thank you page shows a delivery estimate and next steps; tracking runs through pixels, not Additional scripts.
- Every fulfillment has a tracking number and carrier.
- Out for delivery and Delivered emails actually fire for your main carrier (place a test order).
- Order status page shows returns, cancellations and contact options.
- Track with Shop left on, with delivery estimates that match reality.
- WhatsApp or SMS updates set up through an app where your customers expect them, with transactional and marketing messages kept separate.
- Review requests timed from delivery.
- Replenishment timed to product life; win-back timed beyond the normal cycle.
- Product page states delivery time, shipping cost, returns and warranty beside the buy button.

## Bottom line

A good post purchase experience on Shopify is mostly configuration, not new software: clean tracking data, the right notifications switched on, a calm Thank you page, self-serve returns, and follow-ups timed to delivery and product life. Start with the "where is my order" moments, then build the messages that bring customers back.

If you want us to review how your product page sets up those expectations, [email us](/contact/) with the URL.

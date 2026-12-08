---
title: "The Abandoned Cart Flow for Shopify: Timing, Copy and When to Offer a Discount"
seoTitle: "Abandoned Cart Flow: Timing, Copy and Discounts (2026)"
description: "How to build an abandoned cart flow on Shopify: browse, cart and checkout triggers, message timing, copy, discount rules and Shopify vs Klaviyo. Read on."
pubDate: 2026-12-08
cluster: cart-recovery
primaryKeyword: "abandoned cart flow"
keywords: ["abandoned checkout flow", "browse abandonment", "klaviyo abandoned cart flow", "shopify abandoned checkout email", "shopify messaging automations", "cart recovery discount"]
answer: "An abandoned cart flow is an automated series of 2 to 3 messages sent after a shopper adds to cart or starts checkout and leaves. Send the first within 1 to 4 hours, the second about a day later, an optional third a day or two after that, exit anyone who buys, and keep any discount for the last message."
takeaways:
  - "Run three separate triggers: browse abandonment, cart abandonment and checkout abandonment, each with its own timing and copy."
  - "Shopify Messaging now has templates for all three, on email, SMS and WhatsApp; Klaviyo adds deeper filtering and testing."
  - "Never run Shopify's abandoned checkout email and a third-party flow on the same trigger: shoppers get duplicates."
  - "A discount has to win back enough extra orders to pay for the margin you give to people who would have bought anyway."
faq:
  - q: "What is the difference between an abandoned cart flow and an abandoned checkout flow?"
    a: "A cart flow is triggered when a known shopper adds a product to the cart but never starts checkout. A checkout flow is triggered when they start checkout and do not pay. Klaviyo treats them as two triggers (Added to Cart and Started Checkout) and recommends running them as separate flows."
  - q: "Why does my abandoned cart flow only reach a fraction of abandoners?"
    a: "Flows can only message shoppers you can identify: people who entered an email or phone at checkout, are logged in, or are recognized by your email tool from an earlier click. Anonymous visitors cannot be emailed. Capture more identities with checkout-first contact fields and a sign-up form, and reach the rest with retargeting ads."
  - q: "Does Shopify's abandoned checkout email send to everyone?"
    a: "The new Shopify Messaging automation sends only to customers subscribed to email marketing by default. For the abandoned checkout email you can change the To field to All customers. SMS and WhatsApp versions go only to subscribers of that channel. Check the consent rules where your customers live."
  - q: "How long should an abandoned cart flow last?"
    a: "Most flows finish within two to four days. After that, the shopper has usually bought elsewhere or lost interest, and extra reminders mostly add unsubscribes. Big-ticket products can stretch the gaps a little, because the decision takes longer, but the number of messages should stay at two or three."
sources:
  - title: "How to create an abandoned cart flow"
    publisher: "Klaviyo Help Center"
    url: "https://help.klaviyo.com/hc/en-us/articles/115002779411"
  - title: "The 2026 abandoned cart benchmarks report"
    publisher: "Klaviyo"
    url: "https://www.klaviyo.com/blog/abandoned-cart-benchmarks"
  - title: "Abandoned cart emails: best practices, examples, and timing"
    publisher: "Omnisend"
    url: "https://omnisend.com/blog/abandoned-cart-email"
  - title: "Recovering abandoned checkouts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/manual/orders/abandoned-checkouts"
  - title: "Migrate to the new abandoned checkout experience"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout"
  - title: "Creating and managing marketing automations in Shopify Messaging"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create"
  - title: "Requirements and guidelines for sending SMS marketing campaigns"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/requirements"
  - title: "Where is Klaviyo SMS available?"
    publisher: "Klaviyo Help Center"
    url: "https://help.klaviyo.com/hc/en-us/articles/4402914866843"
  - title: "Cart Abandonment Rate: 50 Statistics & Why People Abandon (2026)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/lists/cart-abandonment-rate"
---

An abandoned cart flow is the automated sequence that follows up when a shopper leaves without buying. Done well, it is one of the few marketing automations that earns money every day without new ad spend. Done badly, it sends three discount emails to someone who was going to buy anyway, or two copies of the same reminder from two different apps.

This guide covers how to set one up on Shopify as of December 2026: the three triggers to run, how many messages to send and when, what each message should say, when a discount is worth it, and whether to use Shopify's own automations or a tool like Klaviyo. We are a product page studio, not an email agency, so we also show where the flow ends and the product page has to do the work.

## What is an abandoned cart flow?

An abandoned cart flow is a set of automated messages (email, SMS or WhatsApp) triggered when an identified shopper shows buying intent and leaves without ordering. Each message waits a set time, checks that the shopper still has not bought, and then sends. The flow exits as soon as an order is placed.

"Abandoned cart" is used loosely for three different moments. Klaviyo's help center calls it an umbrella term and recommends [separate flows for Added to Cart and Started Checkout](https://help.klaviyo.com/hc/en-us/articles/115002779411). Browse abandonment is the third, earlier moment.

## Checkout vs cart vs browse abandonment: what is the difference?

The difference is how far the shopper got. Browse abandonment means they viewed a product. Cart abandonment means they added it to the cart but did not start checkout. Checkout abandonment means they started checkout, usually entering an email or phone, and did not pay. The further they got, the stronger the intent and the more direct your message can be.

| Trigger | What the shopper did | Intent | Shopify Messaging template | Klaviyo trigger |
| --- | --- | --- | --- | --- |
| Browse abandonment | Viewed a product, did not add to cart | Low | Convert abandoned product browse | Browse abandonment flow (product view event) |
| Cart abandonment | Added to cart, did not start checkout | Medium | Recover abandoned cart | Added to Cart |
| Checkout abandonment | Started checkout, did not pay | High | Recover abandoned checkout | Started Checkout |

All three only work for shoppers you can identify. Shopify treats a checkout as abandoned when it stays incomplete for [more than ten minutes after the customer has entered an email address](https://help.shopify.com/manual/orders/abandoned-checkouts) and has not paid. Cart and browse triggers need a shopper who is logged in or recognized by your marketing tool.

Expect the checkout flow to earn the most per message and the browse flow the least. Klaviyo's 2026 benchmarks show [$6.77 average revenue per recipient for abandoned cart emails against $2.08 for browse abandonment emails](https://www.klaviyo.com/blog/abandoned-cart-benchmarks) (vendor-reported, across Klaviyo customers).

## How many messages should an abandoned cart flow send, and when?

Send two or three messages over two to four days. The first goes 1 to 4 hours after abandonment, the second about 24 hours later, and an optional third 24 to 48 hours after that. Every message checks for an order first. Browse flows should be lighter: one or two messages, softer copy.

Vendor advice is close but not identical:

- **Klaviyo** suggests the first message [2 to 4 hours after someone starts a checkout](https://help.klaviyo.com/hc/en-us/articles/115002779411), a second 20 to 48 hours later, and 2 to 3 messages in total. Its pre-built flows use a 4-hour first delay.
- **Omnisend** suggests the first email [30 to 60 minutes after abandonment](https://omnisend.com/blog/abandoned-cart-email), the second 24 hours later and the third 48 hours after the second.

Here is the blueprint we would start from and then test:

| Message | Checkout flow | Cart flow | Browse flow | Job |
| --- | --- | --- | --- | --- |
| 1 | 1 hour | 2 hours | 4 to 6 hours | Remind: show the exact item, one button |
| 2 | 24 hours | 24 hours | 24 to 48 hours (optional) | Answer the main objection: cost, delivery, fit, returns |
| 3 | 48 to 72 hours (optional) | 72 hours (optional) | none | Decide: a reason to act now, or a final offer |

Lengthen the first delay for considered purchases. Someone comparing $2,000 wall ovens is not going to buy in the next 30 minutes, and an instant reminder reads as pushy.

> **Tip:** Add a frequency cap. Klaviyo's "Has not been in this flow" filter (for example, in the last 7 days) stops a shopper who adds and removes items every evening from getting the same flow over and over.

## What should each message in the flow say?

Each message should do one job. The first reminds the shopper what they picked. The second removes the most likely reason they left. The third gives them a reason to decide. Write the second message from data: look at your support tickets and reviews for the question people ask most before buying.

[Baymard Institute's research](https://baymard.com/lists/cart-abandonment-rate) is a good starting list. Among US shoppers who abandoned for a reason other than just browsing, 40% cited extra costs, 20% slow delivery, 19% not trusting the site with card details, 18% being forced to create an account and 13% an unsatisfactory returns policy. Match message 2 to the objection your store most likely triggers:

- **Cost:** show the delivered total and how far they are from free shipping.
- **Delivery:** give a date or window, not "fast shipping".
- **Trust:** real reviews, a named team, how payment is handled.
- **Fit or choice:** a size guide, a fit note, or a comparison of two variants.
- **Returns:** the actual terms, including exceptions.

Our [abandoned cart email best practices](/blog/abandoned-cart-email-best-practices/) article has 12 example emails, written as example copy, that map to these objections.

## Should you offer a discount in an abandoned cart flow?

Offer a discount only in the last message, only to shoppers who have not bought before, and only if your margin can pay for it. Klaviyo's help center advises keeping coupons out of the first email. A discount given early goes to many people who would have bought anyway, and it teaches regular customers to abandon carts on purpose.

Here is the math that decides it, with illustrative numbers (not data from any store):

- Average order: $80. Gross margin: 60%, so $48 per order.
- Without a discount, suppose the flow recovers 100 orders a month: 100 × $48 = **$4,800** gross profit.
- With 10% off in every message, each recovered order earns $48 − $8 = **$40**.
- To earn the same $4,800, the flow now has to recover 120 orders. The discount must win **20% more orders** just to break even, and that is before counting the people who learn to wait for a code.

| Situation | Discount? | Better lever |
| --- | --- | --- |
| First-time shopper, final message, healthy margin | A small, single-use, expiring code can pay | Free shipping instead of a percentage |
| Repeat customer | No | Reminder plus delivery date |
| Luxury or premium brand | Usually no | A specialist who answers questions |
| Thin-margin products (electronics, appliances) | No | Price match terms, delivery and installation details |
| High-value cart | Maybe, as a fixed amount | A personal email and phone or chat option |

If you do test a discount, split the flow: half get the offer in message 3, half get a non-discount message. Compare revenue per recipient after a full month, not the click rate after a week.

## Shopify's native abandoned checkout email vs Shopify Messaging vs Klaviyo

As of December 2026 there are three common setups. Shopify's legacy abandoned checkout email lives in Settings > Checkout. The newer Shopify Messaging app (formerly Shopify Email) has automation templates for checkout, cart and browse abandonment. Third-party tools such as Klaviyo run their own flows from Shopify events.

| | Legacy Shopify email | Shopify Messaging automations | Klaviyo flows |
| --- | --- | --- | --- |
| Triggers | Abandoned checkout only | Checkout, cart, product browse | Started Checkout, Added to Cart, Viewed Product and custom events |
| Channels | Email | Email, SMS, WhatsApp | Email, SMS (listed countries), WhatsApp |
| Who receives it | Set in the email's "Send to" option | Marketing subscribers by default; checkout email can go to all customers | Per your flow and consent settings |
| Multi-step and filters | Single email | Templates, customizable with Shopify Flow | Multi-step, conditional splits, filters, A/B tests |
| Cost | Included | Abandoned checkout emails do not count toward your email total; SMS and WhatsApp are charged | Separate subscription |

Some details worth knowing:

- Shopify describes the move to the [new abandoned checkout automation](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout) as a permanent change, and says the legacy email works until it is removed. You can add a discount and edit the design in the new version, and change the workflow, including wait times, in Shopify Flow.
- The Shopify Messaging templates [support email, SMS and WhatsApp](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/marketing-automations/create), and send only to customers subscribed to marketing on that channel. Only the abandoned checkout email can be widened to all customers.
- Klaviyo's help center tells you to [turn off default platform abandoned cart messages](https://help.klaviyo.com/hc/en-us/articles/115002779411) so customers do not get duplicates.

Our rule of thumb: if you send fewer than a few thousand marketing emails a month and sell in one country, Shopify Messaging is enough to start. If you want browse, cart and checkout flows with different logic per segment, A/B tests and SMS in more countries, a dedicated tool earns its fee.

> **For Australian, Malaysian, Philippine and UAE stores:** Shopify Messaging's SMS marketing only [sends to customers in a short list of countries](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/shopify-messaging/sms/requirements) (mostly North America and Europe), which does not include any of these four markets. Klaviyo's SMS [lists Australia and New Zealand](https://help.klaviyo.com/hc/en-us/articles/4402914866843) in Asia-Pacific but not Malaysia, the Philippines or the UAE. For those markets, WhatsApp is often the practical second channel; see our guide to [abandoned cart recovery by SMS and WhatsApp](/blog/abandoned-cart-recovery-sms-whatsapp/).

## Common abandoned cart flow mistakes

These are the setup errors we would check for first:

1. **Two tools on one trigger.** Shopify's checkout email and a Klaviyo checkout flow both firing. Pick one.
2. **No purchase exit.** Message 2 arrives after the order confirmation. Add the "placed order since starting this flow" filter to every message.
3. **Cart and checkout flows overlapping.** In the cart flow, exclude anyone who started checkout since entering, or they get both.
4. **Discount in message one.** It trains shoppers and costs margin on orders you would have had.
5. **Links that land on the homepage.** The button must restore the cart or checkout.
6. **Forwardable checkout links in campaigns.** Shopify warns that anyone with an abandoned checkout link can continue that checkout.
7. **Ignoring consent per channel.** Email consent does not cover SMS or WhatsApp.
8. **Never looking upstream.** If the flow keeps answering "what does shipping cost?", fix the product page.

> **From our audits:** On the product pages we audit, the same gaps keep appearing: free-shipping thresholds missing from near the price, delivery windows hidden in policy pages, and returns terms that contradict the refund policy. Of the 166 changes in our product page redesigns, 29 dealt with delivery, returns or warranty. A recovery flow is a second chance; the product page is the first.

## How to measure an abandoned cart flow

Measure revenue per recipient and placed order rate per message, not open rate. Compare each message with the same vendor's benchmarks, and check whether later messages add orders or only unsubscribes. With enough traffic, hold out a share of abandoners for a few weeks to estimate how many would have bought without the flow.

Also watch how many sessions that reach checkout go on to complete it, in Shopify Analytics. A flow that "recovers" more every month while checkout completion falls is a sign the problem is upstream. Our list of [Shopify checkout abandonment fixes](/blog/shopify-checkout-abandonment/) covers the checkout side.

## Bottom line

Run three triggers (browse, cart, checkout), two or three messages each, with a purchase exit on every step. Give each message one job, put any discount at the end for first-time buyers, and choose one tool per trigger. Then check what your flow keeps explaining, because those answers belong on the [product page](/blog/shopify-product-page-cro/). If you would like us to look at yours, [get in touch by email](/contact/).

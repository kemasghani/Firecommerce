---
title: "Abandoned Cart Email Best Practices for 2026 (With 12 Example Emails)"
seoTitle: "Abandoned Cart Email Best Practices: 12 Examples (2026)"
description: "Abandoned cart email best practices for Shopify: timing, subject lines, discounts and deliverability, with 2026 benchmarks and 12 example emails to adapt."
pubDate: 2026-12-08
cluster: cart-recovery
primaryKeyword: "abandoned cart email best practices"
keywords: ["abandoned cart email examples", "abandoned cart subject lines", "cart abandonment email", "abandoned checkout email", "klaviyo abandoned cart", "shopify messaging"]
answer: "Send the first abandoned cart email 1 to 4 hours after the shopper leaves, follow with one or two more over the next two days, and stop the moment they buy. Show the exact items, answer the likely objection (cost, delivery, returns), use one clear button, and save any discount for the last email."
takeaways:
  - "Vendors disagree on timing: Omnisend says 30 to 60 minutes, Klaviyo says 2 to 4 hours. Test both against your own data."
  - "Klaviyo's 2026 data puts the average abandoned cart email at a 6.0% click rate and $6.77 revenue per recipient (vendor-reported)."
  - "The best recovery email answers the question the product page left open: total cost, delivery date or the returns policy."
  - "Hold discounts for the final email, or skip them: a code in email one trains shoppers to abandon on purpose."
  - "Deliverability is part of the job: Gmail requires authentication and one-click unsubscribe from bulk senders."
faq:
  - q: "How many abandoned cart emails should I send?"
    a: "Two or three is the common recommendation. Klaviyo's help center suggests 2 to 3 messages, and Omnisend's guide lays out a three-email series over roughly three days. More than three tends to add unsubscribes faster than orders. Every message should be skipped automatically once the shopper places an order."
  - q: "Is it legal to send abandoned cart emails to people who did not subscribe?"
    a: "It depends on the country and on whether the message counts as marketing. Shopify's new abandoned checkout automation goes only to email subscribers by default, though you can widen it to all customers. Check the rules where your customers live, such as **Australia's Spam Act 2003**, and get legal advice if you are unsure."
  - q: "What is a good open rate for abandoned cart emails?"
    a: "Omnisend reports a 35.75% open rate for abandoned cart emails in its 2026 data. Treat open rates as a rough signal only: Apple Mail Privacy Protection and image blocking distort them. Clicks, placed orders and revenue per recipient are better ways to judge a flow."
  - q: "Should the abandoned cart email include product recommendations?"
    a: "Only below the cart, and only a few. The main job of the email is to bring the shopper back to the items they chose. Recommendations help when the shopper may have stalled on fit or choice, for example a different size, a bundle or a cheaper alternative. They hurt when they bury the button."
  - q: "Can I send abandoned cart emails with Shopify alone?"
    a: "Yes. Shopify Messaging (formerly Shopify Email) has templates to recover abandoned checkouts, abandoned carts and abandoned product browsing. Dedicated tools such as Klaviyo add more filters, testing and channels. Do not run both for the same trigger, or shoppers get two emails."
sources:
  - title: "The 2026 abandoned cart benchmarks report"
    publisher: "Klaviyo"
    url: "https://www.klaviyo.com/blog/abandoned-cart-benchmarks"
  - title: "Abandoned cart emails: best practices, examples, and timing"
    publisher: "Omnisend"
    url: "https://omnisend.com/blog/abandoned-cart-email"
  - title: "How to create an abandoned cart flow"
    publisher: "Klaviyo Help Center"
    url: "https://help.klaviyo.com/hc/en-us/articles/115002779411"
  - title: "Abandoned cart emails: 12 best practices with examples"
    publisher: "Klaviyo"
    url: "https://www.klaviyo.com/blog/abandoned-cart-tips"
  - title: "Cart Abandonment Rate: 50 Statistics & Why People Abandon (2026)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/lists/cart-abandonment-rate"
  - title: "Recovering abandoned checkouts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/manual/orders/abandoned-checkouts"
  - title: "Migrate to the new abandoned checkout experience"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout"
  - title: "Getting started with fulfillment time and delivery dates"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview"
  - title: "Checkout settings"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/checkout-settings"
  - title: "Email sender guidelines"
    publisher: "Google (Gmail Help)"
    url: "https://support.google.com/a/answer/81126?hl=en"
---

Most abandoned cart emails fail for one of two reasons: they arrive at the wrong time, or they repeat the product page instead of answering the question that made the shopper leave. The abandoned cart email best practices below fix both. We cover timing, subject lines, discounts, deliverability and consent, then give you 12 example emails (our own example copy, not other brands' emails) that you can adapt for your Shopify store.

We audit and redesign Shopify product pages, so we look at recovery emails from the other side: what the shopper was missing when they left. That view shapes much of the advice here.

## What is an abandoned cart email?

An abandoned cart email is an automated message sent to a shopper who added products to their cart, or started checkout, and left without paying. It reminds them what they picked, answers a likely objection and links straight back to their cart or checkout so they can finish in one tap.

Two triggers sit under the same name. A **cart** email fires when someone adds to cart but never reaches checkout. A **checkout** email fires when someone starts checkout and stops. Shopify counts a checkout as abandoned once it stays incomplete for [more than ten minutes after the customer gives an email address](https://help.shopify.com/manual/orders/abandoned-checkouts). The checkout version usually performs better because the shopper got further. We explain how to run both, plus browse abandonment, in our guide to the [abandoned cart flow](/blog/abandoned-cart-flow/). Emails win some carts back; fixing why shoppers leave wins more, which is the subject of our guide to [Shopify checkout abandonment](/blog/shopify-checkout-abandonment/).

## What do 2026 abandoned cart email benchmarks look like?

Benchmarks for abandoned cart emails come mostly from email platforms measuring their own customers. Klaviyo's 2026 data shows a 6.0% average click rate and $6.77 revenue per recipient for abandoned cart emails. Omnisend's 2026 data shows a 35.75% open rate and a 1.51% conversion rate. Both are vendor-reported.

| Metric (abandoned cart) | Average | Top 10% | Source |
| --- | --- | --- | --- |
| Email click rate | 6.0% | 11.3% | [Klaviyo, 2026](https://www.klaviyo.com/blog/abandoned-cart-benchmarks) |
| Email revenue per recipient | $6.77 | $13.70 | Klaviyo, 2026 |
| SMS click rate | 10.3% | 18.5% | Klaviyo, 2026 |
| SMS revenue per recipient | $4.48 | $8.69 | Klaviyo, 2026 |
| Email open rate | 35.75% | n/a | [Omnisend, 2026](https://omnisend.com/blog/abandoned-cart-email) |
| Email click-to-sent rate | 3.84% | n/a | Omnisend, 2026 |
| Email conversion rate | 1.51% | n/a | Omnisend, 2026 |
| Revenue per email sent | $2.54 | n/a | Omnisend, 2026 |

Klaviyo's figures come from more than 110,000 of its customers. Omnisend's come from its 2026 Ecommerce Marketing Report. The two platforms define and count differently (revenue per recipient versus revenue per email sent, for example), so do not compare one vendor's number with the other's. Compare your own flow with the same vendor's benchmark, month over month.

## Abandoned cart email best practices that matter most

These are the practices we would set up first on any Shopify store, in order of impact. Most of them are about relevance and timing, not design.

### 1. Fix the reason before you write the reminder

The most useful abandoned cart email answers the question that stopped the purchase. [Baymard Institute's research](https://baymard.com/lists/cart-abandonment-rate) finds that 42% of US shoppers who abandon were just browsing. Among the rest, 40% left because extra costs were too high, 20% because delivery was too slow and 13% because the returns policy was not good enough.

An email cannot remove a surprise shipping fee. It can state the delivery cost, the arrival window and the returns terms plainly, which is often what the product page failed to do.

> **From our audits:** Of the 166 changes in our product page redesigns, 29 were about delivery, returns or warranty and 14 about price, offer or payment. The pattern repeats: shipping and returns answers sit in policy pages instead of beside the buy button. If your recovery email has to explain shipping, your product page probably should too.

### 2. Send the first email within hours, not days

The first email should land while the shopper still remembers the product. Vendors disagree on the exact delay. Omnisend's guide says to [delay the first email by 30 to 60 minutes](https://omnisend.com/blog/abandoned-cart-email), while Klaviyo's help center suggests [2 to 4 hours after someone starts a checkout](https://help.klaviyo.com/hc/en-us/articles/115002779411), and notes that some integrations sync hourly.

Our view: start at 1 hour for low-priced, impulse products and 3 to 4 hours for considered purchases (furniture, appliances, fine jewelry), then test. Nobody's benchmark replaces a split test on your own list.

### 3. Send two or three emails, then stop

Klaviyo recommends 2 to 3 abandoned cart messages, and Omnisend lays out three: one at 30 to 60 minutes, one 24 hours later and one 48 hours after that. Every message needs an exit rule: skip it if the shopper has placed an order since entering the flow. In Klaviyo that is the "Placed Order zero times since starting this flow" filter.

### 4. Write subject lines that name the product

Generic lines ("You forgot something!") compete with every other store's reminder. Name the item, the variant or the benefit. Keep it under about 45 characters so it survives on a phone, and pair it with preview text that adds a second reason to open (delivery date, stock level, returns).

Avoid fake urgency. "Only 2 left" is fine when inventory says so. A countdown that resets every time the shopper opens the email is a lie, and shoppers notice.

### 5. Show the exact cart and link back to it

Show the product image, variant (size, color, flavor), quantity and price the shopper chose. The button should restore that exact cart or checkout, not drop them on the homepage. Shopify's recovery link reopens the shopper's checkout, and once the order is complete it opens the order status page instead.

> **Watch out:** Shopify notes that anyone who opens an abandoned checkout link can continue that checkout, and you cannot expire a link after sending it. Send it only to the shopper who abandoned, never in a shared or forwarded campaign.

### 6. Answer one objection per email

Give each email a job. The first reminds. The second answers the most common objection for your category: total cost, delivery date, sizing or returns. The third, if you send one, closes with an offer or a reason to decide now. One clear job per email beats five benefits crammed under the button.

### 7. Hold discounts for the last email (or skip them)

Klaviyo's help center advises avoiding coupons in the first email and waiting until the final one, or offering them only to people who have never bought. A code in email one teaches repeat customers to add to cart and wait. If you offer one, make it single-use, time-limited and smaller than your welcome offer. Our [abandoned cart flow guide](/blog/abandoned-cart-flow/) has a worked margin example.

### 8. Design for a phone first

Most of these emails are opened on a phone. Use one column, a product image that is still clear at 320 pixels wide, a button at least 44 pixels tall and short paragraphs. Put the button above the first scroll. Make sure the email still makes sense with images off.

### 9. Sound like a person for high-ticket carts

For carts above a few hundred dollars, a plain-text style email from a named person (founder, stylist, product specialist) with a reply-to address that a human reads often beats a branded template. People buying a $3,000 appliance want to ask a question, not see a banner.

### 10. Protect deliverability

Recovery emails only work if they reach the inbox. Google's [email sender guidelines](https://support.google.com/a/answer/81126?hl=en) require bulk senders to Gmail to set up SPF, DKIM and DMARC, support one-click unsubscribe on marketing messages and keep the spam rate in Postmaster Tools below 0.30% (Google recommends below 0.10%). Your email platform handles most of this once your sending domain is set up.

### 11. Respect consent

Shopify's new abandoned checkout automation [sends only to email subscribers by default](https://help.shopify.com/en/manual/promoting-marketing/create-marketing/migrate-abandoned-checkout), with an option to send to all customers. Whether you may email non-subscribers depends on the law where your customers live. Our guide to [abandoned cart recovery by SMS and WhatsApp](/blog/abandoned-cart-recovery-sms-whatsapp/) lists the laws for Australia, Malaysia, the Philippines and the UAE. This is not legal advice.

### 12. Measure revenue per recipient, not opens

Opens are unreliable because of privacy features in mail apps. Track clicks, placed orders and revenue per recipient for each email, and compare against the same vendor's benchmark. If you have enough volume, hold out 10% of abandoners from the flow for a month to see how many would have bought anyway.

## 12 abandoned cart email examples you can adapt

> **Example copy:** The 12 emails below are illustrative examples we wrote for this article. They are not real brands' emails and they are not test results. Replace the placeholders in curly brackets with your own product data and claims you can verify.

### Example 1: The simple reminder (email 1, any store)

- **Subject:** Your {product_name} is still in your cart
- **Preview text:** We saved your {variant}. Checkout takes about a minute.
- **Body outline:** Product image, name, variant and price. One line: "Still deciding? Your cart is saved." Button: "Return to my cart". Small footer line with delivery cost and returns window.
- **Use when:** First touch for every store. Keep it short.

### Example 2: The total cost answer (email 2, cost objection)

- **Subject:** Here's exactly what {product_name} costs delivered
- **Preview text:** Price, shipping and tax, no surprises at checkout.
- **Body outline:** A small table: item price, shipping to {customer_city}, tax or duties, total. Free-shipping threshold with how far they are from it. Button: "Finish checkout".
- **Use when:** Shipping is not free, or prices for international shoppers change at checkout.

### Example 3: The delivery date (email 2, speed objection)

- **Subject:** Order today, get it by {delivery_date}
- **Preview text:** Dispatched from {warehouse_city} within {dispatch_time}.
- **Body outline:** Delivery date or window up top, then the cart. One line on tracking. Button: "Get it by {delivery_date}".
- **Use when:** You can promise a real date. Shopify can [show delivery dates at checkout](https://help.shopify.com/en/manual/fulfillment/setup/delivery-expectations/overview); use the same numbers here.

### Example 4: The returns promise (apparel and footwear)

- **Subject:** Not sure about the size? Exchanges are free
- **Preview text:** {return_window} days to exchange or return {product_name}.
- **Body outline:** Returns terms in two lines, including any sale-item exceptions. Size guide link and "Our model wears size {size}". Button: "Choose my size".
- **Use when:** Fit is the main doubt. State exceptions honestly; a returns promise that fails after purchase costs you reviews.

### Example 5: The plain-text specialist note (high-ticket)

- **Subject:** A question about the {product_name}?
- **Preview text:** I can help with sizing, installation or delivery.
- **Body outline:** Plain text, signed by a named team member. Two sentences: what the product suits, what people usually ask. "Just reply to this email." Link to the cart, no banner.
- **Use when:** Carts above a few hundred dollars: appliances, furniture, watches, outdoor studios.

### Example 6: The reviews email (trust objection)

- **Subject:** What customers say about {product_name}
- **Preview text:** {review_count} reviews from verified buyers.
- **Body outline:** Two or three short, real review excerpts with names as published. Star rating only if your store shows one. Button: "Back to my cart".
- **Use when:** You have genuine reviews. Never invent or edit them. Our guide to [trust signals in ecommerce](/blog/ecommerce-trust-signals/) covers which ones carry weight.

### Example 7: The low stock notice (only when true)

- **Subject:** {product_name} in {variant} is running low
- **Preview text:** {stock_count} left in your size when we sent this.
- **Body outline:** Live or recent stock figure, the cart, a note that the cart does not reserve stock. Button: "Complete my order".
- **Use when:** Inventory is genuinely low. Shopify [holds inventory only when the customer submits payment information](https://help.shopify.com/en/manual/checkout-settings), so do not imply the item is reserved.

### Example 8: The pay-later option

- **Subject:** {product_name} for {installment_amount} per {installment_period}
- **Preview text:** Pay in {installment_count} interest-free payments at checkout.
- **Body outline:** The per-installment amount next to the full price, the provider's name and one line on eligibility. Button: "Pay in installments".
- **Use when:** You offer buy now, pay later and the cart is above its minimum. See our guide to [BNPL on Shopify](/blog/bnpl-shopify-conversion/) before leaning on it.

### Example 9: The occasion deadline

- **Subject:** Order by {cutoff_date} for {occasion}
- **Preview text:** Last day for delivery before {event_date}.
- **Body outline:** Cutoff date in large type, the cart, shipping method needed to make it. Button: "Order in time".
- **Use when:** Gifts, formalwear, holidays, Ramadan and Eid, Christmas. Use real carrier cutoffs.

### Example 10: The consumable or bundle nudge

- **Subject:** Your {product_name} is waiting (and the 3-pack saves {saving})
- **Preview text:** Same price per {unit} as the store, delivered.
- **Body outline:** The cart as chosen, then one line comparing the unit price of the larger pack. Button for the original cart; secondary text link for the bundle.
- **Use when:** Food, beauty and supplements, where multipacks are the better value and the saving is real.

### Example 11: The last email with an offer

- **Subject:** Last reminder: {discount} off your cart until {expiry}
- **Preview text:** One-time code, applied automatically at checkout.
- **Body outline:** The offer, the expiry and the cart. One sentence that this is the final email. Button: "Use my {discount} off".
- **Use when:** Final email only, first-time buyers only, and only if your margin can pay for it.

### Example 12: The bilingual email (UAE and GCC)

- **Subject:** Your {product_name} is waiting | {arabic_subject}
- **Preview text:** Free returns within {return_window} days.
- **Body outline:** Arabic and English blocks side by side or stacked, the Arabic set right to left. Price shown the way your checkout shows it. Button in both languages.
- **Use when:** You sell in Arabic and English. Send in the language the shopper used on your store when you can detect it.

## Abandoned cart email checklist

| Element | Do | Avoid |
| --- | --- | --- |
| Timing | First email 1 to 4 hours after abandonment | Waiting until the next day |
| Number | 2 or 3 emails, exit on purchase | Five-email sequences |
| Subject line | Product name, variant or real benefit | "You forgot something!" |
| Body | Exact cart, one objection answered | Full newsletter layout |
| Button | One button that restores the cart | Links to the homepage |
| Discount | Last email, first-time buyers, single-use | A code in the first email |
| Urgency | Real stock levels and real cutoffs | Resetting countdown timers |
| Deliverability | SPF, DKIM, DMARC, one-click unsubscribe | Sending from a new, unwarmed domain |
| Consent | Follow your platform's subscriber settings and local law | Emailing everyone by default without checking |

## Bottom line

A good abandoned cart email is short, arrives within hours and answers the one question the shopper had. Set up two or three emails, exit on purchase, keep discounts for the end, and measure revenue per recipient against your vendor's benchmark. Then look upstream: if every recovery email has to explain shipping or returns, the [product page](/blog/shopify-product-page-cro/) is where the sale was lost. If you want a second pair of eyes on yours, [send us your product page](/contact/) and we will tell you what we would fix first.

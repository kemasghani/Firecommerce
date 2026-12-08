---
title: "Shopify Customer Accounts: The Setup That Reduces Support Tickets"
seoTitle: "Shopify Customer Accounts: New vs Legacy Setup (2026)"
description: "Shopify customer accounts vs legacy accounts in 2026: deprecation status, self-serve returns, order tracking, reorder and B2B, and the setup that cuts tickets."
pubDate: 2026-12-08
cluster: customer-experience
primaryKeyword: "shopify customer accounts"
keywords: ["new customer accounts", "legacy customer accounts", "shopify self-serve returns", "where is my order", "wismo", "shopify b2b customer accounts", "passwordless login", "order status page"]
answer: "Shopify customer accounts (formerly 'new customer accounts') let shoppers sign in with a one-time email code, see order history and tracking, start returns, reorder and use store credit without contacting you. Legacy customer accounts were deprecated on February 26, 2026, and they cannot be used for B2B. Upgrading is the main way to make order questions self-serve."
takeaways:
  - "Legacy customer accounts are deprecated; as of December 2026 Shopify had said a final sunset date would be announced, so plan your upgrade now."
  - "Customer accounts add self-serve returns, Buy again, store credit, B2B and Markets support, none of which legacy accounts offer."
  - "Passwordless sign-in with a one-time code and sessions of up to 365 days remove password-reset tickets and make order tracking one tap away."
  - "Gorgias reports that 'where is my order' is about 18% of incoming ecommerce support requests on average, which is the volume self-serve tracking targets."
  - "Legacy Liquid customizations do not carry over, so list them before you upgrade and replace them with app blocks."
faq:
  - q: "Do customers need a password for Shopify customer accounts?"
    a: "No. Customers sign in with a 6-digit code sent to their email, or with Sign in with Shop or Google or Facebook where you turn those on. A password is not required, which also removes the password reset requests that legacy accounts generate."
  - q: "Will upgrading to customer accounts delete my customers or orders?"
    a: "The upgrade changes how customers sign in and what they can do once signed in; customer profiles and orders are kept in your Shopify admin, not in theme templates. What Shopify says does not carry over is custom Liquid in your legacy account templates, which you replace with apps and app blocks."
  - q: "Can I switch back to legacy customer accounts after upgrading?"
    a: "Shopify's upgrade guide says you can revert within 30 days. Legacy accounts are no longer available to stores that were not already using them, so once you are past that window, treat the upgrade as permanent."
  - q: "Do customers have to create an account to track an order?"
    a: "No. Shopify's order status page works from the link in the confirmation email for a limited time, then by order number plus the email or phone used at checkout. Without signing in, customers see only a limited view; signed-in customers see full details, which is why login links help."
  - q: "Does Shopify B2B work with legacy customer accounts?"
    a: "No. Shopify's B2B documentation says you must activate customer accounts to use Shopify B2B, and that legacy customer accounts cannot be used for B2B customers and orders. B2B is available on the Basic, Grow, Advanced and Plus plans."
sources:
  - title: "Customer accounts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/customers/customer-accounts"
  - title: "Customer accounts and legacy customer accounts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/customers/customer-accounts/upgrade/compare-features"
  - title: "Upgrading to customer accounts from legacy customer accounts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/customers/customer-accounts/upgrade"
  - title: "Legacy customer accounts are deprecated"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/legacy-customer-accounts-are-now-deprecated"
  - title: "Legacy customer accounts: Availability update"
    publisher: "Shopify Developer Community Forums"
    url: "https://community.shopify.dev/t/legacy-customer-accounts-availability-update/31724"
  - title: "New Customer Accounts is now Customer Accounts"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/new-customer-accounts-is-now-customer-accounts"
  - title: "The shopify-account component for customer accounts is now a Theme Store requirement"
    publisher: "Shopify developer changelog"
    url: "https://shopify.dev/changelog/the-shopify-account-component-for-customer-accounts-is-now-a-theme-store-requirement"
  - title: "How order status pages work"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages"
  - title: "Self-serve returns and cancellations"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns"
  - title: "Shopify B2B"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/b2b"
  - title: "Sign-in and customer accounts in B2B"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/b2b/customer-login-and-accounts"
  - title: "What's The Secret to Reducing WISMO Requests?"
    publisher: "Gorgias"
    url: "https://www.gorgias.com/blog/automate-wismo-requests"
---

Shopify customer accounts are the cheapest support hire you will make. When a customer can sign in without a password, see where their order is, start a return and reorder in a few taps, the emails that start with "Hi, just wondering where my order is" mostly stop arriving. Yet many stores still run legacy accounts, or hide the account link so well that nobody uses it.

This guide covers where things stand in December 2026: what changed between customer accounts and legacy accounts, the deprecation status, the features that actually remove tickets (tracking, self-serve returns, reorder, store credit, B2B), and a setup checklist for the upgrade.

## What are Shopify customer accounts?

Shopify customer accounts are the Shopify-hosted account area where shoppers sign in with a one-time code, view orders and tracking, start returns, reorder, manage addresses and use store credit. Shopify renamed "new customer accounts" to simply "customer accounts" in December 2024 and calls the older system "legacy customer accounts."

The rename was announced in Shopify's [changelog](https://changelog.shopify.com/posts/new-customer-accounts-is-now-customer-accounts) on December 9, 2024, which said the classic version would eventually be retired. Per Shopify's [customer accounts overview](https://help.shopify.com/en/manual/customers/customer-accounts), the current version works like this:

- **Sign-in:** a 6-digit code sent to the customer's email; no password. Sign in with Shop, Google and Facebook are options, and Plus stores can connect a custom identity provider.
- **Sessions:** up to 365 days, so returning customers rarely sign in again.
- **Orders:** view and manage orders, start returns, reorder.
- **Profile:** edit name, email (with verification) and shipping addresses.
- **Checkout:** saved details are filled in at checkout.
- **Account creation:** a profile is created automatically when someone signs in with an email you do not have yet.

## Customer accounts vs legacy customer accounts

Shopify's [feature comparison](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade/compare-features) makes the gap plain:

| Feature | Customer accounts | Legacy customer accounts |
| --- | --- | --- |
| Sign-in | One-time email code, Sign in with Shop, Google or Facebook | Email and password, or Sign in with Shop (turned on manually) |
| Order history and status | Yes | Yes |
| Self-serve returns | Yes | No |
| Reorder ("Buy again") | Yes | No |
| Store credit | Yes | No |
| B2B | Yes | No |
| Shopify Markets | Yes | No |
| Customization | App-based, upgrade-safe | Requires editing Liquid code |
| Multipass (Plus) | Not offered as a standard option; Plus stores already using it keep it | Uses Multipass |

Shopify's [upgrade guide](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade) adds more features that need the current version: subscription management (skip, resume, cancel, update payment), web pixels for analytics, app block customizations and the Customer Account API.

## Is Shopify deprecating legacy customer accounts?

Yes. Shopify [deprecated legacy customer accounts](https://changelog.shopify.com/posts/legacy-customer-accounts-are-now-deprecated) on February 26, 2026. Since then they are not available to new stores or to existing stores not already using them, and Shopify has stopped feature updates and technical support for them. Shopify said a final sunset date would be announced later in 2026.

As of December 8, 2026, we had not found a final sunset date on Shopify's changelog, so check it before you plan around a deadline. The direction is not in doubt, though. On July 30, 2026, Shopify made its `shopify-account` sign-in component a [Theme Store requirement](https://shopify.dev/changelog/the-shopify-account-component-for-customer-accounts-is-now-a-theme-store-requirement) for new themes and theme updates, and said themes no longer need legacy customer account template files. New theme versions are being built without legacy accounts in mind.

> **Watch out:** if you are still on legacy accounts, you are running an unsupported feature on a theme ecosystem that is moving away from it. Upgrade on your schedule, in a quiet week, rather than on Shopify's schedule in a busy one.

## How do customer accounts reduce "where is my order" tickets?

Customer accounts reduce "where is my order" (WISMO) tickets by putting order status, tracking, returns and reorder in a place customers can reach without contacting you. Passwordless sign-in and year-long sessions remove the friction that made old accounts unused, and the order status page shows full details once the customer is signed in.

How big is that ticket category? Helpdesk vendor Gorgias reports that WISMO is "the most common question in ecommerce," at 18% of incoming requests on average according to [its own customer data](https://www.gorgias.com/blog/automate-wismo-requests). That is a vendor figure from its own platform, but it matches what any support inbox looks like the week after a sale.

Here is how each common ticket maps to a self-serve feature:

| Ticket the customer sends | Self-serve answer | Where it lives |
| --- | --- | --- |
| "Where is my order?" | Order status with live tracking and map for supported carriers | Order status page, customer account, Shop app |
| "I can't log in / reset my password" | No password: one-time email code, sessions up to 365 days | Customer accounts sign-in |
| "I need to return this" | Self-serve return request against your return rules | Order status page and account |
| "Can I cancel before it ships?" | Self-serve cancellation request | Order status page (per-market setting on Advanced and Plus) |
| "I moved, can you update my address?" | Customer edits saved addresses | Account profile |
| "Can I order the same thing again?" | Buy again button | Order status page and account |
| "How much store credit do I have?" | Store credit balance, spendable at checkout | Customer account |

### Why signing in matters for tracking

Customers do not need an account to see an order, and that is good. But Shopify's [order status page guide](https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages) explains the limits: the email link works for a limited time, after which customers sign in or enter their order number plus the email or phone used at checkout. Visitors who are not signed in see a limited view (items, total, discounts and status) without names, addresses, shipping method or tracking number. Turn on **Show login links** so customers can open the full details in one step. Shopify notes those login links do not appear on stores using legacy accounts.

> **Tip:** put a "Track your order" link in your store header or footer that goes straight to the account sign-in, and use the same link in your WhatsApp or email replies. Every customer who learns to check status themselves is a ticket you never get again.

The rest of the journey, from the Thank you page to delivery notifications and Shop tracking, is covered in our guide to the [post-purchase experience on Shopify](/blog/shopify-post-purchase-experience/).

## Self-serve returns: the second-biggest ticket saver

[Self-serve returns](https://help.shopify.com/en/manual/fulfillment/managing-orders/returns/self-serve-returns) let customers request a return from their order status page, including for items still in transit, without emailing you. Your return rules decide which items qualify, how long customers have and whether return shipping is free or paid. You review each request in Shopify admin, approve or decline it, send return labels and shipping instructions, and add exchange items when approving.

Two practical notes:

- **Write your return rules to match your policy page exactly.** If the product page promises "free 30-day returns" and the rules say 14 days with a fee, you have created a dispute, not saved a ticket.
- **Use the reasons.** Return reasons tell you what the product page failed to explain: fit, color, size, material.

> **From our audits:** delivery, returns and warranty was the second-largest group in our product page redesigns: 29 of 166 logged changes. The recurring issue was return and warranty answers buried in policy pages, or guarantees on the product page that did not match the refund policy. The redesigns are concepts built from each store's public product page, not client work.

Showing the return policy clearly where people decide to buy is part of building [trust signals that convert](/blog/ecommerce-trust-signals/).

## Customer accounts for B2B

If you sell wholesale on Shopify, this is not optional. Shopify's [B2B sign-in guide](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts) states "You must activate customer accounts to use Shopify B2B" and that legacy accounts cannot be used for B2B customers and orders. Per [Shopify B2B](https://help.shopify.com/en/manual/b2b), B2B is available on the Basic, Grow, Advanced and Plus plans (not Starter or Retail), with features depending on plan.

In their accounts, B2B buyers can:

- reorder by duplicating a past order,
- track orders,
- pick which company location they are ordering for, if they buy for several,
- access saved payment methods and pay invoices before they are due when orders use payment terms.

For a wholesale buyer who places the same order every month, "duplicate last order" replaces an email thread with your sales team.

## How to upgrade to customer accounts

Shopify's [upgrade guide](https://help.shopify.com/en/manual/customers/customer-accounts/upgrade) lays out the steps. In practice:

1. **List your legacy customizations.** Check the account templates in your theme editor and code: custom fields, loyalty widgets, wishlists, order tables. These do not transfer during the upgrade.
2. **Duplicate your checkout configuration** in Settings > Checkout so you can work on a copy.
3. **Replace each customization** with an app, an app block or an external link. Install apps first, then add their blocks in the checkout and accounts editor.
4. **Check branding** in the checkout and accounts editor: logo, colors, fonts.
5. **Optionally connect an accounts subdomain** (for example, account.yourstore.com) so sign-in stays on your brand.
6. **Confirm your sender email address**, because sign-in codes arrive by email and must not land in spam.
7. **Publish the configuration**, then preview and test each sign-in option.
8. **Click Upgrade** in the banner on Settings > Customer accounts. Shopify redirects legacy account URLs to the new accounts.
9. **Test as a customer:** sign in on mobile, open an order, start a return, tap Buy again, check out with saved details.

You can revert within 30 days. Custom sign-in or registration pages in your theme may need edits first, and Plus stores using Multipass keep that integration. Shopify notes that customer accounts are managed separately from your theme, so theme updates do not affect the account experience.

> **Tip:** if you sell in more than one market, test the account pages in each language and currency you use. Shopify's comparison lists Markets support as a customer accounts feature, and each market can have its own self-serve return and cancellation setting on Advanced and Plus plans.

## Customer accounts and conversion

Customer accounts are mainly a support and retention tool, but they touch conversion too: saved addresses are filled in at checkout, and returning customers stay signed in for up to a year. They do not fix a product page that leaves shoppers unsure about delivery time, sizing or returns; those questions are answered before the order or they come back as tickets after it. Our [Shopify product page CRO guide](/blog/shopify-product-page-cro/) shows where each answer belongs, and our [checkout abandonment guide](/blog/shopify-checkout-abandonment/) covers the steps between cart and payment.

## Bottom line

If you are on legacy accounts, upgrade: they are deprecated, unsupported, incompatible with B2B and missing the self-serve features that remove tickets. Then make the account easy to find, turn on login links on the order status page, write return rules that match your policy, and point every "where is my order" reply at self-serve tracking.

If you want a review of how your product page sets delivery and returns expectations before the order is placed, [email us](/contact/) with the URL.

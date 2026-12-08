---
title: "Shop Pay Agentic Checkout: What Is On by Default, and Should You Turn It Off?"
seoTitle: "Shop Pay Agentic Checkout: On by Default? What to Do (2026)"
description: "Shop Pay agentic checkout lets AI agents buy from your store in ChatGPT, Gemini, Copilot and Muse. See what is on by default, what breaks and how to opt out."
pubDate: 2026-12-08
cluster: ai-commerce
primaryKeyword: "shop pay agentic checkout"
keywords: ["agentic checkout shopify", "turn off agentic checkout", "shopify manage for me", "ai agent checkout", "shop pay ai agents", "webmcp checkout", "muse shop pay", "direct checkout shopify"]
answer: "Shop Pay agentic checkout is when an AI agent such as ChatGPT, Gemini, Copilot or Meta's Muse completes a purchase on your Shopify checkout, usually with the shopper paying by Shop Pay. For eligible stores the Agentic checkout setting is on by default. You can turn it off per channel in Sales channels > Agentic by switching to Manual."
takeaways:
  - "There is no single Shop Pay agentic checkout switch: the control is the Agentic checkout setting for each AI channel, and Shop Pay needs no separate activation for agents."
  - "Agentic checkout is on by default for eligible stores through the Manage for me setting."
  - "In agentic checkout many checkout apps do not load, client-side pixels do not fire, and subscription-only, bundle and customizable products are not supported in Copilot and Google."
  - "Turning agentic checkout off keeps discovery on; shoppers finish on your normal online store checkout."
  - "Turn it off per channel when your checkout depends on an app, a validation or a delivery method that agents skip."
faq:
  - q: "Does turning off Shop Pay stop AI agents from buying from my store?"
    a: "Not reliably, and it costs you a lot. Deactivating Shop Pay removes it for every customer, and Shopify warns that subscriptions created with Shop Pay will fail to bill. Agent purchases are controlled by the **Agentic checkout** setting per channel, and Shop's help center says agents can use one-time payment credentials at stores without Shop Pay."
  - q: "Who is responsible if an AI agent orders the wrong item?"
    a: "You still fulfill the order under your normal policies. Shop's help center says shoppers approve purchases (one by one, or in advance with spend permissions) and are responsible for what they approve, and that agents can show inaccurate details. Your return and refund policy applies as usual, so make sure it is clear and published."
  - q: "Do agentic checkout orders count as normal Shopify orders?"
    a: "Yes. They appear in your Shopify admin with channel or referrer attribution, such as ChatGPT or Meta, and you fulfill, refund and handle returns the same way. The AI channel receives the order details it needs, such as the customer's name, email, phone number and shipping address."
  - q: "Can I keep agentic checkout on for one AI channel and off for another?"
    a: "Yes. Switch **Manage for me** to **Manual** in Sales channels > Agentic, then open each channel and set **Agentic checkout** separately. For ChatGPT and Copilot, agentic checkout also needs **Shopify Catalog access** on. Meta has independent Catalog and checkout switches, and Google's checkout needs a linked Merchant Center account."
  - q: "What are spend permissions in Shop?"
    a: "Spend permissions let a shopper allow their AI agent to buy without asking each time, within limits they set in their Shop account: a weekly, monthly or total cap, an optional per-purchase cap, and which saved cards it may use. Purchases over the limits still need approval. Merchants do not configure them."
sources:
  - title: "Shopify agentic storefronts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts"
  - title: "Managing agentic storefronts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home"
  - title: "Selling on ChatGPT"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt"
  - title: "Selling on Google AI Mode and Gemini"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google"
  - title: "Selling on Microsoft Copilot"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/microsoft"
  - title: "Selling on Meta"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/meta"
  - title: "Data sharing and privacy for selling with agentic storefronts"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/data-privacy"
  - title: "Using Shop with personal AI agents"
    publisher: "Shop Help Center"
    url: "https://help.shop.app/en/shop/shopping/personal-agents"
  - title: "Deactivating Shop Pay"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/payments/shop-pay/deactivating-shop-pay"
  - title: "Exponential: Shopify's Fall '26 Edition"
    publisher: "Shopify"
    url: "https://www.shopify.com/news/fall-26-edition-merchant"
  - title: "Agentic/AI Checkout Bypassing Required Fee Apps"
    publisher: "Shopify Community"
    url: "https://community.shopify.com/t/agentic-ai-checkout-bypassing-required-fee-apps-platform-level-issue-with-no-merchant-solution/629454"
  - title: "Shopify opens checkout to browser-based AI agents"
    publisher: "TechCrunch"
    url: "https://techcrunch.com/2026/09/28/shopify-opens-checkout-to-browser-based-ai-agents/"
---

Shop Pay agentic checkout is what happens when an AI agent, not a person clicking through your store, places an order on your Shopify checkout and the shopper pays with Shop Pay. If your store is eligible, it is very likely already switched on. Shopify enrolled eligible stores by default, and through 2026 it added ChatGPT, Gemini, Copilot, Meta's Muse and browser-based agents to the list.

Our working title for this article was "Shop Pay agentic checkout is on by default", and that needs one correction. There is no single Shopify setting with that name. What is on by default is the **Agentic checkout** setting for each AI channel, under a master setting called **Manage for me**, and Shop Pay works inside agents without you activating anything. This article explains exactly what is on, what breaks, and when we would turn it off, as of December 2026.

## What is Shop Pay agentic checkout?

Shop Pay agentic checkout is an AI agent completing a purchase from your store on the shopper's behalf, through Shopify's agentic tools, with the shopper approving the payment, typically using Shop Pay. The order runs through your own Shopify Checkout, so your prices, taxes, shipping rates and policies apply.

It reaches your store through three routes:

1. **AI channels in agentic storefronts.** ChatGPT, Microsoft Copilot, Google AI Mode and Gemini, and Meta surfaces such as Muse can complete checkout using the Universal Commerce Protocol (UCP) or WebMCP when the **Agentic checkout** setting is on for that channel.
2. **Personal agents connected to Shop.** Shop's [help center](https://help.shop.app/en/shop/shopping/personal-agents) says the Shop skill works in agents that support MCP, including ChatGPT and Claude, and Shop Pay is available in Muse, Instinct, Claude Duet and Grok Bot. Shopify's [Fall '26 Edition](https://www.shopify.com/news/fall-26-edition-merchant) announced Shop Pay inside these agents, with the shopper in control and the card never shared with the agent.
3. **Browser agents.** [TechCrunch reported](https://techcrunch.com/2026/09/28/shopify-opens-checkout-to-browser-based-ai-agents/) on September 28, 2026 that Shopify added WebMCP checkout tools (get, update and complete checkout) so agents running in a shopper's browser can finish a purchase after the buyer authorizes it.

Shopify's [agentic storefronts overview](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts) puts the merchant side simply: you don't need to activate Shop Pay separately for AI agents.

## Is agentic checkout on by default?

Yes, for eligible stores. Shopify's [managing agentic storefronts page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home) says the default **Manage for me** setting gives channels access to your products, activates agentic checkout for the relevant channels, and auto-enrolls you in new agentic storefronts and new features.

Here is what that means per channel as of December 2026.

| Channel | Agentic checkout default | Who can use it | What also needs to be true |
| --- | --- | --- | --- |
| ChatGPT | On for eligible stores | Stores that sell to US customers | Shopify Catalog access on for ChatGPT |
| Microsoft Copilot | On for eligible stores | US customers only | Shopify Catalog access on for Copilot |
| Google AI Mode and Gemini | On once a Google Merchant Center account is linked (linking is early access); rolling out | US, Canada and Australia | Products in Merchant Center via the Google & YouTube channel or a feed |
| Meta (including Muse) | On for eligible stores | Australia, Canada, Japan, Mexico, Singapore, UK, US | Facebook and Instagram channel for shoppable ads |

Agentic checkout starts **off** if you have turned off Catalog access for ChatGPT, turned off **Automatically enable new channels**, or are on the Agentic plan. Linking a Merchant Center account turns Google's agentic checkout back on even if you had turned it off before, so check it again after linking.

## What changes when an AI agent checks out

The order is a normal Shopify order, but the checkout around it is stripped down. Shopify's [Copilot](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/microsoft) and [Google](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google) pages list the differences.

**Checkout apps.** Only checkout customizations that support blocking checkout, with blocking enabled, are eligible to load, and even those are not guaranteed. Shopify lists block types that may not appear, including:

- blocks that change the order (quantities, add-ons, upsells, surcharges or other added charges),
- loyalty and rewards,
- address autocomplete and client-side validation,
- consent collection for data use and marketing,
- chat or messaging,
- informational blocks such as trust badges, reviews or disclaimer text.

**Tracking.** Google Analytics and custom pixels do not fire. Only server-to-server checkout started and completed events do. On Meta, third-party pixels do not fire either. Your ad platforms will under-count these sales.

**Products and delivery.** Copilot and Google agentic checkout do not support subscription-only products (one-time purchase still works), product bundles, customizable products that use line item properties, or B2B-only products. Local delivery, pickup in store and pickup points are not offered. Only a subset of your accelerated checkout options is supported.

**Accounts.** You cannot require customers to sign in before checkout.

**Data.** Per Shopify's [data sharing page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/data-privacy), when an order is placed in an AI channel with agentic checkout, the channel has access to order details such as the customer's name, email, phone number and address. It does not get your order history or customer database.

**Disputes.** For ChatGPT's personal agent, dots, Shopify says that with Shopify Payments, any payment approval recorded at checkout is added to your response automatically for "fraudulent" and "unrecognized" chargebacks. Your normal return and refund policy applies.

> **Watch out:** In a [Shopify Community thread from May 2026](https://community.shopify.com/t/agentic-ai-checkout-bypassing-required-fee-apps-platform-level-issue-with-no-merchant-solution/629454), a merchant reported that orders from AI agents skipped the required fees their fee apps normally add. Replies suggested turning off agentic checkout or building fees into shipping rates. If an app adds a mandatory fee, collects required information or blocks certain addresses, test it before you rely on it.

## What turning agentic checkout off does (and does not do)

Turning off **Agentic checkout** for a channel stops AI agents from completing checkout through agentic tools such as UCP and WebMCP. Your products stay discoverable in that channel, and shoppers who want to buy finish on your full online store checkout instead, with all your apps, branding and payment methods.

What it does not do, per Shopify's ChatGPT and managing pages:

- **It does not hide you.** Discovery through Shopify Catalog continues. To stop that, turn off **Shopify Catalog access** for the channel (up to 7 days to take effect), and agents can still find you through web crawling.
- **It does not stop the Shop skill.** Purchases through the Shop skill are not affected. Shoppers using the Shop App for ChatGPT can still build a cart in chat but pay on your online store checkout.
- **It does not stop every agent.** Shopify notes an agent might still complete a purchase on your normal online store checkout, the way a person would.
- **It does not affect the Shop app.** Shop is a Shopify-owned channel managed in the Shop sales channel's **Selling method** settings.

Deactivating Shop Pay itself is the wrong tool for this. It removes Shop Pay for every customer on your store, and Shopify's [deactivation page](https://help.shopify.com/en/manual/payments/shop-pay/deactivating-shop-pay) warns that subscription payments created with Shop Pay will fail and eventually be cancelled. Shop's help center also says that for stores without Shop Pay, an agent can receive a one-time payment credential once the shopper approves the purchase.

## Should you turn Shop Pay agentic checkout off?

For most stores selling simple, in-stock products to eligible countries, we would leave it on. The shopper has already been sold by the agent, the order is yours, there are no channel fees as of December 2026, and the alternative is a hand-off to your checkout that can lose them. Turn it off per channel when something your business depends on does not survive the stripped-down checkout.

| Your situation | Our recommendation | Why |
| --- | --- | --- |
| Simple products, standard shipping, no required checkout apps | Keep it on | Nothing important is skipped |
| A checkout app adds a required fee, deposit, age check, gift message or custom field | Turn off for affected channels, or move the requirement before checkout | Those blocks may not load |
| You sell mostly subscriptions or bundles | Keep discovery on; checkout matters less | These products already fall back to your store |
| Local delivery or pickup is your main option | Consider turning it off | Those methods are not offered in agentic checkout |
| Ad platforms optimize on browser pixel purchases | Keep on, but report agentic sales from the Shopify admin | Pixels do not fire, so ad dashboards under-count |
| You need customers to log in first (members only, B2B) | Turn it off; B2B-only products are excluded anyway | Sign-in cannot be required |
| Regulated or restricted products | Check each channel's policy and your obligations first | Channel rules and local law vary |

Whatever you decide, fix the product page first. In agentic checkout the shopper never sees your product page's trust badges, delivery notes or return promises at the moment of payment; the agent relays what it read. That makes the accuracy of your product data and policies more important, not less. Our [Shopify product page optimization guide](/blog/shopify-product-page-cro/) covers what that data should say, and our [before and after redesigns](/case-studies/) show it on real public product pages.

## How to turn agentic checkout off for one channel

1. From your Shopify admin, go to **Sales channels > Agentic**.
2. In the **Channels** section, click the channel settings icon.
3. If it shows **Manage for me**, click it to switch to **Manual**.
4. Click the channel, for example **Microsoft Copilot**.
5. Turn off **Agentic checkout**.
6. Click **Save**.

To stop being enrolled in future channels and features, also turn off **Automatically enable new channels** while in Manual. Switching back to **Manage for me** later turns every agentic setting back on, including agentic checkout. For the bigger picture of what each channel reads and ranks, see our guide to [Shopify agentic storefronts](/blog/shopify-agentic-storefronts/).

## How to check agentic checkout is working

Once a month, open **Sales channels > Agentic** and review sales, orders, sessions and conversion per AI channel. Remember that sales there combine referral sales and agentic checkout sales, and that an in-chat purchase adds an order without an online store session. Then filter **Orders** by channel to read a few agentic orders end to end: address, shipping method, discounts, fees and notes. If anything your checkout normally adds is missing, that is your signal to change the setting for that channel.

## Notes for Australia, the UAE, Malaysia and the Philippines

> **For Australian stores:** Australian buyers are on the list for Meta's agentic checkout and for Google AI Mode and Gemini (rolling out). If your shoppers expect Afterpay or Zip, check which payment options appear in an agentic checkout before peak season, because Shopify says Copilot and Google support only a subset of the accelerated checkout options on your store.

As of December 2026, the UAE, Malaysia and the Philippines are not on any channel's agentic checkout buyer list. If you sell only locally, the setting has little effect today. If you ship to Singapore, the UK or the US, it already applies: a Malaysian store selling to Singapore, for example, falls under Meta's list. Because **Manage for me** auto-enrolls new channels, check the Agentic section whenever Shopify announces a new market.

## Bottom line

Shop Pay agentic checkout is on by default for eligible stores, under the name **Agentic checkout** and the **Manage for me** setting. Keep it on if your checkout is simple. Turn it off channel by channel if your business depends on checkout apps, delivery methods or sign-in that agents skip. Do not deactivate Shop Pay to control agents; it hurts every other customer.

If you want a second opinion on whether your product page and checkout are ready for agent shoppers, [email us](/contact/).

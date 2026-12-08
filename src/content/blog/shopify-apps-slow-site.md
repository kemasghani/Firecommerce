---
title: "Shopify Apps Slowing Down Your Site? How to Audit Your App Stack"
seoTitle: "Shopify Apps Slowing Down Your Site? Audit Them in 2026"
description: "Shopify apps slowing down your site? Find which ones cost the most with DevTools and Lighthouse, remove leftover code, and fix floating widgets. Read the audit."
pubDate: 2026-12-08
cluster: speed
primaryKeyword: "shopify apps slowing down site"
keywords: ["shopify app audit", "theme app extensions", "app embeds", "leftover app code", "third-party scripts", "chrome devtools coverage", "lighthouse third parties"]
answer: "Shopify apps slow a site when they add JavaScript that competes for the browser's main thread, block rendering, or inject widgets that shift the layout. Audit them by listing every app, embed and pixel, measuring each domain in Chrome DevTools and Lighthouse, blocking one at a time to see its cost, then removing or deferring the worst."
takeaways:
  - "Apps built as theme app extensions are removed with the app; scripts pasted into theme files often stay after you uninstall."
  - "As of December 2026, apps cannot create or update ScriptTags, and Shopify says ScriptTags stop running on storefronts on March 1, 2027."
  - "DevTools network request blocking lets you measure one app's real cost on your own product page before you remove it."
  - "On mobile product pages we often find several apps each adding a floating widget that covers the buy box."
  - "Keep at most one floating element on mobile; put reviews, payment messaging and trust content inline instead."
faq:
  - q: "Do disabled Shopify apps still slow down my store?"
    a: "It depends how the app loads. An app embed that you switch off in the theme editor stops loading. But code an app pasted into theme.liquid or a snippet keeps running whether the app is disabled or even uninstalled, until someone deletes it from the theme."
  - q: "How many apps is too many for a Shopify store?"
    a: "There is no safe number. One app with a heavy script on every page can cost more than five apps that only add an admin feature or a small app block. Count third-party scripts on your product page, not apps in your admin list."
  - q: "Will removing apps break my theme?"
    a: "It can if you delete theme code by hand. Always duplicate the live theme first, remove the app's snippet and the render tag that loads it in the duplicate, preview the product, cart and collection pages, then publish. Keep the old theme for a few weeks as a fallback."
  - q: "Does Shopify check that apps are fast?"
    a: "For apps with the Built for Shopify badge, yes: Shopify's requirements say the app must not reduce the storefront Lighthouse performance score by more than ten points, and must use theme app extensions rather than editing theme files. Apps without the badge are not held to that bar."
  - q: "Can I replace apps with native Shopify features?"
    a: "Often. Shopify's developer docs suggest rendering review ratings from standard metafields in Liquid instead of a script, for example. Product recommendations are built into most themes, and Shopify's own apps cover bundles and sign-up forms. Each app you replace removes a script from every page view."
sources:
  - title: "Online Store 2.0"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/os20"
  - title: "Script tag deprecation"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation"
  - title: "Built for Shopify requirements"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/apps/launch/built-for-shopify/requirements"
  - title: "Audit and remove third-party scripts"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts"
  - title: "Remove or optimize apps causing render-blocking issues"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/remove-render-blocking-apps"
  - title: "Reserve space for app-injected content"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected"
  - title: "Improving your online store performance"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance"
  - title: "Web performance reports"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard"
  - title: "Coverage: Find unused JavaScript and CSS"
    publisher: "Chrome for Developers"
    url: "https://developer.chrome.com/docs/devtools/coverage"
  - title: "Request conditions: Test your site by blocking or throttling network requests"
    publisher: "Chrome for Developers"
    url: "https://developer.chrome.com/docs/devtools/network-request-blocking"
  - title: "Reduce the impact of third-party code"
    publisher: "Chrome for Developers"
    url: "https://developer.chrome.com/docs/lighthouse/performance/third-party-summary"
  - title: "What's new in Lighthouse 13"
    publisher: "Chrome for Developers"
    url: "https://developer.chrome.com/blog/lighthouse-13-0"
---

If your store got slower and nobody touched the theme, look at your apps. Shopify apps slowing down a site is one of the most common speed problems on the product pages we audit, and it is rarely one bad app. It is a stack: a reviews widget, a chat bubble, a pop-up, a currency switcher, a loyalty launcher and three tracking tags, each reasonable on its own, all running on every page view.

This is the audit we use: how apps get into your store, how to measure each one on your own product page, how to remove them without leaving code behind, and what to do about the floating widgets that pile up on mobile.

## Why are Shopify apps slowing down my site?

Shopify apps slow down a site in three ways: their JavaScript competes for the browser's single main thread (hurting responsiveness, measured as INP), some load before the page can render (delaying the main image, measured as LCP), and many inject widgets after load that push content around (layout shift, measured as CLS). Leftover code from uninstalled apps keeps causing all three.

Shopify's own theme docs describe it as death by a thousand cuts: a pixel here, an app there, a feature nobody uses anymore whose code still runs. They call auditing and removing third-party scripts "the highest-impact optimization for improving responsiveness" in the [third-party script guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts). If the Core Web Vitals terms are new, start with our plain-English [Core Web Vitals for Shopify guide](/blog/core-web-vitals-shopify/).

## How do apps get into your Shopify theme?

Not all apps load the same way, and the way an app loads decides whether it cleans up after itself. Before you audit, know the four routes.

| How the app loads | Where you see it | Removed when you uninstall? | What to check |
| --- | --- | --- | --- |
| Theme app extension: app block | Theme editor, inside a section (for example, the product info column) | Yes | Is the block still placed on templates where it adds nothing? |
| Theme app extension: app embed | Theme editor > App embeds | Yes | Embeds switched on for apps you no longer use |
| ScriptTag (older API) | Not visible in the theme; loads from the app's servers | Being retired (see below) | Script domains in the Network panel with no matching app |
| Code pasted into theme files | `layout/theme.liquid`, `snippets/`, section files | No, it stays until someone deletes it | `<script>` tags, `{% render %}` tags and snippets named after apps |

Shopify's [Online Store 2.0 documentation](https://shopify.dev/docs/storefronts/themes/os20) is clear on theme app extensions: "When an app is uninstalled by a merchant, the app code is removed with it." The [Built for Shopify requirements](https://shopify.dev/docs/apps/launch/built-for-shopify/requirements) push in the same direction: badge apps must use theme app extensions, should not add, remove or edit a merchant's theme files, and must not reduce the storefront Lighthouse performance score by more than ten points.

Older apps worked differently. Many asked you, or their support team, to paste code into `theme.liquid`, and that code does not leave with the app. Shopify's [help center](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance) says it plainly: uninstalling an app "doesn't automatically remove its code from your theme."

> **Watch out:** ScriptTags are on their way out. As of December 2026, Shopify's [script tag deprecation page](https://shopify.dev/docs/apps/build/online-store/script-tag-deprecation) says apps cannot create or update a script tag after October 1, 2026, and script tags will stop running on storefronts on March 1, 2027. If an app you rely on still loads through a ScriptTag, ask the developer now when their theme app extension version ships, or that feature will silently disappear.

## The app audit, step by step

Run this on your best-selling product page on mobile, because that is the page where apps cost you sales.

### Step 1: Make the inventory

Write down everything that can add code to the storefront:

1. **Installed apps** in Shopify admin > Apps. Mark each one: does it show anything to shoppers or run on the storefront?
2. **App embeds** in the theme editor (Online Store > Themes > Customize > App embeds). Note which are switched on.
3. **App blocks** placed on your product template.
4. **Pixels** in Settings > Customer events (app pixels and custom pixels).
5. **Theme code**: search `layout/theme.liquid` for `<script`, and list the files in `snippets/` whose names match an app, including apps you no longer have.
6. **Tag manager tags**, if you run one. Each tag is another script.

The usual suspects, per Shopify's own list: A/B testing tools, chat widgets, review apps, email capture pop-ups, social embeds and marketing pixels.

### Step 2: See what actually loads on the product page

Open the product page in Chrome, open DevTools, and use three views:

- **Network panel.** Reload with the cache disabled and filter by JS. Sort by domain and write down every domain that is not your store or Shopify's CDN. Next to each, note the app it belongs to. Unknown domains are your leftover-code leads.
- **Coverage panel.** Open it from the Command Menu ("Show Coverage"), reload, and read used versus unused bytes per file, as described in [Chrome's Coverage docs](https://developer.chrome.com/docs/devtools/coverage). A script that is 90% unused on the product page is a candidate for conditional loading. Shopify's guide adds a useful caution: check the home, collection and product pages before calling a script unused.
- **Lighthouse.** Run a mobile test and open the third-party section. Lighthouse's [third-party audit](https://developer.chrome.com/docs/lighthouse/performance/third-party-summary) flags pages where third-party code blocks the main thread for 250 ms or more. In [Lighthouse 13](https://developer.chrome.com/blog/lighthouse-13-0), released October 2025, this moved into the "third parties" insight. The Treemap view shows the same scripts sized by bytes.

### Step 3: Measure one app's real cost

Before you argue about an app, measure it. Chrome's [network request blocking](https://developer.chrome.com/docs/devtools/network-request-blocking) lets you load your own page as if the app did not exist:

1. In the Network panel, right-click one of the app's requests and choose to block its domain.
2. Reload and run Lighthouse again, or record a load in the Performance panel and compare scripting time grouped by URL (the Bottom-Up tab).
3. Note the difference in requests, transfer size, blocking time and LCP.
4. Check what broke. If blocking the app also hides your price or your Add to cart button, that is a finding too: core content should never depend on a third-party script.

Repeat for your five heaviest domains. You now have a cost per app, measured on your page, which makes the keep-or-remove conversation with your marketing team much shorter.

### Step 4: Decide keep, change or remove

| What you found | Decision |
| --- | --- |
| App not used, or duplicated by another app or a native feature | Uninstall and clean up its code |
| App used, but only on one template (size chart, product options) | Keep, but load it only on that template |
| App used rarely by shoppers (chat, full review gallery) | Keep, but load it on tap with a lightweight facade |
| App loads before the page renders | Ask the developer for a deferred or app-embed version; replace it if they cannot |
| Tracking tag for a finished campaign | Delete it from the tag manager |
| Feature that Liquid can render (review stars from metafields) | Replace the script with theme code |

Shopify's [render-blocking app guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/remove-render-blocking-apps) sets a useful line: apps that block rendering for 500 ms or more, are unused, duplicated, or have a native alternative should go first.

### Step 5: Remove apps without leaving code behind

1. **Duplicate your live theme** and work in the copy.
2. **Uninstall the app** in Shopify admin.
3. **Search the duplicate theme** for the app's name and domain: `theme.liquid`, `snippets/`, `sections/` and `templates/`.
4. **Delete the app's snippet and the `{% render %}` or `{% include %}` tag that loads it.** Shopify's guide confirms that any snippet from an uninstalled app can be deleted along with the tag that renders it.
5. **Preview** the product, collection, cart and home pages, on mobile and desktop.
6. **Check the page source** of the published theme for the app's domain. If it is gone, so is the cost.
7. **Ask the app developer** for removal instructions if you are unsure; Shopify's help center suggests the same.

### Step 6: Watch the field data

Lab tests tell you what changed on one simulated visit. Real visitors tell you whether it mattered. Shopify's [Web performance reports](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard) mark events such as app installs and theme updates directly on the charts, so you can line up each removal with LCP, INP and CLS over the following weeks. Make that a habit for installs too: every new app should earn its place in the report.

## The floating widget problem on mobile

On the mobile product pages we audit, one pattern repeats: several apps each add their own floating element. A chat bubble bottom right, a rewards launcher bottom left, a reviews tab on the side, a pop-up after a few seconds, a cookie banner along the bottom, sometimes a currency or language switcher too.

Each one makes sense to the team that installed it. Together they:

- **Cover the buy box.** Floating buttons often sit exactly where a sticky Add to cart bar lives on a 390 px wide screen.
- **Cost INP.** Every launcher is a script listening for scrolls and taps.
- **Shift the layout.** Late-loading badges and banners push content as the shopper reads.
- **Compete for the LCP image.** Pop-ups and launchers that load early compete with the first product photo for bandwidth.

> **From our audits:** across our product page redesigns we logged 166 changes, and 12 of them fall in the mobile layout and clutter group, the category that covers overlays and floating widgets getting in the way of the product, price and buy button. The redesigns are concepts built from each store's public product page, not client work.

Our rule for mobile product pages:

1. **One floating element at most**, and it should be the sticky Add to cart bar.
2. **Chat loads on tap.** Show a small link or button in the page ("Questions? Chat with us") that loads the chat script only when tapped.
3. **Reviews go inline,** a rating line under the title and the full reviews lower on the page, not in a floating tab.
4. **Payment and shipping messages go next to the price,** inside an app block with reserved space, as Shopify's guide on [reserving space for app content](https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected) shows.
5. **Cookie banners use fixed positioning** so they cover rather than push content, and stay small.

> **Tip:** stores selling in several of our markets often stack installment widgets: Tabby and Tamara in the UAE, Afterpay and Zip in Australia, Atome in Malaysia and the Philippines. Show only the provider that applies to the shopper's market, inline under the price, and check in the Network panel that the other providers' scripts are not loading too.

## What a lighter app stack is worth

In our lab tests (Lighthouse mobile, same run, live page against our rebuilt page), the mobile Lighthouse performance score averaged **54 on the live product pages and 100 on our rebuilds**, with the main image on screen in **4.9 s against 1.2 s**. Our rebuilds carry far fewer third-party scripts than the live pages, which is a large part of that gap. They are lab results on concept pages, not real-user or sales data, and a live store will always need some apps. The point is that most of the weight is optional. You can compare each before and after in our [case studies](/case-studies/), and see the rest of the speed fixes in our list of [Shopify page speed fixes ranked by impact](/blog/shopify-page-speed/).

## Bottom line

Apps are not the enemy; unmanaged apps are. Make an inventory, measure each app's cost on your own product page with request blocking, remove what does not earn its place, delete the code it leaves behind, and keep the mobile buy box free of floating clutter. Then repeat the audit every quarter, and before every new install.

If you want us to run this audit on your product page as part of a [product page CRO review](/blog/shopify-product-page-cro/), [email us](/contact/) with the URL.

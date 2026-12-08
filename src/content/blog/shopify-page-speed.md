---
title: "Shopify Page Speed: 15 Fixes Ranked by Impact vs Effort"
seoTitle: "Shopify Page Speed: 15 Fixes Ranked by Impact (2026)"
description: "Shopify page speed fixes ranked by impact vs effort: the LCP image, image_tag widths, app scripts, fonts and tags, with checked Liquid code. Start here."
pubDate: 2026-12-08
cluster: speed
primaryKeyword: "shopify page speed"
keywords: ["speed up shopify store", "shopify speed optimization", "image_tag fetchpriority", "lazy loading shopify", "shopify app scripts", "shopify fonts performance", "largest contentful paint"]
answer: "The biggest Shopify page speed wins are: load the first product image eagerly with fetchpriority high, serve right-sized images through image_url and image_tag, remove apps and leftover app code you no longer use, defer or delay the scripts you keep, and cut fonts and tracking tags. Most need no theme rebuild."
takeaways:
  - "Fix the first product image before anything else: it is usually the LCP element on mobile product pages."
  - "Shopify's own developer docs call auditing and removing third-party scripts the highest-impact optimization for responsiveness."
  - "Uninstalling an app does not always remove its code from your theme, so check theme.liquid and snippets after every uninstall."
  - "Shopify already handles CDN, compression and modern image formats, so ignore scanner advice about those."
  - "In our lab tests, rebuilt product pages averaged a mobile Lighthouse score of 100 against 54 for the live pages."
faq:
  - q: "What is a good page speed for a Shopify store?"
    a: "Aim for the Core Web Vitals thresholds on mobile at the 75th percentile of real visits: LCP at 2.5 s or less, INP at 200 ms or less and CLS at 0.1 or less. A Lighthouse score is a useful lab check, but real-visitor data in Shopify's Web performance reports is what to track."
  - q: "Do speed optimizer apps make Shopify faster?"
    a: "Some do real work, such as compressing uploads. Others game tests: Shopify's developer docs describe apps that detect Lighthouse and serve it a stripped page. If your PageSpeed lab score jumps but field data in Shopify admin does not move, the app is improving the test, not the store."
  - q: "Does the number of products slow down a Shopify store?"
    a: "Catalog size alone rarely matters for a product page. What matters is how much each page renders: long collection pages without pagination, mega menus with hundreds of links, and Liquid loops over large arrays all add work. Shopify recommends paginating large collections."
  - q: "Should I switch themes to improve Shopify page speed?"
    a: "Only after the cheap fixes. A modern Online Store 2.0 theme such as Horizon gives you a faster baseline, but if you move the same apps and tags across, most of the weight moves with them. Audit apps and images first, then decide."
  - q: "Is Shopify slow compared to other platforms?"
    a: "The platform is rarely the bottleneck. Shopify serves assets through its CDN with compression already on. Most slow Shopify pages are slow because of what is added on top: oversized images, many app scripts, tag managers and decorative sections."
sources:
  - title: "Performance best practices for Shopify themes"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance"
  - title: "Mark the LCP image with fetchpriority=high"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/set-fetchpriority-high-on-lcp-image"
  - title: "Use Liquid filter chains instead of manual URL construction"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-filter-chains"
  - title: "Liquid filters: image_tag"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/api/liquid/filters/image_tag"
  - title: "Audit and remove third-party scripts"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts"
  - title: "Remove or optimize apps causing render-blocking issues"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/remove-render-blocking-apps"
  - title: "Self-host web fonts on Shopify CDN"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/self-host-web-fonts"
  - title: "Eliminate font loading delays with system fonts"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-system-fonts"
  - title: "Reserve space for app-injected content"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected"
  - title: "Identify and remove fake performance apps"
    publisher: "Shopify.dev"
    url: "https://shopify.dev/docs/storefronts/themes/best-practices/performance/fake-performance-apps"
  - title: "Improving your online store performance"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance"
  - title: "Pixels and customer events"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/promoting-marketing/pixels"
---

Shopify page speed is mostly decided by what sits on top of Shopify, not by Shopify itself. The platform already serves your files from a CDN with compression and modern image formats. What slows a product page down is the first image, the apps, the tags and the fonts that your theme and your team have added over the years.

Below are 15 fixes ranked by impact against effort, so you can start with the changes that move real numbers this week. The Liquid code is short, uses the current `image_url` and `image_tag` filters, and was validated against Shopify's theme checker.

## How do you check Shopify page speed before fixing anything?

Check Shopify page speed with real visitor data first, then a lab test. Open Shopify admin's Web performance reports for LCP, INP and CLS by page type, then run PageSpeed Insights on your best-selling product page to see the LCP element, blocking scripts and third-party code. Fix the worst metric on your highest-traffic template first.

Our guide to [Core Web Vitals for Shopify](/blog/core-web-vitals-shopify/) explains what each metric means and why lab and field numbers disagree. For this article, the short version: LCP is loading, INP is responsiveness, CLS is layout jumps. Every fix below names the metric it helps.

## The 15 fixes, ranked by impact vs effort

Impact is how much the fix usually moves Core Web Vitals on a product page. Effort assumes a merchant with access to the theme code editor or a developer for a few hours.

| # | Fix | Impact | Effort | Main metric |
| --- | --- | --- | --- | --- |
| 1 | Load the first product image eagerly with `fetchpriority: 'high'` | High | Low | LCP |
| 2 | Serve right-sized images with `image_url` + `image_tag` `widths` and `sizes` | High | Low | LCP |
| 3 | Uninstall apps you do not use and delete their leftover code | High | Low | LCP, INP |
| 4 | Remove or defer render-blocking app scripts in `theme.liquid` | High | Medium | LCP, INP |
| 5 | Audit the tag manager and marketing pixels; delete duplicates | High | Medium | INP |
| 6 | Take the LCP image out of sliders, fade-ins and CSS backgrounds | High | Medium | LCP |
| 7 | Lazy-load images below the first screen (and only those) | Medium | Low | LCP |
| 8 | Reserve space for app blocks such as reviews and payment messaging | Medium | Low | CLS |
| 9 | Cut font files, use `font-display: swap`, preload one font at most | Medium | Low | LCP, CLS |
| 10 | Load chat, reviews and pop-ups on interaction (a facade) | Medium | Medium | INP |
| 11 | Load app scripts only on templates that use them | Medium | Medium | INP |
| 12 | Remove A/B test anti-flicker snippets when no test is running | Medium | Low | LCP |
| 13 | Remove heavy sections: autoplay video, social feeds, extra carousels | Medium | Low | LCP, INP |
| 14 | Use `preconnect` and `preload` sparingly, for one or two critical resources | Low | Low | LCP |
| 15 | Move to a maintained Online Store 2.0 theme if yours is outdated | High | High | All |

And one thing not to do: install an app that promises a perfect score overnight. Shopify's developer docs describe [fake performance apps](https://shopify.dev/docs/storefronts/themes/best-practices/performance/fake-performance-apps) that detect Lighthouse and serve it a stripped-down page, so the lab score rises while shoppers get the same slow store, sometimes with extra obfuscated JavaScript on top.

## Fixes 1, 2 and 7: the first product image

The first product image is the highest-impact fix because on a phone it is usually the Largest Contentful Paint element. Load it eagerly with high fetch priority, request only the width the screen needs, and lazy-load every image after it. These three changes take one Liquid edit.

Shopify's guidance is explicit: never lazy-load the LCP image and [set `fetchpriority` high on it](https://shopify.dev/docs/storefronts/themes/best-practices/performance/set-fetchpriority-high-on-lcp-image), on one image per page only. The [`image_tag` filter](https://shopify.dev/docs/api/liquid/filters/image_tag) builds the `srcset`, width and height for you, and Shopify serves WebP or AVIF when the browser supports it, according to its [filter chain guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-filter-chains).

Here is the pattern for a product gallery, where the first image is the one shoppers see first:

```liquid
{%- assign images = product.media | where: 'media_type', 'image' -%}
{%- for media in images -%}
  {%- if forloop.first -%}
    {{ media | image_url: width: 1200 | image_tag:
      loading: 'eager',
      fetchpriority: 'high',
      widths: '400, 600, 800, 1000, 1200',
      sizes: '(min-width: 990px) 50vw, 100vw'
    }}
  {%- else -%}
    {{ media | image_url: width: 1200 | image_tag:
      loading: 'lazy',
      widths: '400, 600, 800, 1000, 1200',
      sizes: '(min-width: 990px) 50vw, 100vw'
    }}
  {%- endif -%}
{%- endfor -%}
```

Three things to check when you adapt it:

- **`sizes` must match your layout.** If the gallery takes half the screen on desktop and the full width on mobile, the values above fit. If your gallery is narrower, lower them, or the browser downloads more pixels than it shows.
- **Only one image gets high priority.** If your product section is not the first section on the template (for example, a large banner sits above it), the banner is the LCP element instead. Shopify's docs show a `section.index` pattern for that case.
- **`image_tag` already lazy-loads images in sections further down the page** when you do not set `loading`. The explicit values above make the gallery behavior predictable.

`image_tag` also accepts `preload: true`, which sends a preload hint for the image in the response headers. Shopify advises using it sparingly, for above-the-fold images only.

> **From our audits:** a slow first product image on mobile is one of the most common problems on the product pages we audit. In our lab tests (Lighthouse mobile, same run, live page against our rebuilt page), the main image came on screen in **4.9 s on average on the live pages and 1.2 s on our rebuilds**. Lab results, not real-user data, but most of that gap is image delivery and competing scripts.

## Fixes 3, 4 and 5: app scripts and third-party tags

Third-party code is where most Shopify stores lose responsiveness. Shopify's own theme docs call auditing and removing unused apps, pixels and scripts "the highest-impact optimization for improving responsiveness" in their [third-party script guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/audit-remove-third-party-scripts). Every script competes for the browser's single main thread, which is what INP measures.

The work, in order:

1. **List every third-party origin.** Run Lighthouse, open the Treemap, and note each domain and its size. Then open DevTools Coverage on a product page to see how much of each file actually runs.
2. **Ask who still needs each one.** Duplicates are common: two analytics tools, two review apps, a pop-up app plus a pop-up built into the email platform.
3. **Uninstall what is unused, then clean up.** Shopify's help center warns that uninstalling an app "doesn't automatically remove its code from your theme." Check `layout/theme.liquid` and the `snippets/` folder, and search the page source for the app's domain.
4. **Defer the rest.** Shopify's [render-blocking app guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/remove-render-blocking-apps) recommends removing apps that block rendering for 500 ms or more, then deferring, loading on interaction or replacing with native features.

For tracking, prefer app pixels managed in Shopify's [Pixels and customer events](https://help.shopify.com/en/manual/promoting-marketing/pixels) settings over tags pasted into `theme.liquid`. And clean out the tag manager: old campaign pixels rarely get removed after the campaign ends.

The full audit method, including how to measure one app's cost with DevTools request blocking, is in our guide on [how Shopify apps slow your store and how to audit them](/blog/shopify-apps-slow-site/).

## Fix 6: do not hide the LCP image

Sliders that fade in the first slide, "reveal on scroll" animations and hero images set as CSS `background-image` all delay the moment the browser can paint the main image. Shopify's theme guidance says not to hide the LCP image behind animations and not to use CSS backgrounds for LCP content. On a product page this usually means: show the first product photo as a plain `<img>` from the first paint, and let the gallery controls load afterwards.

## Fixes 8 and 10: widgets that jump and widgets that wait

App blocks for star ratings, payment messaging and trust badges often render after the page, pushing the price and buy button down. Shopify recommends [reserving space for app-injected content](https://shopify.dev/docs/storefronts/themes/best-practices/performance/reserve-space-app-injected) with a `min-height` on the app block wrapper inside the product info column. Measure the widget's real height in DevTools and use that value, with a larger value on mobile if the widget wraps.

For chat, full review widgets and pop-ups, use a facade: a lightweight button or placeholder that loads the real script only when someone taps it. Shopify's render-blocking guide shows this pattern for a chat widget. Most shoppers never open chat, so most shoppers should never download it.

## Fix 9: fonts

Every font file is a request that can delay text or shift layout when it swaps in. Shopify's [font guidance](https://shopify.dev/docs/storefronts/themes/best-practices/performance/self-host-web-fonts) recommends WOFF2, `font-display: swap`, few files (it flags more than 6 font files as a performance issue) and serving fonts from Shopify's CDN rather than external font services.

If your theme uses fonts from Shopify's font library through theme settings, this is the pattern Shopify documents for `layout/theme.liquid`:

```liquid
{%- assign body_font = settings.type_body_font -%}
{%- unless body_font.system? -%}
  {{ body_font | font_url | preload_tag: as: 'font', type: 'font/woff2' }}
{%- endunless -%}
{% style %}
  {{ body_font | font_face: font_display: 'swap' }}
{% endstyle %}
```

The `system?` check matters: if the merchant picks a system font, `font_url` returns an empty string and an unguarded preload would emit a dead tag. Do not pass `crossorigin` to `preload_tag`; Shopify's docs note it adds that attribute itself for fonts. Preload one font (usually the body font), not every weight. The [system fonts guide](https://shopify.dev/docs/storefronts/themes/best-practices/performance/use-system-fonts) also explains that placing these tags above `content_for_header` lets the browser fetch them earlier.

> **For UAE stores:** if you sell in Arabic with a right-to-left layout, you may load a second font family for Arabic text. Load only the weights you actually use in each language, and check that the Arabic font renders close to the size of its fallback so text does not jump when it swaps.

## Fixes 11 to 14: smaller wins that add up

- **Template-only scripts (11).** A size chart app needs to run on product pages, not on your blog. Shopify's third-party script guide shows wrapping such code in a `template.name == 'product'` check.
- **Anti-flicker snippets (12).** A/B testing tools often hide the page until the test script loads. When no test is live, Shopify recommends removing the snippet, because it delays the first paint for nothing.
- **Heavy sections (13).** Shopify's [help center](https://help.shopify.com/en/manual/online-store/web-performance/improving-web-performance) names videos, carousels and social media feeds as features that affect performance, and advises against stacking many sections on one template. An Instagram feed at the bottom of a product page is rarely worth its scripts.
- **Resource hints (14).** Use `preconnect` only for critical third-party origins and `preload` for one or two late-discovered resources. Overuse competes with the browser's own prioritization.

Not on this list: adding a CDN, enabling compression or "minifying server responses." Shopify's help center says many recommendations from third-party scanners are already implemented by Shopify or do not apply to Shopify stores.

## Fix 15: when is a new theme worth it?

A theme change is worth it when your theme is a vintage (pre Online Store 2.0) theme that apps can only extend by editing code, or when the theme itself ships heavy JavaScript you cannot remove. Shopify's help center recommends Horizon and Online Store 2.0 themes. It is the most expensive fix on the list, so do it after fixes 1 to 14 have shown you what the theme, rather than the apps, is costing you.

## How much faster can a Shopify product page get?

In our lab tests across our product page redesigns (Lighthouse mobile, same lab run, live page against our rebuilt page), the **mobile Lighthouse performance score averaged 54 on the live pages and 100 on our rebuilds**, and the main image appeared in **4.9 s against 1.2 s**.

Read those numbers honestly. They are lab results on concept pages we built from each store's public product page, not client work and not real-user data. Our rebuilds load only what the product page needs; a live store also runs its analytics, its apps and its checkout integrations. Treat the gap as the size of the opportunity on a typical product page, not as a promise, and never as a sales result. What speed does and does not do for conversion is covered in [page speed vs conversion rate](/blog/page-speed-conversion-rate/). You can see each before and after, with its lab numbers, in our [case studies](/case-studies/).

## Bottom line

Start with the first product image, then the apps, then the tags, then fonts. Those four areas cover most of the Shopify page speed you can win without a rebuild, and most of them are hours of work, not weeks. Measure with real visitor data in Shopify admin before and four weeks after each change, so you know which fix actually moved the numbers.

Speed is one part of a product page that sells; our [Shopify product page CRO guide](/blog/shopify-product-page-cro/) covers the rest. If you want a second pair of eyes on your product page, [email us](/contact/) with the URL.

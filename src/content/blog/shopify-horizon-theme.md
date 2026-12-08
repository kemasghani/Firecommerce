---
title: "Shopify Horizon Theme Deep Dive: Use It, Customize It or Build Your Own?"
seoTitle: "Shopify Horizon Theme 2026: Build On It or Customize It?"
description: "The Shopify Horizon theme explained: theme blocks, the 10 free Horizon themes, AI-generated blocks, Canvas, and when to customize or fork it. Read on."
pubDate: 2026-12-08
cluster: development
primaryKeyword: "shopify horizon theme"
keywords: ["horizon theme blocks", "shopify ai block generation", "shopify sidekick theme editor", "shopify canvas", "horizon themes collection", "shopify skeleton theme", "free shopify themes"]
answer: "Horizon is Shopify's free flagship theme, launched with the Summer '25 Edition and built on theme blocks, which merchants can nest and rearrange in the theme editor. Most stores should use a Horizon theme as-is or customize it lightly; forking its code makes sense only when you need behavior the blocks cannot give you."
takeaways:
  - "Horizon and its sister themes (10 in the Theme Store's Horizon collection) are free and built by Shopify."
  - "Everything in Horizon is a theme block, which is why Sidekick can generate new blocks for it."
  - "AI-generated blocks are real Liquid files you own: test them for speed and accessibility before publishing."
  - "Keep custom code in new block files, not edits to Horizon's own files, so theme updates still apply cleanly."
  - "Themes derived from Horizon cannot be sold on the Theme Store; Skeleton is the approved base for that."
faq:
  - q: "Is the Shopify Horizon theme free?"
    a: "Yes. Horizon and every theme in the Theme Store's Horizon collection are listed as free and designed by Shopify. You still pay for your Shopify plan and any apps you add. Because Shopify maintains Horizon, it receives updates through the Theme Store like any other listed theme."
  - q: "Should I switch from Dawn to Horizon?"
    a: "Switch when you are ready to rebuild your templates, not mid-season. Horizon's block structure is different, so settings and sections from Dawn do not map one to one. Set it up as an unpublished theme, rebuild your top product and collection templates, check app blocks, then compare speed and conversion before publishing."
  - q: "Can I use AI-generated blocks on a theme that is not Horizon?"
    a: "Yes, on supported themes. Shopify's December 2025 changelog says block generation works with every Theme Store theme, and the Help Center says vintage themes are not supported and paid themes must be purchased first, not on trial. A section only accepts generated blocks if its schema accepts theme blocks."
  - q: "Does Canvas replace the theme editor?"
    a: "Not yet. Shopify announced Canvas on October 1, 2026 as a separate design surface where Sidekick edits the whole store, and said it is not replacing the existing editor yet. The Help Center warns that a theme created or edited in Canvas opens only in Canvas, so test it on a duplicate theme."
  - q: "Can a developer build a client theme on top of Horizon's code?"
    a: "Yes. Shopify publishes Horizon's source on GitHub and documents how to pull upstream changes into a fork. The restriction is the Theme Store: themes based on or derived from Horizon cannot be submitted there. For a theme you plan to sell, start from the Skeleton theme instead."
sources:
  - title: "Shopify Editions Summer '25: Horizon"
    publisher: "Shopify"
    url: "https://www.shopify.com/editions/summer2025"
  - title: "Horizon theme"
    publisher: "Shopify Theme Store"
    url: "https://themes.shopify.com/themes/horizon/presets/horizon"
  - title: "Horizon themes collection"
    publisher: "Shopify Theme Store"
    url: "https://themes.shopify.com/collections/horizon-themes"
  - title: "Shopify/horizon"
    publisher: "Shopify (GitHub)"
    url: "https://github.com/Shopify/horizon"
  - title: "Automatically generating theme blocks in the theme editor"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/sidekick/generate-blocks"
  - title: "AI-generated theme blocks"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/architecture/blocks/ai-generated-theme-blocks"
  - title: "AI block generation for all Theme Store themes"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/ai-block-generation-for-all-theme-store-themes"
  - title: "Winter '26 Edition: merchant highlights"
    publisher: "Shopify"
    url: "https://www.shopify.com/news/winter-26-edition-merchant"
  - title: "Introducing Canvas"
    publisher: "Shopify"
    url: "https://www.shopify.com/news/introducing-canvas"
  - title: "Customizing themes"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/generate-blocks"
  - title: "Updating your theme"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes"
  - title: "Theme Store requirements"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/store/requirements"
---

The Shopify Horizon theme is Shopify's free flagship theme and the base of a whole family of free themes. It arrived with the Summer '25 Edition as Shopify's new design foundation for themes. Since then, Shopify has added AI block generation, Sidekick editing in the theme editor and, in October 2026, a separate design surface called Canvas.

This deep dive covers what Horizon actually is, how its theme blocks work, what the AI features do and do not do, and the decision most brands face: use Horizon as it comes, customize it, fork its code, or build something custom. Everything here was checked against Shopify's own pages as of December 2026.

## What is the Shopify Horizon theme?

Horizon is a free Online Store theme designed by Shopify and built entirely on theme blocks. Shopify introduced it in the [Summer '25 Edition](https://www.shopify.com/editions/summer2025), describing it as "harnessing the power of theme blocks for total flexibility". On the Theme Store, [Horizon](https://themes.shopify.com/themes/horizon/presets/horizon) shows version 4.5.0, last updated November 10, 2026.

The public [Horizon repository](https://github.com/Shopify/horizon) states the design rules behind it: it is server-rendered with Liquid, it uses current browser features with progressive enhancement instead of polyfills, and functionality "defaults to no" until it meets a quality bar. In plain terms: fewer features than a large premium theme, built to be lean.

The Theme Store listing includes the features most brands need on a product page: color swatches, size chart, product badges, back-in-stock alerts, pre-order, quick buy, a slide-out cart, image zoom and shipping or delivery information.

## Which themes are in the Horizon family?

The Theme Store's [Horizon collection](https://themes.shopify.com/collections/horizon-themes), described as "a new collection of free themes by Shopify", lists 10 themes as of December 2026. The Summer '25 Edition presented them as variants of the same foundation, each named Horizon plus a theme name (for example, Horizon: Ritual).

| Theme | Price |
| --- | --- |
| Horizon | Free |
| Atelier | Free |
| Dwell | Free |
| Fabric | Free |
| Heritage | Free |
| Pitch | Free |
| Ritual | Free |
| Savor | Free |
| Tinker | Free |
| Vessel | Free |

Pick the one whose default product page is closest to what you sell, because that is the template you will spend the most time on. Do not pick on the home page demo.

## How do theme blocks work in Horizon?

A theme block is a Liquid file in the theme's `blocks/` folder that any section can reuse, instead of a block that only exists inside one section. Theme blocks can contain other blocks, so a merchant can build a group, put text and a button inside it, and drag the whole group around the theme editor.

Horizon leans on this heavily. In the public repository, the `blocks/` folder held 95 files when we checked in December 2026. Product titles, prices, variant pickers, buy buttons and text are all separate blocks that you can reorder on the product page.

For a developer, the key line is in each section's schema: a section that lists `@theme` accepts any theme block, and one that lists `@app` accepts app blocks. Our [Shopify theme development guide](/blog/shopify-theme-development/) shows the code.

## What are AI-generated blocks, and should you use them?

AI-generated blocks are theme blocks that Sidekick writes from a plain-language description. According to Shopify's [Help Center](https://help.shopify.com/en/manual/online-store/themes/customizing-themes/theme-editor/sidekick/generate-blocks), the generated Liquid file is added to the theme's `blocks` folder and then appears in the block picker like any other block.

The rules, as of December 2026:

- **Who can generate:** the store owner, organization owner, administrators, and staff with a role that includes the Edit Code permission.
- **Which themes:** all Theme Store themes since the [December 10, 2025 changelog](https://changelog.shopify.com/posts/ai-block-generation-for-all-theme-store-themes), not only Horizon. Paid themes must be purchased first (trial copies do not support it), and vintage themes are excluded.
- **Which plans:** Basic, Growth, Advanced and Plus (and free trials), not Starter.
- **Prompts:** at least five words.
- **Support:** Shopify Support and third-party developers do not support customizing or troubleshooting the generated code.

Shopify is also direct about quality: the Help Center says AI-generated code can contain errors or fall short of accessibility or performance practices, so you should test it. We agree. Treat a generated block like code from a new freelancer: read it, check it on a phone, run Lighthouse, and keep it if it earns its place.

> **Tip:** AI blocks are best for small, self-contained content: a delivery promise, a size note, a comparison table. On the product pages we audit, the most common gaps are exactly that kind of content (shipping and returns answers, size help, free-shipping thresholds), so this feature can close real gaps without a developer.

### What about Sidekick editing and Canvas?

With the [Winter '26 Edition](https://www.shopify.com/news/winter-26-edition-merchant) (December 2025), Shopify added Sidekick to the theme editor: "you can now click on anything in the theme editor" and describe the change. Then on October 1, 2026, Shopify announced [Canvas](https://www.shopify.com/news/introducing-canvas), a separate design surface that lays out every page of the store and lets Sidekick build or change the theme. Shopify said Canvas "is not replacing the existing editor yet", and that it was rolling out to merchants.

One limit matters more than the rest: the Help Center says a theme you create or edit in Canvas "opens only in Canvas", and you can't edit it in the theme editor. Try Canvas on a duplicate theme, not on your live one.

## Is Horizon fast?

Horizon is built for speed (server-rendered Liquid, progressive enhancement), but we have not measured it ourselves, and no theme stays fast once you add heavy images and a stack of app scripts. The Theme Store's floor for any listed theme is an average Lighthouse performance score of 60 and accessibility of 90 across home, collection and product pages ([Theme Store requirements](https://shopify.dev/docs/storefronts/themes/store/requirements)). That is a minimum with demo content, not a promise for your store.

What we can share is what slows product pages down in practice. Across our audits, the recurring speed problems were a slow first product image on mobile and several apps each injecting a floating widget. In our lab tests (Lighthouse, mobile), the main image appeared after 4.9 s on the live pages on average versus 1.2 s on our rebuilt concept pages. Those rebuilds are static pages, not Horizon, so they show the gap that images and scripts create, not a Horizon benchmark. For the fixes, see [Shopify page speed: 15 fixes ranked by impact](/blog/shopify-page-speed/).

## Build on Horizon, customize it, or go custom?

There are four realistic paths, and most stores belong in the first two.

| Path | What it means | Good for | Watch out for |
| --- | --- | --- | --- |
| Use as-is | Pick a Horizon theme, configure blocks, add AI blocks where needed | Most small and mid-size brands | Generated blocks need testing; avoid piling on apps |
| Customize lightly | Add your own block files and small CSS changes in the admin or via Git | Brands with a few unique needs (size finder, bundles, delivery dates) | Edits to Horizon's own files can conflict with updates |
| Fork the code | Clone Horizon from GitHub, pull upstream changes into your repo | Agencies and in-house teams with a developer | You own merges; not eligible for the Theme Store |
| Build custom | Start from Skeleton or a blank theme | Unusual catalogs, heavy design systems, Theme Store sellers | Highest cost; you own every future platform change |

If you are weighing the last row, read [custom Shopify theme vs premium theme](/blog/custom-shopify-theme-vs-premium-theme/) first.

## How to customize Horizon without losing updates

Shopify's [update rules](https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes) shape how you should customize. Theme settings, section and block settings, templates and app embed settings are copied to the updated version. Code edits are carried over only if they do not conflict with the update; otherwise the theme card says "code edits could not be included" and you redo them by hand.

So the practical rules are:

1. **Duplicate before you edit**, and keep the original as a fallback.
2. **Add, do not modify.** Put new behavior in new files in `blocks/` (and `snippets/`), and leave Horizon's own files alone where you can. The Help Center notes that AI-generated blocks are self-contained for the same reason: you can still update the theme.
3. **Keep CSS changes small and scoped** to your own blocks.
4. **If you fork from GitHub**, add Shopify's repository as an `upstream` remote, as the Horizon README describes, and merge updates on a schedule instead of letting them pile up.
5. **Re-check the product page after every update**, with apps installed, on a phone.

> **For UAE stores:** Horizon's Theme Store listing names translations for English, French, Italian, German and Spanish. If you sell in Arabic, check right-to-left layout and your translations on the product page and cart yourself before publishing. Also confirm that the product section accepts app blocks, because BNPL messaging from Tabby or Tamara is usually placed as an app block near the price.

## Bottom line

Horizon is a good default for most Shopify brands in 2026: free, maintained by Shopify, and flexible enough that a merchant can rebuild a product page with blocks instead of a developer. Use it as-is or customize it with your own blocks, test anything Sidekick generates, and fork it only if you have a developer who will own the merges. The theme is rarely what decides conversion; what the product page says and shows is. Our [Shopify product page CRO guide](/blog/shopify-product-page-cro/) covers that, and if you want us to look at your Horizon product page, [get in touch](/contact/).

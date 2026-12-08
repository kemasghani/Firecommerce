---
title: "Shopify Theme Development in 2026: A Modern Workflow with CLI, Git and CI"
seoTitle: "Shopify Theme Development 2026: CLI, Git and CI Workflow"
description: "Shopify theme development in 2026: local dev with Shopify CLI, GitHub sync, environments, Theme Check and Lighthouse CI on every pull request. See the setup."
pubDate: 2026-12-08
cluster: development
primaryKeyword: "shopify theme development"
keywords: ["shopify cli", "shopify theme dev", "theme check", "shopify github integration", "lighthouse ci shopify", "theme blocks", "app blocks", "shopify.theme.toml"]
answer: "Modern Shopify theme development runs on Shopify CLI: preview locally with shopify theme dev, keep the code in a GitHub repo that syncs to the store, store target stores in shopify.theme.toml, lint with Theme Check, and gate pull requests with Theme Check and Lighthouse CI before anything reaches the live theme."
takeaways:
  - "Shopify CLI covers the whole loop: theme init, theme dev, theme check, theme push and theme publish."
  - "The GitHub integration syncs both ways and cannot be switched off, so treat a connected branch as production."
  - "Run Theme Check and Lighthouse CI on every pull request; the Lighthouse action's default performance floor is only 0.6, so raise it."
  - "Build product pages from theme blocks and accept @app blocks so merchants and apps do not need code edits."
  - "Speed regressions usually come from images and app scripts, so test a real product page, not the home page."
faq:
  - q: "Do I still need Theme Kit for Shopify theme development?"
    a: "Shopify's current theme docs build the whole workflow around Shopify CLI: local preview, linting, pushing, pulling and publishing. Commands such as theme push only run in a folder that matches the standard theme structure (assets, blocks, config, layout, locales, sections, snippets, templates), so start from that structure."
  - q: "Can I edit a theme in the theme editor and in code at the same time?"
    a: "Yes, with care. With the GitHub integration, editor changes are committed back to the connected branch. Locally, **shopify theme dev --theme-editor-sync** pulls editor changes into your files. Pull or merge before you push, because the code editor overwrites without warning."
  - q: "Is Liquid still worth learning in 2026?"
    a: "Yes. Every Online Store theme, including Horizon, is server-rendered Liquid, and new features such as theme blocks, AI-generated blocks and Sidekick edits all work on top of Liquid files. Headless builds with Hydrogen are the exception, and they cost far more to run."
  - q: "How do I keep store passwords out of my theme repository?"
    a: "Do not commit a shopify.theme.toml that contains a Theme Access password. Keep the file out of Git, or keep only store and theme IDs in it and pass the password with the --password flag or the SHOPIFY_CLI_THEME_TOKEN environment variable, filled from an encrypted CI secret."
  - q: "What Lighthouse score should a Shopify theme pass?"
    a: "The Theme Store asks for an average Lighthouse performance score of at least 60 and accessibility of at least 90 across home, collection and product pages. That is a floor for a theme with demo content. For your own store, set the bar on your best-selling product page and raise it as you fix things."
sources:
  - title: "Shopify CLI theme commands"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/shopify-cli/theme"
  - title: "theme dev"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/shopify-cli/theme/theme-dev"
  - title: "theme push"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/api/shopify-cli/theme/theme-push"
  - title: "Shopify GitHub integration for themes"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/tools/github"
  - title: "Theme Check configuration"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration"
  - title: "Shopify CLI environments"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/tools/cli/environments"
  - title: "Theme blocks"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/architecture/blocks/theme-blocks"
  - title: "shopify/theme-check-action"
    publisher: "Shopify (GitHub)"
    url: "https://github.com/Shopify/theme-check-action"
  - title: "shopify/lighthouse-ci-action"
    publisher: "Shopify (GitHub)"
    url: "https://github.com/Shopify/lighthouse-ci-action"
  - title: "Theme Store requirements"
    publisher: "Shopify"
    url: "https://shopify.dev/docs/storefronts/themes/store/requirements"
---

Shopify theme development in 2026 looks a lot like ordinary web development: you write code locally, review it in pull requests, test it automatically and ship it from Git. The difference is that the runtime is Shopify's, so every tool in the chain has to talk to a store. This guide sets out the workflow we recommend, with the exact Shopify CLI commands, the GitHub sync rules, and a CI setup that runs Theme Check and Lighthouse on every pull request.

We look at Shopify themes from the product page outward, because that is where most of our audit findings live. So alongside the tooling, we point out where a workflow catches (or misses) the problems we keep finding on live product pages.

## What is Shopify theme development?

Shopify theme development is building or changing the code that renders an Online Store: Liquid templates, JSON templates, sections, blocks, snippets, CSS, JavaScript and locale files. Merchants then arrange and configure that code in the theme editor without touching it.

A modern theme (often called Online Store 2.0) has a fixed folder structure: `assets`, `blocks`, `config`, `layout`, `locales`, `sections`, `snippets` and `templates`. Shopify CLI's theme commands expect that structure, and the GitHub integration only connects branches that match it.

## What you need before you start

You need four things:

- **A development store** to build against (free through a Shopify Partner account), plus access to the real store you will deploy to.
- **Node.js and Shopify CLI.** Install the CLI globally with `npm install -g @shopify/cli@latest`, then check it with `shopify version`. Run `shopify upgrade` when a command seems to be missing.
- **Git and a GitHub account**, so the theme lives in a repository from day one.
- **An editor with the Shopify Liquid extension**, which bundles Theme Check and the Liquid language server so errors show while you type.

## The modern workflow at a glance

| Stage | Tool | Command or setting |
| --- | --- | --- |
| Start a theme | Shopify CLI | `shopify theme init` (clones Skeleton by default) or `shopify theme pull` |
| Develop locally | Shopify CLI | `shopify theme dev --store your-store` |
| Version control | GitHub integration | Connect a branch from Online Store > Themes > Add theme |
| Target stores | Environments | `shopify.theme.toml` at the project root |
| Lint | Theme Check | `shopify theme check` and `.theme-check.yml` |
| Gate pull requests | GitHub Actions | `shopify/theme-check-action@v2`, `shopify/lighthouse-ci-action@v1` |
| Preview and ship | Shopify CLI | `shopify theme push --unpublished`, `shopify theme publish` |

## Step 1: Choose your starting point

You have three sensible starting points, and the choice shapes everything after it:

1. **Shopify's Skeleton theme.** `shopify theme init` clones the [Skeleton theme](https://shopify.dev/docs/api/shopify-cli/theme) by default. It is a minimal base meant for building your own theme, and it is the only approved base for Theme Store submissions.
2. **Horizon.** Shopify publishes Horizon's source on GitHub, so you can clone it with `shopify theme init --clone-url https://github.com/Shopify/horizon.git` and pull upstream changes later. We compare that route with customizing it in the admin in our [Shopify Horizon theme deep dive](/blog/shopify-horizon-theme/).
3. **Your current live theme.** For most stores, the job is improving an existing theme, not starting over. Run `shopify theme pull` into an empty folder, commit it, and you have a baseline.

If you are still deciding whether to build at all, read [custom Shopify theme vs premium theme](/blog/custom-shopify-theme-vs-premium-theme/) first. A full rebuild is rarely the cheapest way to fix a product page.

## Step 2: Develop locally with shopify theme dev

`shopify theme dev` uploads your local files to a development theme on the store and serves a preview on `http://127.0.0.1:9292`. Edits hot reload by default. The flags worth knowing, all from the [theme dev reference](https://shopify.dev/docs/api/shopify-cli/theme/theme-dev):

- `--store` (`-s`): the store to preview against.
- `--theme-editor-sync`: pulls changes a merchant makes in the theme editor back into your local JSON files. Pair it with `--reconciliation-strategy` (`keep-local`, `keep-remote` or `abort`) when files conflict.
- `--live-reload`: `hot-reload` (default), `full-page` or `off`.
- `--store-password`: for a password-protected storefront.
- `--only` and `--ignore`: limit which files hot reload.
- `--open`: opens the preview in your browser.

```bash
shopify theme dev --store your-store --theme-editor-sync --open
```

> **Tip:** Test on a real product page with real apps installed, not the home page. On the product pages we audit, the slow parts are usually the main product image and app widgets, and neither shows up on a clean home page preview.

## Step 3: Put the theme in Git and connect GitHub

The [Shopify GitHub integration](https://shopify.dev/docs/storefronts/themes/tools/github) links a branch to a theme in your theme library. You connect it from **Online Store > Themes > Add theme > Connect from GitHub**, then pick the organization, repository and branch. Commits to the branch update the theme, and edits made in the theme editor, code editor or by theme apps are committed back to the branch.

Four rules from Shopify's documentation that catch teams out:

- **Sync is always on.** Shopify says it "can't be disabled": every change to a connected theme becomes a commit.
- **Edits are batched.** Saves within about 10 seconds become one commit, credited to whoever saved last.
- **The code editor does not warn about conflicts.** It overwrites the GitHub version. The theme editor does warn.
- **Branches must be buildless.** Only branches that match the standard theme folder structure connect, so if you compile CSS or JavaScript, commit the built output to the connected branch.

A setup that works well: `main` connected to the live theme, a `staging` branch connected to an unpublished theme for review, and short-lived feature branches that merge into `staging` through pull requests.

## Step 4: Use environments for stores and themes

Environments save you from typing `--store` and `--theme` on every command. Create `shopify.theme.toml` at the project root and define one block per target, as described in Shopify's [environments guide](https://shopify.dev/docs/storefronts/themes/tools/cli/environments):

```toml
[environments.staging]
store = "your-store"
theme = "123456789012"
ignore = ["config/settings_data.json"]

[environments.production]
store = "your-store"
live = true
allow-live = true
```

Then run `shopify theme push -e staging`. You can pass several `--environment` flags at once to `check`, `push`, `pull`, `list`, `publish`, `rename`, `share`, `info` and `delete`, which is handy when one theme serves several stores (for example, separate stores for the UAE and Australia).

> **Watch out:** Shopify's example puts a Theme Access password in this file. Do not commit it. Keep secrets in your CI's encrypted secrets and pass them with `--password`.

Ignoring `config/settings_data.json` on push is a habit worth keeping. That file holds the merchant's theme editor settings, and pushing your local copy over the live one wipes their changes.

## Step 5: Run Theme Check locally and in CI

Theme Check is Shopify's linter for Liquid and JSON. Run `shopify theme check` locally, or generate a config with `shopify theme check --init`. The config file is `.theme-check.yml` at the theme root, and it can extend `theme-check:recommended`, `theme-check:all` or `theme-check:theme-app-extension` ([configuration docs](https://shopify.dev/docs/storefronts/themes/tools/theme-check/configuration)).

```yaml
extends: theme-check:recommended
ignore:
  - 'node_modules/**'
```

Useful flags: `--fail-level` sets the minimum severity that fails the run (`crash`, `error`, `suggestion`, `style`, `warning` or `info`, default `error`), `--output json` gives machine-readable results, and `--auto-correct` fixes what it can. `shopify theme push --strict` refuses to push when Theme Check reports errors, which is a cheap safety net even without CI.

## Step 6: Gate pull requests with Theme Check and Lighthouse CI

Shopify maintains two GitHub Actions for themes. [theme-check-action](https://github.com/Shopify/theme-check-action) runs Theme Check and annotates the pull request. [lighthouse-ci-action](https://github.com/Shopify/lighthouse-ci-action) uploads the theme to a store and runs Lighthouse, including a product page and a collection page you choose, failing the check when scores fall below your thresholds.

```yaml
# .github/workflows/theme-ci.yml
name: Theme CI
on: [pull_request]
jobs:
  theme-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: shopify/theme-check-action@v2
        with:
          theme_root: '.'
          token: ${{ github.token }}
          base: main
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: shopify/lighthouse-ci-action@v1
        with:
          store: ${{ secrets.SHOP_STORE }}
          client_id: ${{ secrets.SHOP_CLIENT_ID }}
          client_secret: ${{ secrets.SHOP_CLIENT_SECRET }}
          product_handle: your-best-seller
          lhci_github_token: ${{ secrets.LHCI_GITHUB_TOKEN }}
          lhci_min_score_performance: 0.8
          lhci_min_score_accessibility: 0.9
```

Three details matter here:

- **Authentication changed in 2026.** The action's README says that as of January 1, 2026, Shopify no longer allows creating new custom apps in the admin. For new setups, create an app in the Dev Dashboard with the `read_products` and `write_themes` scopes and use its client ID and secret. Existing custom apps can keep using `access_token`.
- **Raise the default floor.** `lhci_min_score_performance` defaults to 0.6. That matches the Theme Store's minimum average of 60, which is a floor for demo content, not a target for a real store.
- **Point it at your best seller.** `product_handle` defaults to the first product. Set it to the product page that earns the most, and use `pull_theme` so Lighthouse runs with your live settings and JSON templates instead of theme defaults.

Lighthouse in CI is a lab test, and it will not see every app script your live store loads. Treat it as a regression alarm, and use field data for the real picture. Our guide to [Core Web Vitals for Shopify](/blog/core-web-vitals-shopify/) explains how to read both.

## Step 7: Push, preview and publish safely

`shopify theme push` uploads local files to a theme ([flag reference](https://shopify.dev/docs/api/shopify-cli/theme/theme-push)). The flags that keep you out of trouble:

- `--unpublished` (`-u`) creates a new unpublished theme, which gives you a permanent preview link to share.
- `--theme` (`-t`) targets a theme by ID or name; `--development` (`-d`) targets your development theme.
- `--allow-live` (`-a`) is required to push to the live theme in non-interactive runs. Make that deliberate, not a default.
- `--nodelete` (`-n`) keeps remote files that do not exist locally.
- `--json` returns theme details for scripts and CI.
- `--publish` (`-p`) publishes after upload. We prefer a separate `shopify theme publish` step after someone has clicked through the preview.

```bash
shopify theme push --unpublished --theme "PDP redesign review" --json
```

## Build with theme blocks and app blocks

Theme blocks are Liquid files in the `blocks/` folder that any section can reuse, as opposed to section blocks that live inside one section's schema. They can nest other blocks, and Shopify's [theme blocks docs](https://shopify.dev/docs/storefronts/themes/architecture/blocks/theme-blocks) describe them as "defined at the theme level". App blocks are blocks that apps ship through theme app extensions, so merchants can place an app's UI without editing code.

A section opts in to both by listing `@theme` and `@app` in its schema and rendering children with `content_for`:

```liquid
<div class="product-extras">
  {% content_for "blocks" %}
</div>

{% schema %}
{
  "name": "Product extras",
  "blocks": [{ "type": "@theme" }, { "type": "@app" }],
  "presets": [{ "name": "Product extras" }]
}
{% endschema %}
```

And a minimal theme block a merchant can drop into it:

```liquid
<p class="delivery-note" {{ block.shopify_attributes }}>
  {{ block.settings.text }}
</p>

{% schema %}
{
  "name": "Delivery note",
  "settings": [
    {
      "type": "inline_richtext",
      "id": "text",
      "label": "Text",
      "default": "Free returns within 30 days"
    }
  ],
  "presets": [{ "name": "Delivery note" }]
}
{% endschema %}
```

Accepting `@theme` also matters for Sidekick: Shopify's docs say a section can only take AI-generated blocks if it accepts theme blocks. And the Theme Store requires `@app` support in the main product section, which is a good rule for any theme, because review, BNPL and delivery-date apps all want to sit near the buy button.

## What a theme workflow should catch on product pages

Tooling only helps if it checks the things that cost sales. These are the patterns we keep seeing when we audit live Shopify product pages, and where each one belongs in the workflow:

| Pattern we see in audits | Where to catch it |
| --- | --- |
| First product image slow on mobile | Lighthouse CI on a real `product_handle`; check the main image is not lazy-loaded |
| Several apps injecting floating widgets on mobile | Preview with apps installed; review app embeds before each release |
| Sizes or variants hidden, sold-out states unclear | Review the variant picker block on a product with sold-out variants |
| Shipping, returns or warranty answers only in policy pages | A delivery and returns block beside the buy button, editable by the merchant |
| Free-shipping threshold not shown near the price | A theme block or app block in the buy box, driven by a setting |

> **From our audits:** across the 166 changes in our product page redesigns, 29 were about delivery, returns and warranty, and 22 about sizes, variants and stock. Most of those are content and block placement problems that a block-based theme lets a merchant fix without a developer.

Speed is the one area where code really matters. In our lab tests (Lighthouse, mobile), the main product image took 4.9 s to appear on the live pages on average and 1.2 s on our rebuilt concept pages, and the mobile performance score went from 54 to 100. Our rebuilds are static concept pages, not Shopify themes with apps attached, so treat those numbers as what is possible, not as what a theme will get. For the fixes in order of payoff, see [Shopify page speed: 15 fixes ranked by impact](/blog/shopify-page-speed/), and for what a product page should contain, our [Shopify product page CRO guide](/blog/shopify-product-page-cro/).

## Bottom line

A good Shopify theme development workflow in 2026 is short: Skeleton, Horizon or your current theme in Git, `shopify theme dev` for local work, environments for targets, Theme Check and Lighthouse CI on every pull request, and deliberate pushes to the live theme. Build the product page from theme blocks and app blocks so the merchant can fix content without you. If the store still relies on Scripts, plan the [move to Shopify Functions](/blog/shopify-scripts-to-functions/) alongside the theme work, and before anyone proposes a rebuild, read our honest comparisons of [Hydrogen vs Liquid](/blog/shopify-hydrogen-vs-liquid/) and of [migrating Shopify to WordPress](/blog/shopify-to-wordpress-migration/). If you want a second pair of eyes on what that product page should say and show, [send us the URL](/contact/) and we will review it.

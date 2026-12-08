---
title: "Shopify Search and Filter: The Most Underrated Customer Experience Upgrade"
seoTitle: "Shopify Search and Filter: 2026 Setup and Fix Guide"
description: "Shopify search and filter, set up properly: Search & Discovery filters from metafields, mobile search, synonyms status and zero-result fixes. Read the guide."
pubDate: 2026-12-08
cluster: customer-experience
primaryKeyword: "shopify search and filter"
keywords: ["shopify search and discovery", "shopify filters", "metafield filters", "predictive search", "semantic search", "search synonyms", "zero results page", "mobile site search", "baymard search", "collection filters"]
answer: "Good Shopify search and filtering starts with the free Search & Discovery app: build filters from product options and metafields, check the searches-with-no-results report every week, fix the product data behind failed queries, and keep mobile search visible with short suggestions. Search is only as good as your product titles, types, tags and metafields."
takeaways:
  - "Baymard rates 56% of leading sites as failing to adequately support search needs, and mobile is worse than desktop."
  - "Search & Discovery is free and supports up to 25 filters, built from options, metafields and standard attributes, but collections over 5,000 products show no filters."
  - "As of December 2026, Shopify's search help describes built-in semantic understanding, and merchants report the Synonyms tool showing as retired; check your own admin."
  - "The 'searches with no results' and 'searches with no clicks' reports are the cheapest to-do list in your store."
  - "Filters only work if variant and metafield data are consistent, so clean product data comes before any search app."
faq:
  - q: "Is the Shopify Search & Discovery app free?"
    a: "Yes. Shopify lists the Search & Discovery app as free in the Shopify App Store. It adds filter management, product boosts, product recommendations and search and recommendation reports on top of the search that comes with every online store."
  - q: "Why are my Shopify filters not showing?"
    a: "The most common reasons are that your theme does not support storefront filtering, the collection has more than 5,000 products, or the filter source has no values on the products in that collection. Check theme support under Content > Menus, as Shopify suggests, and make sure the metafield or option is actually filled in on those products."
  - q: "Can Shopify search find products by SKU?"
    a: "Test it rather than assume. Search a handful of real SKUs and barcodes on your live store, in the search page and in predictive search. If trade or repeat customers search by code and some do not match, put the code in a field search reads, such as the description or a tag, and recheck the searches-with-no-results report."
  - q: "Do I need a third-party search app for Shopify?"
    a: "Not at first. Most stores get further by fixing product data and setting up Search & Discovery filters properly. Consider a third-party app when you need things the native tools do not offer, such as merchandising rules per query, very large catalogs above the filter limits, or advanced analytics, and test its effect on page speed."
  - q: "How many filters should a Shopify collection page have?"
    a: "As many as shoppers actually use to narrow down, which is usually fewer than you can create. Start with availability, price, size or the main variant option, and one or two attributes that define your category (material, occasion, compatibility). Remove filters that get no use, and order values by how often they are chosen."
sources:
  - title: "On-Site Search UX Research"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research/ecommerce-search"
  - title: "Ecommerce Search UX 2026: 8 Search 'Query Types' UX Best Practices (56% of Sites Have Issues)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research-articles/ecommerce-search-query-types"
  - title: "Search UX: 5 Proven Strategies for Improving 'No Results' Pages"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research-articles/no-results-page"
  - title: "9 UX Best Practice Design Patterns for Autocomplete Suggestions (Only 19% Get Everything Right)"
    publisher: "Baymard Institute"
    url: "https://baymard.com/research-articles/autocomplete-design"
  - title: "Adding filters with Shopify Search & Discovery"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/search-and-discovery/filters"
  - title: "Modifying search with Shopify Search & Discovery"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/manual/online-store/search-and-discovery/search"
  - title: "Predictive search"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/storefront-search/predictive-search"
  - title: "Storefront search"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/storefront-search"
  - title: "Shopify Search & Discovery reports and analytics"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/search-and-discovery/analytics"
  - title: "Shopify Search & Discovery"
    publisher: "Shopify App Store"
    url: "https://apps.shopify.com/search-and-discovery"
  - title: "Semantic Search now supports more languages"
    publisher: "Shopify Changelog"
    url: "https://changelog.shopify.com/posts/semantic-search-now-supports-more-languages"
  - title: "Shopify Bundles"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/products/bundles/shopify-bundles"
  - title: "Search & Discovery Synonyms retired (community thread)"
    publisher: "Shopify Community"
    url: "https://community.shopify.com/t/686891"
---

Shopify search and filter settings are rarely anyone's project. The theme ships with a search icon, collections get whatever filters the theme shows by default, and nobody checks what shoppers type. Yet a shopper who searches is telling you exactly what they want, and a shopper who filters is halfway to choosing. When either one fails, they leave without ever seeing a product page.

This guide covers what Shopify gives you natively as of December 2026, how to build filters that match how people shop, how to make search work on a phone, and a weekly routine for fixing searches that return nothing.

## Why does Shopify search and filter setup matter so much?

Because most stores get it wrong, and the shoppers who use it are usually ready to buy. Baymard Institute's benchmark rates [56% of leading sites and apps as failing to adequately support search needs](https://baymard.com/research/ecommerce-search), and finds mobile worse than desktop: 58% of mobile sites have "mediocre" or worse search UX, against 46% of desktop sites.

Search is also where your product data gets tested in public. If your titles say "maxi dress" and the shopper types "long dress", or your product type says "boot" and they type "thigh highs", the gap shows up as an empty page.

## What kinds of searches fail most often?

Baymard groups searches into eight query types and measures how many sites struggle with each. The table pairs [Baymard's 2026 figures](https://baymard.com/research-articles/ecommerce-search-query-types) with what you can do about each type on Shopify.

| Query type | Example | Sites with issues | Shopify fix |
| --- | --- | --- | --- |
| Exact | A product name or model | 12% | Clean titles; add alternate names to the description |
| Product type | "linen pants" | 20% | Consistent product types and categories |
| Feature | "black boots size 8" | 39% | Filters for color, size and price; values in options and metafields |
| Use case | "wedding guest dress" | 43% | An occasion or use metafield, used as a filter and in descriptions |
| Compatibility | "strap for 40mm watch" | 44% | Compatibility metafields; mention compatible models in text |
| Abbreviation and symbol | "18k", "mm" | 54% | Write both forms in product data ("18k" and "18 karat") |
| Symptom | "granola without nuts" | 37% | Clear ingredient and benefit content; buying guides |
| Non-product | "returns", "shipping" | 66% | Include pages in search results; name pages plainly |

The pattern: most failures are not engine failures, they are data failures. A search engine can only match what your products say about themselves.

## What does Shopify's native search do in 2026?

Every Shopify online store includes storefront search with predictive search and typo tolerance, and Shopify describes it as AI-powered. On top of that, the free Search & Discovery app adds filters, product boosts, recommendations and search reports. Most stores never need more than these two layers if the product data is clean.

What the native layer covers, per Shopify's help center as of December 2026:

- **Typo tolerance.** [Misspellings are matched](https://help.shopify.com/en/manual/online-store/storefront-search) to words that closely resemble them.
- **Predictive search.** Suggestions appear as the shopper types: [query suggestions, products and collections](https://help.shopify.com/en/manual/online-store/storefront-search/predictive-search), up to 10 results in total. Your theme must support it, and it is not available in every language.
- **Semantic understanding.** Shopify's search help says [semantic understanding is included in online store search](https://help.shopify.com/manual/online-store/search-and-discovery/search) and draws on product titles, descriptions, product types, categories and tags, but not images. In 2024 Shopify announced that semantic search [works across multiple languages](https://changelog.shopify.com/posts/semantic-search-now-supports-more-languages).
- **Result types.** You can choose whether search returns products only, or pages and blog posts too. New stores request only products by default.
- **Out-of-stock handling.** Sold-out products can be shown, hidden or placed last (last is the default).

### Product boosts

A product boost pushes a chosen product up the results for specific search terms. Shopify allows up to 10 search terms per boost, applies boosts only to products available for sale, and advises boosting a small number of products per term so other relevant products are not pushed down. Use boosts for clear intent ("gift card", your best seller's common nickname), not to force a product into every query.

### What happened to synonyms?

Synonym groups told Shopify search that two terms mean the same thing ("sneakers" and "trainers"). As of December 2026, the status is unclear. The [Search & Discovery App Store listing](https://apps.shopify.com/search-and-discovery) still mentions synonym groups, but Shopify's help page on modifying search no longer documents them and describes semantic understanding instead. Merchants in a [Shopify Community thread](https://community.shopify.com/t/686891) report Synonyms showing as "retired" since around mid-September 2026, with no official changelog post that we could find.

What to do: check whether Synonyms still appears in your Search & Discovery app. If it does not, put the alternative terms where semantic search reads them: in product descriptions, product types, categories and tags. Then check the no-results report (below) to confirm the alternative terms now return products.

## How do you set up filters in Shopify Search & Discovery?

You create filters in the free Search & Discovery app, choosing a source for each (availability, price, product type, vendor, tags, category, product options or metafields), then rename and group values for shoppers. Your theme must support storefront filtering for them to appear. Shopify allows [up to 25 filters per store](https://help.shopify.com/en/manual/online-store/search-and-discovery/filters).

Limits worth knowing before you plan your catalog:

- Collections with more than 5,000 products do not display filters.
- Search results with more than 100,000 products do not display filters, and filter counts on search pages are based on the first 1,000 results.
- A filter shows up to 100 values on the storefront.
- Each source can be used only once per store.
- Products created with the Shopify Bundles app [do not appear under option filters](https://help.shopify.com/en/manual/products/bundles/shopify-bundles).

### Building filters from metafields

A metafield is a custom field on a product or variant, such as "occasion", "material" or "compatible with". Metafield filters let shoppers narrow by attributes your product options do not cover, which is exactly where Baymard finds use-case and compatibility searches failing.

A practical setup:

1. **Pick attributes shoppers choose by.** Look at your top search terms and customer questions, not your internal categories.
2. **Create the metafield definition** with a supported type. Shopify's filters support single line text (single or list), decimal, integer, true or false, and metaobject references (single or list).
3. **Prefer a list of fixed values** (for example a metaobject per occasion) over free text, so "Wedding guest", "wedding-guest" and "Weddings" do not become three filter values.
4. **Fill the values on every product** in the collections where the filter will show. A filter that works on half the catalog quietly hides the other half.
5. **Add the filter in Search & Discovery**, give it a shopper-friendly label, and group near-duplicate values (Shopify's example groups Onyx, Ebony and Midnight under "Black").

### Filters depend on clean variant data

Size and color filters come from product options, so they are only as reliable as your variant setup. Sizes, variants and stock made up 22 of the 166 changes in our product page redesigns: sizes buried in dropdowns, sold-out states that were hard to read, size systems mixed on one product. The same inconsistencies that confuse a shopper on the product page make a size filter return the wrong products.

> **From our audits:** on Hella Heels AU's public boot page (our concept redesign, not client work), each size reads as a combined UK, EU, US and AU label. That is the right call for a store selling to several regions, and it is also a filtering decision: pick one naming scheme for the option values and keep it identical across every product, or the size filter splits into near-duplicates.

## How should search work on mobile?

On a phone, search should be one tap away, show a short list of suggestions while the keyboard is open, and put filters in a panel the shopper can open and close without losing their place. Baymard recommends [4 to 8 autocomplete suggestions on mobile](https://baymard.com/research-articles/autocomplete-design) (up to 10 on desktop), and found only 19% of sites get every autocomplete detail right.

Practical rules for a Shopify theme on mobile:

- **Show the search icon in the header**, not only inside the menu. If search drives a large share of your sales, consider a visible search field on collection pages.
- **Keep predictive search short.** With the keyboard open, a few suggestions are visible; the rest is noise.
- **Show products with images and prices** in suggestions, so the shopper can go straight to a product page.
- **Filters in a drawer or bottom sheet**, with a clear "Show results" button that includes the count, and applied filters visible as removable chips above the grid.
- **Keep the filter state** when the shopper opens a product and comes back.

For the rest of the mobile experience, see [why mobile conversion rates trail desktop](/blog/shopify-mobile-conversion-rate/).

## How do you fix zero-result searches?

Start with Shopify's own report, then fix the cause in your product data. Search & Discovery reports [searches with no results and searches with no clicks](https://help.shopify.com/en/manual/online-store/search-and-discovery/analytics) for the last 30 days. Each failed term is either a product you do not sell, a word your products do not use, or a non-product question your search does not cover.

Baymard found [about 50% of ecommerce sites implement "No Results" pages](https://baymard.com/research-articles/no-results-page) in ways that frustrate users. Its recommendations for the page itself: link related categories, suggest simpler alternative searches, show personalized or popular products, and offer a way to contact support.

### A weekly 20-minute search routine

1. Open the Search & Discovery reports and export the top searches with no results.
2. For each term, decide: do we sell it? If yes, add the term to the product's title, description, type or tags so it matches.
3. If no, decide whether to point shoppers to the closest alternative (a boost on a relevant product, or a collection) or leave it.
4. For non-product terms ("returns", "delivery", "size guide"), make sure search includes pages and that the pages are named the way shoppers ask.
5. Check searches with no clicks: results exist but look wrong. Improve titles and first images of those products.
6. Note any recurring terms in another language, and add them to translated product content.

> **Tip:** shoppers searching for "returns" or "shipping" are often on the fence about a purchase. Baymard finds [66% of sites don't adequately support](https://baymard.com/research/ecommerce-search) searches like "return policy". Making those pages searchable is a quick trust win; see our guide to [ecommerce trust signals](/blog/ecommerce-trust-signals/) for what those pages should say.

## What about multilingual stores and our markets?

Shopify's predictive search suggests products in the store's primary language and its translated versions, and predictive search is not available in every language. If you sell in English and Arabic in the UAE, or to shoppers who mix English and Malay or Filipino terms, test real searches in each language on the live store and make sure the translated product content includes the words people actually type.

Search and filters send shoppers to product pages, so the work does not stop at the results grid. The product page still has to confirm the shopper found the right thing, which is what our [Shopify product page optimization guide](/blog/shopify-product-page-cro/) covers, and too many search and filter apps can slow the whole store down, which we cover in [how to audit your app stack](/blog/shopify-apps-slow-site/).

## Bottom line

Shopify search and filter work is mostly product data work: consistent titles and types, metafields for the attributes shoppers choose by, clean variant values, and a weekly look at what returned nothing. Shopify's free Search & Discovery app covers filters, boosts and reports; check the current status of Synonyms in your own admin rather than relying on older guides. When search lands shoppers on a product page, that page has to finish the job; see our [before and after product page redesigns](/case-studies/), or [email us](/contact/) if you want us to review your product pages.

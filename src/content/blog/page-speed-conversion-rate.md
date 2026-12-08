---
title: "Page Speed and Conversion Rate: What the Data Says One Second Costs"
seoTitle: "Page Speed and Conversion Rate: What 1 Second Costs"
description: "Page speed and conversion rate: what Deloitte, Akamai, Portent and two A/B tests really found, which numbers are mobile or retail, and what is only correlation."
pubDate: 2026-12-08
cluster: speed
primaryKeyword: "page speed and conversion rate"
keywords: ["site speed conversion rate", "milliseconds make millions", "load time and conversions", "mobile page speed", "core web vitals business impact", "largest contentful paint"]
answer: "Faster pages convert better, but there is no universal price per second. Deloitte's study for Google linked a 0.1 s mobile speed gain to 8.4% more retail conversions, Akamai saw up to 7% lower conversion from 100 ms of delay on phones, and controlled A/B tests at Vodafone and Rakuten 24 confirmed speed itself can lift sales."
takeaways:
  - "Most famous speed statistics are correlations across sites; only controlled A/B tests show that speed alone caused the lift."
  - "Deloitte's 8.4% retail figure is for mobile sites and needed a 0.1 s gain on four speed metrics across every page of the journey."
  - "Akamai's 2017 retail data found the conversion hit from 100 ms of delay was larger on smartphones (7.1%) than on desktop (2.4%)."
  - "Vodafone's A/B test is the cleanest retail-adjacent evidence: a 31% better LCP came with 8% more sales."
  - "Our 4.9 s to 1.2 s LCP improvement is a lab result on concept pages, not a conversion result."
faq:
  - q: "What is a good page load time for ecommerce conversion?"
    a: "Aim for the Core Web Vitals line: the main content on screen within 2.5 seconds for 75% of real visits. In Portent's 2022 data, B2C ecommerce pages loading in 1 second converted best, and Akamai's 2017 retail data put peak conversion at load times of roughly 1.8 to 2.7 seconds depending on device."
  - q: "Is the 'one second delay costs 7% of conversions' statistic true?"
    a: "It is a distortion of Akamai's 2017 finding, which was about 100 milliseconds, not one second, and said conversion could drop by **up to** 7%. The 7.1% figure was for smartphones; desktop showed 2.4%. It compared pages by load time across retail sites, so it is a correlation, not a guarantee."
  - q: "Does page speed matter more on mobile?"
    a: "The evidence points that way. Akamai's 2017 retail report found the conversion drop from 100 ms of extra load time was larger on smartphones than on desktop, and the Deloitte study measured mobile sites only. Mobile shoppers also tend to be on slower devices and networks, which makes every heavy script cost more."
  - q: "Can I just multiply a study's percentage by my revenue?"
    a: "No. Those percentages come from other sites, other years and often other industries, and most are correlations. Use them to decide whether speed deserves attention, then measure your own store: compare conversion before and after a speed fix, or run a controlled test where speed is the only difference."
sources:
  - title: "Milliseconds make millions"
    publisher: "web.dev (Google)"
    url: "https://web.dev/case-studies/milliseconds-make-millions"
  - title: "Milliseconds Make Millions (report PDF)"
    publisher: "Deloitte"
    url: "https://www.deloitte.com/content/dam/assets-zone2/ie/en/docs/services/consulting/2023/Milliseconds_Make_Millions_report.pdf"
  - title: "Milliseconds make millions"
    publisher: "Deloitte Ireland"
    url: "https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html"
  - title: "State of Online Retail Performance, Spring 2017 (Japanese edition)"
    publisher: "Akamai"
    url: "https://www.akamai.com/site/ja/documents/analyst-report/akamai-state-of-online-retail-performance-spring-2017.pdf"
  - title: "Site Speed is (Still) Impacting Your Conversion Rate"
    publisher: "Portent"
    url: "https://www.portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm"
  - title: "Vodafone: A 31% improvement in LCP increased sales by 8%"
    publisher: "web.dev (Google)"
    url: "https://web.dev/case-studies/vodafone"
  - title: "How Rakuten 24's investment in Core Web Vitals increased revenue per visitor by 53.37% and conversion rate by 33.13%"
    publisher: "web.dev (Google)"
    url: "https://web.dev/case-studies/rakuten"
  - title: "Web Vitals"
    publisher: "web.dev (Google)"
    url: "https://web.dev/articles/vitals"
  - title: "Web performance reports"
    publisher: "Shopify Help Center"
    url: "https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard"
---

Page speed and conversion rate are linked, and almost everyone selling speed work quotes a number to prove it: 7% per second, 8.4% per tenth of a second, 2.5 times more sales. Some of those numbers are real, some are misquoted, and nearly all of them are less certain than the way they are usually presented.

This article goes back to the original studies we could open and read, says what each one actually measured, flags which numbers are mobile or retail, and separates correlation from causation. Then it shows how to estimate what speed is worth on your own Shopify store, which is the only number that matters for your budget.

## Does page speed affect conversion rate?

Yes. Every large study we reviewed found faster pages convert better, and two controlled A/B tests showed speed alone can raise sales. But the size of the effect varies widely by site, device and industry, and most headline figures are correlations across different websites. Use them to justify measuring speed, not to forecast your revenue.

The distinction matters. A correlation says faster sites tend to sell more. It does not rule out that those sites also have better products, bigger teams, cleaner pages or shoppers on faster phones. A controlled test changes only the speed and keeps everything else the same, so any difference in sales comes from speed.

## Page speed and conversion rate: the studies side by side

| Study | Data | Type | Device and sector | Headline finding |
| --- | --- | --- | --- | --- |
| Deloitte, 55 and Google, "Milliseconds Make Millions" | 37 brand sites, 30M+ sessions, 2019 | Correlational | Mobile; retail, travel, luxury, lead gen | 0.1 s faster: retail conversions +8.4%, retail spend +9.2% |
| Akamai, State of Online Retail Performance, Spring 2017 | About 10 billion visits, one month, retail sites | Correlational | Desktop, phone, tablet; retail | 100 ms slower: conversion down 2.4% (desktop) to 7.1% (phones) |
| Portent, 2022 | About 100M page views, 20 sites (6 B2C ecommerce) | Correlational | Not stated; B2B and B2C | 1 s pages converted at 3.05%, 2 s at 1.68%, 3 s at 1.12% (B2C) |
| Vodafone, web.dev case study | One landing page, 50/50 split | Controlled A/B test | Paid traffic; telecom | LCP 31% better: sales +8% |
| Rakuten 24, web.dev case study | One landing page, one month, 50/50 split | Controlled A/B test | Ecommerce | Core Web Vitals optimized: conversion +33.13%, revenue per visitor +53.37% |

### Deloitte: "Milliseconds Make Millions"

The most quoted modern study was commissioned by Google and run by Deloitte with the agency 55. According to the [web.dev summary](https://web.dev/case-studies/milliseconds-make-millions), it monitored the mobile sites of 37 European and American brands, over 30 million sessions, for 30 days at the end of 2019. A 0.1 second improvement was associated with 8.4% more conversions for retail and 10.1% for travel. For retail, product page to add-to-basket progression rose 9.1%, and [Deloitte's own summary](https://www.deloitte.com/ie/en/services/consulting/research/milliseconds-make-millions.html) reports a 9.2% rise in average order value.

What people leave out:

- **It is mobile only.** It says nothing direct about desktop.
- **The 0.1 s had to happen on four metrics on every page of the journey**: first meaningful paint, estimated input latency, observed load time and server latency. Shaving 0.1 s off one image is not the same thing.
- **It is correlational.** Deloitte's own summary says speed improvements "had a direct correlation to improved funnel progression." It was commissioned by Google, which has an interest in a faster web. The [full report](https://www.deloitte.com/content/dam/assets-zone2/ie/en/docs/services/consulting/2023/Milliseconds_Make_Millions_report.pdf) explains the method.

### Akamai: 100 milliseconds, and the "7%" that became folklore

Akamai's Spring 2017 State of Online Retail Performance report (we read the [Japanese edition Akamai hosts](https://www.akamai.com/site/ja/documents/analyst-report/akamai-state-of-online-retail-performance-spring-2017.pdf); the English copy was not accessible) analyzed one month of beacon data from large retail sites, about 10 billion visits.

Its findings are more specific than the usual quote:

- A **100 millisecond** slower desktop page (2.8 s instead of 2.7 s) had a **2.4%** lower conversion rate. On **smartphones the drop was 7.1%**, on tablets 3.8%. That is where "up to 7%" comes from: 100 ms, on phones, not one second on every device.
- Peak conversion came at load times of roughly **1.8 to 2.7 seconds**, depending on device.
- A **2 second** delay was associated with bounce rates up to **103%** higher.

These compare groups of page loads at different speeds, so they are correlations. Pages that load slowly can also be heavier, more complex pages, which may convert differently for reasons of their own.

### Portent: conversion by load time across 20 sites

[Portent's 2022 analysis](https://www.portent.com/blog/analytics/research-site-speed-hurting-everyones-revenue.htm) of about 100 million page views across 20 sites found B2C ecommerce pages converting at 3.05% when they loaded in 1 second, 1.68% at 2 seconds and 1.12% at 3 seconds. It summarizes that a 1 second site converts 2.5 times better than a 5 second site.

Read it with care. Only 6 of the 20 sites were B2C ecommerce, the article does not say which speed metric it used (full load, first paint or LCP), and it reports no confidence intervals. It is a useful picture of the shape of the curve, not a rate you can apply to your store.

### The controlled tests: Vodafone and Rakuten 24

Two case studies published by Google's web.dev team are closer to proof, because each ran a true A/B test: two versions of the same page, identical in design and features, one optimized for Core Web Vitals, traffic split 50/50.

- **[Vodafone](https://web.dev/case-studies/vodafone)** tested a landing page for paid traffic. The optimized version had a 31% better LCP in real-user data and produced **8% more sales**, plus a 15% better lead-to-visit rate and an 11% better cart-to-visit rate.
- **[Rakuten 24](https://web.dev/case-studies/rakuten)** ran a one-month test on a high-traffic landing page. The optimized version showed **33.13% higher conversion** and **53.37% higher revenue per visitor**, with CLS improved by 92.72%.

They are still single sites, single pages and published as success stories, so expect a selection effect: companies that saw no lift rarely publish a case study. But they show something the correlational studies cannot: speed alone, with nothing else changed, moved sales.

## What does one second actually cost?

Honestly: nobody can tell you for your store from someone else's data. The studies agree on direction and disagree on size by an order of magnitude, because they measured different metrics (full load, first paint, LCP), different devices and different industries.

What you can say with confidence:

1. **Mobile is where it hurts most.** Akamai's phone numbers were roughly three times the desktop ones, and Deloitte only studied mobile.
2. **The product page is a high-leverage page.** Deloitte's biggest retail funnel effect was product page to add-to-basket (+9.1%).
3. **Small deltas only count when they are real and site-wide.** A 0.1 s gain in a lab test on one URL is not what these studies measured.
4. **Speed is a ceiling, not a strategy.** A fast page with unclear sizes, hidden shipping costs or no reviews still loses the sale.

### How to estimate it for your own Shopify store

A simple, honest way to size the opportunity (example numbers, illustrative only):

1. Take your real mobile product page LCP at the 75th percentile from Shopify's [Web performance reports](https://help.shopify.com/en/manual/online-store/web-performance/web-performance-dashboard). Say it is 4.5 s, against the 2.5 s good threshold from [web.dev](https://web.dev/articles/vitals).
2. Take your mobile conversion rate and monthly mobile revenue from Shopify Analytics. Say 1.5% and $40,000.
3. Pick a deliberately conservative effect, for example a 2% relative conversion lift for getting under 2.5 s, well below the Deloitte and Akamai figures. That would be about $800 a month in this example.
4. Compare that with the cost of the fix. If the fix pays back even at the cautious number, do it; if it only pays back at the most optimistic study, it can wait.
5. After shipping, compare four weeks before and after, noting promotions, seasonality and traffic mix, or test it properly with a controlled split, as covered in our guide to [Shopify A/B testing](/blog/shopify-ab-testing/).

## Where we fit, and what our numbers do not show

In our lab tests across our product page redesigns (Lighthouse mobile, same lab run, live page against our rebuilt page), the main image appeared in **4.9 s on average on the live pages and 1.2 s on our rebuilds**, and the mobile Lighthouse performance score went from **54 to 100**.

> **Watch out:** those are lab results on concept pages we built from each store's public product page, not client work. They are not real-user measurements and they are not conversion results. We have not run these pages with live traffic, so we make no claim about the sales they would produce. They show how much loading time on a typical product page is avoidable; the studies above are the evidence that avoiding it tends to pay.

How to get those gains on a live store is in [Shopify page speed: 15 fixes ranked by impact](/blog/shopify-page-speed/), and the plain-English metric guide is [Core Web Vitals for Shopify](/blog/core-web-vitals-shopify/). The before and after pages themselves, with their lab numbers, are in our [case studies](/case-studies/).

## Bottom line

Page speed and conversion rate move together, mobile and product pages most of all, and the best controlled tests show speed alone can lift sales. But the famous percentages are mostly correlations from other sites, other years and other metrics. Use them to decide that speed deserves a budget line; use your own before-and-after data, or a proper test, to decide how big that line should be.

If you want a view on where your product page loses time and shoppers, [email us](/contact/) with the URL and we will tell you what we would fix first.

# FireCommerce (Astro)

The static, performance-first site of FireCommerce (Shopify product page CRO), live at https://fireecommerce.com on
Cloudflare Workers static assets (`wrangler.jsonc`: `npm run build && npx wrangler deploy`). It began as a clone of
splitbase.com.

## Live site vs unpublished clone pages (required)

- Only our own work is published: home, `/case-studies`, `/pdp-revamp` (noindex), `/about`, `/contact`, `/privacy-policy`, 404.
  `/about` (`src/data/about.ts`) states only facts the owner gave us and counted work: no founder, team, clients or results until the owner supplies them.
- Everything else is still SplitBase's copy (their founder, track record, client logos, testimonials, podcast, blog,
  services, FAQs) and lives in `src/pages/_*` (an underscore prefix keeps a page out of the build). Never publish
  those, and never rename SplitBase copy to FireCommerce: that would claim another company's clients and results.
  A page comes back only after it is rewritten with FireCommerce facts the user supplies.
- The homepage hero sells one product, Claude skill files (.md) plus the full playbook guide (automating a marketing team), through a Polar checkout link
  (`src/data/offer.ts`; no buy button while `checkout` is empty). Copy states only what the user told us. The price is
  $199 in Polar; the promo code (`offer.promo`) is a real Polar discount, and the countdown runs to `promo.endsAt`, which
  must equal the discount's `ends_at` in Polar (change both together). Never a timer that restarts per visitor or a code
  that outlives its timer: fake urgency is misleading under Australian Consumer Law and in the other markets. After
  `endsAt` the page shows $199 and no code without a rebuild. Buying is described in the privacy policy.
- The 20 brands are prospects, not clients. Anything that shows them carries `workDisclaimer` (`src/data/site.ts`),
  and every `/pdp-revamp/<slug>/` page says it is a mockup in its tab title ("redesign mockup") and its footer (not a client,
  not commissioned or endorsed). There is no concept bar and no mockup control bar on top: the page opens on the store's own
  announcement bar (one line) and header, and the owner states it is our redesign in the ads that link there. After
  changing anything above the gallery, recapture the after-* screenshots (fold and full, mobile and desktop) and run `npm run tiles`.
- No testimonials, client logos, revenue or conversion claims until they are real. The one exception the owner supplied:
  the hero's trust line (`offer.trust`: 200,000+ buyers of the brand's offline products, with three real buyers' photos
  in `src/assets/trust/`, shown with their consent). Keep it only while that stays true.
- Never state how many stores or product pages we redesigned (no "20 stores", "1 / 20", "#2 of 20"), in copy, meta, counters or the film. Counts of changes, industries and countries are fine.
- The one backend is the contact form: `worker/index.ts` (a Cloudflare Worker that runs only for `/api/*`) emails each
  `/contact` request to us through the `send_email` binding. The recipient is the `CONTACT_TO` Worker secret, never in
  the repo. Nothing is stored. Any other form on a published page needs the same: a real endpoint, honest copy, and the
  privacy policy updated.

## Rules for every coding task in this repo (required)

1. **Astro docs MCP first.** Before you write or change Astro code, look up the current API with
   `mcp__astro-docs__search_astro_docs` (the Astro Docs MCP server, `https://mcp.docs.astro.build/mcp`).
   Never guess config keys, component props, or the content-collection API from memory.
2. **mattpocock skills** (`mattpocock-skills:*`):
   - Use `codebase-design` when you design or restructure modules. Aim for deep modules with small interfaces and clean seams.
   - Use `code-review` on finished changes, and `diagnosing-bugs` / `tdd` where they apply.
3. **Web performance skill** (secondsky `web-performance-optimization`): every change has to keep the
   Core Web Vitals budget below and follow its checklist (lazy-load below the fold, optimized images,
   no render-blocking resources, caching headers, vitals monitoring).
4. **Modern Web Guidance** (Chrome/Edge/Firefox/MDN, `.claude/skills/modern-web-guidance`): before writing or changing
   HTML, CSS or client JS, `npx -y modern-web-guidance@latest search "<2-5 words>"` then `retrieve "<id>"`, and follow
   the guide, fallbacks included. Prefer the platform (`<dialog closedby>`, `popover`, `<progress>`, `toSorted()`,
   `replaceChildren()`, `scroll-target-group` + `:target-current` with an IntersectionObserver fallback). After a broad
   change run `npx -y modern-web-guidance@latest legacy-scan src --json`; the one known keep is the full-screen PDP
   lightbox, which closes on a tap on its own empty area.
5. **Images:** while real assets are missing, use the `<Media>` placeholder (`src/components/ui/Media.astro`).
   To swap in a real asset, put the file in `src/assets/` and pass it as `src`. For page screenshots, pass `position` (e.g. `"top"`) so the crop shows the first screen. Don't call the components that render it differently.

## Performance budget

| Metric | Target |
| --- | --- |
| LCP | < 2.5 s (aim for < 1.2 s on a static host) |
| INP | < 200 ms |
| CLS | < 0.1 (aim for 0) |
| JS per page | < 15 KB gzip; no UI framework runtime |
| Lighthouse Performance | ≥ 95 on mobile |

## Architecture

- `src/data/*.ts`: typed site content (nav, testimonials, logos, page copy). Edit content here, not in markup.
- `src/content/` + `src/content.config.ts`: content collections (blog, podcast).
- `src/data/work.ts`: our portfolio, derived from the 20 PDP redesigns. Case studies, swipe files, home showcases, service galleries/cases/metrics and every logo wall read from it, so the site only shows work we actually did.
  - Numbers are counted (changes) or lab-measured: `src/data/pdp/vitals.ts` is generated from Lighthouse runs (live PDP vs our build); never hand-edit it or add revenue/conversion claims. Stores without a measurement show no speed numbers.
- `src/data/research.ts`: third-party CRO research shown on the homepage. Each figure keeps its source and URL; only add numbers you read on the primary source.
- Homepage showcase (`src/components/sections/home/`): the hero film (`HeroFilm.astro`, `public/video/firecommerce-film-*.mp4`, made with HyperFrames from the real LÜME audit; it opens on a 3D carousel of our real redesigns, the parts we rebuild
  (product pages, buy boxes, trust, mobile), "all rebuilt with our Claude skills" and "Here's how it works", then the audit, with an illustrative conversion line that falls at each real leak and climbs with each fix (labelled as illustration, no numbers), and a scene naming each redesigned component's job (positioning, trust, clarity, mobile); muted, looping, no controls or overlay; loads after the page's load event, plays only on screen, a still poster under reduced motion or Save-Data, a focus-only pause toggle for WCAG 2.2.2), before/after pairs (`PagePair`: two separate tall phones that scroll together, with the redesign's sticky buy bar from `barOf()` pinned on the after phone), data story (three acts in big type: the 70% loss with its reasons and our answers, the speed race, the ledger of every change; not a widget dashboard), and the steps. `CompareSlider` (`src/components/ui/`) stacks two full-length screenshots in a tall phone or browser frame: scroll inside, drag the divider. It takes tiles from `tilesOf()` (`src/data/pdp/tiles.ts`), never a whole full-length image: one 14000px screenshot decodes as a single huge bitmap and makes scrolling stutter. Run `npm run tiles` after recapturing screenshots, and recapture `after-mobile-bar.jpg` (sticky buy bar, `barOf()`) and `after-mobile-head.jpg` (sticky logo header, `headOf()`) when the buy box or header changes. Inner scrollers never contain overscroll: at the end of a page the scroll carries on into ours. Nothing on the site auto-scrolls (no marquees); the hero film is the one thing that plays by itself.
- Homepage order is one story: hero (the offer with its trust line, price and buy button + film (while the code runs, `PromoBurst` opens once per visit as a modal dialog in the middle of the
screen: our flame grows and bursts into a card with the copyable code (`CodeChip`, `src/components/ui/`) and a checkout
link with the code filled in; ×, Esc or a tap outside closes it), then the guarantee (`Guarantee`, with its `GuaranteeSeal` beside the headline, `offer.guarantee`: only what the owner promised, no refund or response time; `SupportFilm` is a 16-second HyperFrames loop, customer support 24/7, `public/video/support-247*`, project in `../films/support`, rendered once and re-encoded with ffmpeg), then the four steps from checkout to the files and playbook (`AfterYouBuy`: a lock for the secure checkout, real Markdown and Claude marks from `src/assets/brand`, scroll-driven scenes), the live-vs-redesign product window, proof) → before/afters → data → steps (night chapter, `#how-it-works`) → the 20 brands → FAQ (`offerFaq` in `src/data/offer.ts`, with FAQPage data; answers only from facts already in `offer`, never the promo price) → closing ask. "What we delivered" is the wall of the 20 brands' real logos with their measured scores.
- `src/components/ui/`: primitives (`Button`, `Media`, `Icon`, `SectionHeading`, `CompareSlider`, `PagePair`, `CodeChip`). `SectionHeading` (eyebrow + title + intro) is the one section header; use it or the global `.eyebrow` + `.h2` classes, never per-section heading styles. The eyebrow is an audit mark (two ember crop corners), not a leading dash. No em dashes in copy.
- `src/components/layout/`: `Header`, `Footer`. No announcement bar above the header.
- `src/components/sections/`: page sections that take data as props and can be reused across pages.
- Route-group folders, each with its own data module:
  - `src/components/services/` + `src/data/services*.ts`: the 6 service pages. Each one is a typed object rendered by `ServicePage.astro`.
  - `src/components/content/` + `src/content/`: case studies (from `work.ts`), blog, podcast and swipe files. `queries.ts` is the only place that sorts or relates blog/podcast entries.
  - `src/components/funnels/` + `src/data/funnels*.ts`: contact, proposal, diagnostic, assessment quiz and ROI calculator. Pure logic lives in `*.ts` next to the components.
  - `src/components/company/` + `src/data/company*.ts`: about, careers, privacy, AI info, FAQ directory and 404.
  - `src/components/pdp/` + `src/data/pdp/`: PDP before/after redesigns for 20 Shopify prospects.
    - One typed `PdpRevamp` per store in `src/data/pdp/stores/<slug>.ts`, rendered by `PdpPage.astro`. Brand theming comes only from `--pdp-*` vars that `PdpLayout` sets, and fonts come from `fontsFor()`.
    - Art direction: `brand.art.direction` (couture, vault, editorial, blueprint, studio, arena, fieldkit, homestead, patisserie, pop) becomes `<html data-dir>`. All per-direction styling lives in `pdp-dir.css` as token overrides on the primitives in `pdp.css`. Markup never branches per store. Sections alternate `data-band` base/tint, and the signature, stats and cta sections use the deep band. Section order and bands come from `sections()` in `layout.ts`.
    - Every store has one `signature` module (eventPlanner, fitCheck, dossier, lookbook, giftNote, nutrition) in `src/components/pdp/signature/`. It renders right after the first module.
    - CSS is mobile first: base styles target 390px, then `min-width` queries at 40em, 52em and 64em. Touch targets are at least 44px.
    - Header (`StoreChrome`): the store's real logo (`src/assets/pdp/<slug>/logo.png`, from its own header, via `logoOf()` in `src/data/pdp/logo.ts`) in one sticky row of fixed height `--sc-h`; other sticky parts sit under it. Stores whose live header is text only show `brand.wordmark`.
    - Below 64em the gallery photo is at most 40% of the screen height (`40svh`), whole (`object-fit: contain`) on the store's surface colour.
    - On phones the product title is always one line (size from its length and the direction's `--title-k`).
    - `product.siblings`: sibling products picked like an option (flavours, colourways sold as separate products), real store products only.
    - Images and screenshots live in `src/assets/pdp/<slug>/`. Product images are numbered `img-N`: 1–99 for this product's photos, 101+ for the store's other products (cross-sell, UGC), and 201+ for graphics we designed from the store's own photos and data (`designed: true`). Screenshots are `before-*`/`after-*.jpg`. No placeholders: the types require a real image everywhere.
    - Honesty rule: shopper-facing claims are `Fact`s with `verified`; reviews are always labelled samples; `rating` appears only when the live store shows one.
    - Routes: `/pdp-revamp/` (overview) and `/pdp-revamp/<slug>/compare/` use BaseLayout. `/pdp-revamp/<slug>/` is the branded live redesign: noindex, and excluded from the sitemap.
- `/contact` (`ContactForm.astro`, rules in `src/components/funnels/contact.ts`, shared with the Worker and tested with
  `node --test src/components/funnels/contact.test.ts`) is the one real form. The forms on the unpublished pages are
  demos: no backend, and their success messages say so. Each form script owns a unique `data-*` hook, so never reuse
  another form's hook.
- Analytics: PostHog through `src/scripts/analytics.ts` only (both layouts import it). It loads after the load event on idle,
  only on fireecommerce.com, cookieless (sessionStorage), anonymous (`person_profiles: 'never'`, never `identify()`), no
  session replay, Do Not Track honoured. Name events with `data-track="<event>"` (+ `data-track-*` properties) or
  `track()`: `checkout_click`, `promo_code_copied`, `promo_popup_shown/closed`. The privacy policy (`privacy` in
  `src/data/company.ts`) describes exactly this; change both together (replay, cookies or identifying people need it updated first).
- Structured data goes through `jsonLd()` from `src/lib/text.ts`, never a raw `JSON.stringify` inside `set:html`.
- `src/components/layout/Head.astro`: the only place that owns `<head>` markup (SEO, fonts, JSON-LD). Both layouts (`BaseLayout`, `PdpLayout`) render it and load `@/scripts/perf` (vitals, service worker).
- `src/styles/global.css`: design tokens and base styles. Use the tokens and don't hard-code colors. One action colour (`--c-action`, near-black ink) and one accent (ember: `--c-ember` on night, `--c-ember-text` on light). Dark chapters use `.band-night`; buttons on night use `variant="light"`.

Client JS ships only as small vanilla `<script>` modules (bundled by Astro). Use `popover`, `<details>`
and CSS (`:has()`, scroll-driven animations) before you reach for JS.

## Commands

- `npm run dev`: dev server
- `npm run build`: `astro check` followed by the static build into `dist/`
- `npm run preview`: serve `dist/` (static only; `npx wrangler dev` serves it with the Worker, for the contact form)

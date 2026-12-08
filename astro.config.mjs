// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { readdirSync, readFileSync } from 'node:fs';
import { blogMarkup } from './src/lib/markdown.mjs';

const SITE = 'https://fireecommerce.com';

/** Blog post URL → last modified (updatedDate, else pubDate), read from each post's frontmatter for the sitemap. */
const blogDir = new URL('./src/content/blog/', import.meta.url);
const blogLastmod = new Map(
  readdirSync(blogDir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const fm = readFileSync(new URL(f, blogDir), 'utf8').split(/^---$/m)[1] ?? '';
      // quotes allowed (YAML dates may be written "2026-12-08"); an unparseable date is skipped, never thrown
      const raw = fm.match(/^updatedDate:\s*(.+)$/m)?.[1] ?? fm.match(/^pubDate:\s*(.+)$/m)?.[1];
      const date = raw ? new Date(raw.trim().replace(/^["']|["']$/g, '')) : undefined;
      return [`${SITE}/blog/${f.slice(0, -3)}/`, date && !Number.isNaN(date.valueOf()) ? date.toISOString() : undefined];
    }),
);

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: SITE,

  // Hover/focus prefetch for every internal link: near-instant MPA navigation
  // without shipping a client router. Falls back to `tap` on Save-Data / slow connections.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  build: {
    // Inline all CSS: no render-blocking stylesheet request, so first paint needs only the HTML.
    // Measured (Lighthouse mobile): LCP 0.6–0.9 s inlined vs ~1.1 s with 'auto'. Cost: ~4–7 KB gzip of CSS
    // repeated per page instead of cached once, which hover prefetch hides on later navigations. Cold
    // landings (paid traffic) are what this site optimises for, so first-visit LCP wins.
    inlineStylesheets: 'always',
  },

  image: {
    // Every <Image>/<Picture> gets srcset + sizes generated automatically.
    layout: 'constrained',
    responsiveStyles: true,
  },

  // Self-hosted variable font (one woff2 file, latin subset). Astro emits the @font-face rule and
  // metric-matched fallbacks so the swap causes no layout shift. <Font preload> lives in BaseLayout.
  // Stand-in for the original's licensed "Suisse Intl".
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-sans',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            weight: '100 900',
            style: 'normal',
            display: 'swap',
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
          },
        ],
      },
    },
    // PDP revamp mockups (/pdp-revamp): one heading + body pair per store category. Downloaded from Google
    // at build time and self-hosted; each page emits <Font> only for its own pair (src/data/pdp/fonts.ts).
    ...[
      ['Playfair Display', '--font-playfair', [400, 600, 700], 'serif', true],
      ['DM Sans', '--font-dmsans', [400, 500, 600, 700]],
      ['Cormorant Garamond', '--font-cormorant', [500, 600, 700], 'serif', true],
      ['Montserrat', '--font-montserrat', [400, 500, 600, 700]],
      ['Barlow Condensed', '--font-barlow-condensed', [600, 700, 800]],
      ['Barlow', '--font-barlow', [400, 500, 600, 700]],
      ['Manrope', '--font-manrope', [400, 500, 600, 700, 800]],
      ['Fraunces', '--font-fraunces', [500, 600, 700], 'serif', true],
      ['Bodoni Moda', '--font-bodoni', [400, 500, 600], 'serif', true],
      ['Jost', '--font-jost', [400, 500, 600]],
      ['Bricolage Grotesque', '--font-bricolage', [600, 700, 800]],
      ['Saira Stencil One', '--font-stencil', [400]],
      // label face for the technical art directions (blueprint, fieldkit)
      ['IBM Plex Mono', '--font-plexmono', [400, 500, 600], 'monospace'],
    ].map(([name, cssVariable, weights, generic = 'sans-serif', italic = false]) => ({
      provider: fontProviders.google(),
      name: /** @type {string} */ (name),
      cssVariable: /** @type {string} */ (cssVariable),
      weights: /** @type {[number, ...number[]]} */ (weights),
      styles: /** @type {['normal']} */ (italic ? ['normal', 'italic'] : ['normal']),
      subsets: /** @type {['latin']} */ (['latin']),
      fallbacks: /** @type {[string]} */ ([generic]),
    })),
  ],

  // Blog posts are Markdown; the one hast plugin wraps tables for sideways scrolling and marks outbound links.
  markdown: { processor: satteri({ hastPlugins: [blogMarkup(SITE)] }) },

  // The PDP revamp pages are private pitch mockups of other brands: keep them out of the sitemap (and noindex).
  // Blog posts carry their last-modified date so crawlers can see when a guide was substantively updated.
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/pdp-revamp') && !page.includes('/contact/sent') && !page.includes('/thanks'),
      serialize(item) {
        const lastmod = blogLastmod.get(item.url);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});

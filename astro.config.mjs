// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://splitbase-clone.local',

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
  ],

  integrations: [sitemap()],
});

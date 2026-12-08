// @ts-check
/**
 * Markdown output tweaks for the blog, as one Sätteri hast plugin (Astro 7's default Markdown processor).
 *  - Tables scroll sideways inside a focusable, labelled region instead of widening the page on phones.
 *  - Section headings can take focus, so a table-of-contents jump moves keyboard focus with the scroll.
 *  - Links that leave the site are marked, so CSS can add an outbound arrow.
 */
import { defineHastPlugin } from 'satteri';

/** @param {string} site The site's origin; links elsewhere count as outbound. */
export const blogMarkup = (site) =>
  defineHastPlugin({
    name: 'firecommerce-blog-markup',
    element: {
      filter: ['table', 'h2', 'h3', 'a'],
      visit(node, ctx) {
        if (node.tagName === 'table') {
          ctx.wrapNode(node, {
            raw: '<div class="table-wrap" role="region" aria-label="Table, scrolls sideways" tabindex="0"></div>',
          });
        } else if (node.tagName === 'a') {
          const href = String(node.properties?.href ?? '');
          if (/^https?:\/\//.test(href) && !href.startsWith(site)) ctx.setProperty(node, 'dataExt', '');
        } else {
          ctx.setProperty(node, 'tabIndex', -1);
        }
      },
    },
  });

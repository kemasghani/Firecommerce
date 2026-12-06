/**
 * Build-time content collections.
 *  - caseStudies: one YAML file per case study (src/content/case-studies/<slug>.yaml). The file name is the URL slug.
 *  - blog: one Markdown file per post (src/content/blog/<slug>.md). The file name is the URL slug.
 *  - podcast: every episode in one JSON array (src/content/podcast/episodes.json); episodes have no detail page.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { authorNames, blogCategories } from './data/content';

const metric = z.object({
  /** Big number, e.g. "+$800,000" or "78x ROI". */
  value: z.string(),
  label: z.string(),
});

const caseStudies = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/case-studies' }),
  schema: z.object({
    brand: z.string(),
    /** Position on the /case-studies index (ascending). */
    order: z.number().int(),
    /** Detail-page H1. */
    title: z.string(),
    /** One-line headline result used on cards and in meta descriptions. */
    result: z.string(),
    /** Short teaser for "More case studies" cards. */
    excerpt: z.string(),
    services: z.array(z.string()).min(1),
    metrics: z.array(metric).min(1).max(4),
    client: z.string(),
    challenge: z.string(),
    approach: z.array(z.string()).min(1),
    results: z.string(),
    testimonial: z
      .object({
        quote: z.string(),
        name: z.string(),
        role: z.string(),
      })
      .optional(),
    /** Placeholder tint (0-359) until a real image exists. */
    hue: z.number().int().min(0).max(359).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.enum(authorNames),
    categories: z.array(z.enum(blogCategories)).min(1),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
  }),
});

const podcast = defineCollection({
  loader: file('src/content/podcast/episodes.json'),
  schema: z.object({
    id: z.string(),
    number: z.number().int().positive(),
    title: z.string(),
    guest: z.string().optional(),
    summary: z.string(),
  }),
});

export const collections = { caseStudies, blog, podcast };

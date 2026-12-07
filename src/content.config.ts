/**
 * Build-time content collections.
 *  - blog: one Markdown file per post (src/content/blog/<slug>.md). The file name is the URL slug.
 *  - podcast: every episode in one JSON array (src/content/podcast/episodes.json); episodes have no detail page.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { authorNames, blogCategories } from './data/content';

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

export const collections = { blog, podcast };

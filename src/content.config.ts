/**
 * Build-time content collections.
 *  - blog: one Markdown file per post (src/content/blog/<slug>.md). The file name is the URL slug. The schema
 *    enforces the SEO contract every post must meet (title tag and meta description lengths, one topic cluster,
 *    a standalone short answer, FAQ and the sources it cites), so a post that misses it fails the build.
 *  - podcast: every episode in one JSON array (src/content/podcast/episodes.json); episodes have no detail page.
 */
import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { clusterIds } from './data/blog';

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    /** The H1. */
    title: z.string().min(20),
    /** The <title> tag: 50-60 characters, long enough to carry the keyword, short enough not to be cut in results. */
    seoTitle: z.string().min(50).max(60),
    /** Meta description: 140-160 characters. */
    description: z.string().min(140).max(160),
    pubDate: z.coerce.date(),
    /** Set only for a substantive update, never just to refresh the date. */
    updatedDate: z.coerce.date().optional(),
    cluster: z.enum(clusterIds),
    primaryKeyword: z.string(),
    keywords: z.array(z.string()).default([]),
    /** A 40-60 word standalone answer, shown under the H1 (featured snippet / AI citation candidate). */
    answer: z.string().refine((s) => words(s) >= 40 && words(s) <= 60, 'answer must be 40-60 words'),
    takeaways: z.array(z.string()).min(3).max(6),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).min(3).max(8),
    sources: z.array(z.object({ title: z.string(), publisher: z.string(), url: z.url() })).min(2),
    draft: z.boolean().default(false),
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

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

// Long-form project write-ups. Each file's id must match a project slug in
// src/data/research.ts — the detail page looks it up by slug. If no file
// exists for a given slug, the detail page falls back to the short
// description from the projects array.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    venue: z.string().optional(),
    year: z.number().optional(),
    doi: z.string().optional(),
    hal: z.string().optional(),
    authors: z.array(z.string()).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

export const collections = { blog, projects };

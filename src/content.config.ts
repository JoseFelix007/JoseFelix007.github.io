import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const systems = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/systems' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    role: z.string(),
    category: z.string(),
    status: z.string(),
    order: z.number().int().min(1),
    problem: z.string(),
    decisions: z.array(z.string()).min(2).max(4),
    outcome: z.string(),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .min(2)
      .max(4),
    stack: z.array(z.string()).min(2),
    architectureFlow: z.string().optional(),
    repoUrl: z.url().optional(),
    liveUrl: z.url().optional(),
  }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    topic: z.string(),
    readingTime: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { systems, notes };

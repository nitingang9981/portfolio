import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    role: z.string(),
    tags: z.array(z.string()),
    summary: z.string(),
    cover: z.string().optional(),
    metrics: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
  }),
});

export const collections = { projects };

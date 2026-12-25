import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const bilingual = z.object({ en: z.string(), fr: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tag: z.string(),
    summary: z.string(),
    caseStudy: z.boolean().default(false),
    status: z.enum(['in-progress', 'released', 'archived']).default('released'),
    repo: z.url().optional(),
    demo: z.string().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    video: z.string().optional(),
    snippet: z.string().optional(),
    gallery: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  }),
});

const services = defineCollection({
  loader: file('./src/data/services.json'),
  schema: z.object({
    order: z.number(),
    title: bilingual,
    priceFrom: z.number().nullable(),
    priceTo: z.number().nullable(),
  }),
});

const testimonials = defineCollection({
  loader: file('./src/data/testimonials.json'),
  schema: z.object({
    quote: bilingual,
    author: z.string(),
    role: z.string(),
    source: z.url(),
  }),
});

export const collections = { projects, services, testimonials };

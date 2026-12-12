import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const areas = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/areas' }),
  schema: z.object({
    number: z.number().int().min(1).max(6),
    name: z.string(),
    icon: z.string(),
    question: z.string(),
    summary: z.string(),
    /** Program names shown as chips on /programs. Add a matching program slug to link one. */
    programs: z.array(z.object({ name: z.string(), slug: z.string().optional() })),
  }),
});

const programs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/programs' }),
  schema: z.object({
    title: z.string(),
    area: reference('areas'),
    status: z.enum(['Planned', 'Open', 'Closed', 'Completed']).default('Planned'),
    format: z.string(),              // e.g. 'Policy roundtable · 20 seats'
    delivery: z.enum(['in-person', 'online', 'hybrid']),
    phase: z.number().int().min(1).max(3),
    audience: z.array(z.string()).default([]),
    summary: z.string(),
    date: z.string().nullable().default(null),     // null → [Date] placeholder
    location: z.string().nullable().default(null),
    featured: z.boolean().default(false),
    order: z.number().default(99),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/events' }),
  schema: z.object({
    program: reference('programs'),
    date: z.string().nullable().default(null),     // ISO date once set, e.g. '2027-03-14'
    displayDate: z.string().nullable().default(null),
    location: z.string().nullable().default(null),
    order: z.number().default(99),
  }),
});

export const collections = { areas, programs, events };

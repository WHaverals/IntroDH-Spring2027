import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { SESSION_TYPES } from './consts';

const reading = z.object({
  cite: z.string(), // inline Markdown allowed: *italics*, [text](url)
  url: z.url().optional(), // links the whole citation when `cite` has no link of its own
  optional: z.boolean().default(false),
});

const session = z.object({
  date: z.coerce.date(),
  type: z.enum(Object.keys(SESSION_TYPES) as [keyof typeof SESSION_TYPES, ...(keyof typeof SESSION_TYPES)[]]),
  title: z.string(),
  cancelled: z.boolean().default(false),
  location: z.string().optional(),
  slides: z.url().optional(),
  readings: z.array(reading).default([]),
  prep: z.array(z.string()).default([]), // pre-class exercises, inline Markdown
  due: z.string().optional(), // one line, inline Markdown; rendered in the attention colour
  notes: z.array(z.string()).default([]),
});

// One file per week; the Markdown body is the week's description.
const weeks = defineCollection({
  loader: glob({ base: './src/content/weeks', pattern: '**/*.md' }),
  schema: z.object({
    week: z.number().int().positive(),
    title: z.string(),
    sessions: z.array(session).min(1),
    recessAfter: z.boolean().default(false),
  }),
});

const staff = defineCollection({
  loader: glob({ base: './src/content/staff', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    email: z.email(),
    portrait: z.object({ light: z.string(), dark: z.string().optional() }).optional(),
    officeHours: z.string().optional(),
    location: z.string().optional(),
    order: z.number().default(0),
  }),
});

const resource = z.object({
  name: z.string(),
  url: z.url(),
  note: z.string().optional(), // inline Markdown
});

// One file per section of the Resources page (datasets, tools, tutorials), listed in `order`;
// the front matter holds the grouped lists, the Markdown body the section's introduction.
const resources = defineCollection({
  loader: glob({ base: './src/content/resources', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(0),
    description: z.string().optional(),
    groups: z
      .array(
        z.object({
          title: z.string().optional(),
          short: z.string().optional(), // short label for the groups line and the index, when the title is long
          items: z.array(resource).min(1),
        }),
      )
      .min(1),
  }),
});

const announcements = defineCollection({
  loader: glob({ base: './src/content/announcements', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

export const collections = { weeks, staff, resources, announcements };

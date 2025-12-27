import { defineCollection, z } from 'astro:content';

const docsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    subject: z.string().optional(),
    description: z.string(),
    type: z.string().optional(),
    coverage: z.string().optional(),
    creator: z.string().optional(),
    publisher: z.string().optional(),
    contributor: z.string().optional(),
    date: z.string().optional(),
    identifier: z.string().optional(),
    language: z.string().optional(),
    image: z.string().optional(),
    'image-alt': z.string().optional(),
  }),
});

export const collections = {
  docs: docsCollection,
};

import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    projects: defineCollection({
      type: 'page',
      source: 'projects/*.md',
      schema: z.object({
        title: z.string(),
        kicker: z.string().default('Selected work'),
        summary: z.string().default(''),
        cover: z.string().default(''),
        link: z.string().default(''),
        publishedAt: z.string(),
        tags: z.array(z.string()).default([]),
        role: z.string().default(''),
        timeline: z.string().default(''),
        challenge: z.string().default(''),
        approach: z.string().default(''),
        outcome: z.string().default(''),
        accent: z.string().default('#5d5af2'),
        order: z.number().default(0),
      }),
    }),
    jobs: defineCollection({
      type: 'page',
      source: 'jobs/*.md',
      schema: z.object({
        title: z.string(),
        company: z.string(),
        period: z.string(),
        description: z.string().default(''),
        order: z.number().default(0),
      }),
    }),
  },
})

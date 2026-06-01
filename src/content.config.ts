import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro:schema';

const variants = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/variants' }),
  schema: z.object({
    label: z.string(),
    angle: z.string(),
    route: z.string(),
    recommendedFor: z.string(),
    risk: z.string(),
    h1: z.string(),
    subheadline: z.string(),
    primaryCta: z.string(),
    secondaryCta: z.string(),
    badges: z.array(z.string()),
    reassurance: z.string(),
    heroCopy: z.array(z.string()),
    heroMotion: z.string(),
    heroImage: z.string().url(),
    heroImageAlt: z.string(),
    sections: z.array(z.object({ eyebrow: z.string(), title: z.string(), body: z.string(), bullets: z.array(z.string()), visual: z.string() })),
    proofIntro: z.string(),
    proofs: z.array(z.string()),
    proofNote: z.string(),
    faq: z.array(z.tuple([z.string(), z.string()])),
    finalLine: z.string(),
  }),
});

export const collections = { variants };

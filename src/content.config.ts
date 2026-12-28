import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      summary: z.string(),
      status: z.enum(['disponible', 'beta', 'proximo']).default('proximo'),
      url: z.string().optional(),
      accent: z.string().default('#D75A0A'),
      accentHover: z.string().optional(),
      accentSoft: z.string().default('#FDEEE2'),
      logo: z.string().optional(),
      order: z.number().default(99),
      ctaLabel: z.string().default('Ver más'),
      ctaUrl: z.string().optional(),
      highlights: z
        .array(z.object({ title: z.string(), text: z.string() }))
        .default([]),
      features: z
        .array(z.object({ group: z.string(), items: z.array(z.string()) }))
        .default([]),
      screenshots: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
            device: z.enum(['desktop', 'mobile']).default('desktop'),
          }),
        )
        .default([]),
      pricing: z
        .array(
          z.object({
            name: z.string(),
            price: z.string(),
            note: z.string().optional(),
            featured: z.boolean().default(false),
          }),
        )
        .default([]),
      pricingNote: z.string().optional(),
      upcoming: z.array(z.string()).default([]),
      seo: z
        .object({ title: z.string().optional(), description: z.string().optional() })
        .default({}),
    }),
});

export const collections = { projects };

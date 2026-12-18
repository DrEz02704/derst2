import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const expedientes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/expedientes' }),
  schema: z.object({
    numero: z.number(),
    titulo: z.string(),
    resumo: z.string(),
    autor: z.string(),
    fonte: z.string().optional(),
    data: z.coerce.date(),
    categoria: z.enum(['traducao', 'documento', 'nota']),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { expedientes };

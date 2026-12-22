import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Jede Seite und jeder Blogbeitrag ist ein Ordner mit einer index.md und den Bildern dazu.
// Ordner, die mit _ beginnen (z. B. _vorlage), werden ignoriert.
const pattern = ['*/index.md', '!_*/**'];

const seiten = defineCollection({
  loader: glob({ pattern, base: './src/content/seiten' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      menue: z.number().optional(), // Position im Menü; ohne Zahl erscheint die Seite nicht im Menü
      foto: image().optional(),
      fotoText: z.string().default(''),
      galerie: z
        .array(z.object({ bild: image(), titel: z.string(), details: z.string().optional() }))
        .default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern, base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      titel: z.string(),
      datum: z.coerce.date(),
      kurztext: z.string(),
      titelbild: image(),
      titelbildText: z.string().default(''),
      entwurf: z.boolean().default(false),
    }),
});

export const collections = { seiten, blog };

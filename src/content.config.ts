import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string().min(1),
    metaTitle: z
      .string()
      .max(60)
      .refine(
        (value) => value.includes("Optivox קידום אתרים"),
        "metaTitle must include Optivox קידום אתרים so the title tag is not extended",
      ),
    description: z.string().min(1).max(155),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    order: z.number().int(),
    service: z.enum(["website-development", "seo", "ai-search-optimization", "google-maps"]),
    related: z.array(z.string()).min(1),
    faqs: z.array(z.object({ q: z.string().min(1), a: z.string().min(1) })).min(4),
  }),
});

export const collections = { blog };

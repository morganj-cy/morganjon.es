import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { smartPunctuation } from "@utils/smartPunctuation";

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),

  schema: ({ image }) =>
    z
      .object({
        // Basics
        title: z.string().min(1).transform(smartPunctuation),
        description: z.string().min(50).max(160).transform(smartPunctuation),
        kind: z.enum(["blog", "note"]),

        // Dates
        published: z.coerce.date(),
        updated: z.coerce.date().optional(),

        // Visibility
        draft: z.boolean().default(true),
        noindex: z.boolean().default(false),
        featured: z.boolean().default(false),

        // Organisation
        tags: z
          .array(z.string())
          .default([])
          .transform((tags) => [
            ...new Set(tags.map((t) => t.trim().toLowerCase())),
          ]),

        // Media
        cover: z.object({
          src: image(),
          alt: z.string().min(1),
        }),
      })
      .refine((post) => !post.updated || post.updated >= post.published, {
        message: "`updated` can't be earlier than `published`",
        path: ["updated"],
      }),
});

export const collections = { blog };

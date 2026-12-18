import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Jekyll 시절 front matter(layout, toc, sidebar 등)는 그대로 두어도 되도록 passthrough.
const posts = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/posts" }),
  schema: z
    .object({
      title: z.string(),
      date: z.coerce.date(),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      excerpt: z.string().optional(),
    })
    .passthrough(),
});

const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
  schema: z
    .object({
      title: z.string(),
      permalink: z.string(),
      excerpt: z.string().optional(),
      sidebar: z.object({ nav: z.string() }).optional(),
    })
    .passthrough(),
});

export const collections = { posts, pages };

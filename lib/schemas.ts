import { z } from "zod";

/** Validation for admin writes. Mirrors content/types.ts. */

export const slugSchema = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase letters, numbers and single hyphens only");

export const productSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(1).max(120),
  collection: z.string().trim().min(1),
  category: z.enum(["rings", "necklaces", "earrings", "bracelets"]),
  fineness: z.enum(["750", "950", "925"]),
  price: z.number().int().min(0).max(100_000_000),
  metal: z.string().trim().min(1).max(120),
  stones: z.string().trim().min(1).max(200),
  line: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(4000),
  details: z.array(z.string().trim().min(1).max(300)).max(20),
  sizes: z.array(z.string().trim().min(1).max(30)).max(30).optional(),
  images: z.array(z.string().trim().min(1).max(120)).min(1).max(12),
  featured: z.boolean().optional(),
});

export const collectionSchema = z.object({
  slug: slugSchema,
  name: z.string().trim().min(1).max(80),
  eyebrow: z.string().trim().min(1).max(80),
  tagline: z.string().trim().min(1).max(200),
  description: z.string().trim().min(1).max(4000),
  heroSlot: z.string().trim().min(1).max(120),
  order: z.number().int().min(0).max(999),
});

export const journalBlockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("p"), text: z.string().trim().min(1).max(6000) }),
  z.object({ type: z.literal("h"), text: z.string().trim().min(1).max(200) }),
  z.object({
    type: z.literal("quote"),
    text: z.string().trim().min(1).max(2000),
    who: z.string().trim().max(120).optional(),
  }),
]);

export const journalSchema = z.object({
  slug: slugSchema,
  title: z.string().trim().min(1).max(200),
  dek: z.string().trim().min(1).max(400),
  category: z.enum(["Craft", "The House", "Stones", "Portrait"]),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "YYYY-MM-DD"),
  readingMinutes: z.number().int().min(1).max(120),
  heroSlot: z.string().trim().min(1).max(120),
  body: z.array(journalBlockSchema).min(1).max(60),
});

const navChild = z.object({
  label: z.string().trim().min(1).max(80),
  href: z.string().trim().min(1).max(200),
});
const navPanel = z.object({
  intro: z.string().trim().max(300),
  columns: z
    .array(z.object({ heading: z.string().trim().min(1).max(80), links: z.array(navChild).max(12) }))
    .max(6),
  featureSlot: z.string().trim().max(120),
  featureLabel: z.string().trim().max(120),
  featureHref: z.string().trim().max(200),
});

export const siteMetaSchema = z.object({
  name: z.string().trim().min(1).max(60),
  legalName: z.string().trim().min(1).max(80),
  wordmark: z.string().trim().min(1).max(40),
  tagline: z.string().trim().min(1).max(160),
  support: z.string().trim().max(200),
  description: z.string().trim().min(1).max(400),
  url: z.string().url().max(200),
  locale: z.string().trim().min(2).max(12),
  founded: z.string().trim().min(1).max(80),
});

export const navSchema = z.array(
  z.object({
    label: z.string().trim().min(1).max(60),
    href: z.string().trim().min(1).max(200),
    panel: navPanel.optional(),
  }),
).max(10);

export const footerSchema = z.object({
  note: z.string().trim().max(200),
  columns: z
    .array(z.object({ heading: z.string().trim().min(1).max(80), links: z.array(navChild).max(12) }))
    .max(6),
  legal: z.array(navChild).max(12),
  social: z.array(navChild).max(12),
});

export const sitePatchSchema = z.object({
  site: siteMetaSchema.optional(),
  nav: navSchema.optional(),
  footer: footerSchema.optional(),
});

export const imageAssignSchema = z.object({
  slot: z.string().trim().min(1).max(120),
  src: z.string().trim().max(500).nullable(),
  alt: z.string().trim().max(400).optional(),
  note: z.string().trim().max(2000).optional(),
  credit: z.string().trim().max(300).optional(),
});

export const reorderSchema = z.object({
  kind: z.enum(["products", "collections"]),
  slugs: z.array(z.string().trim().min(1)).max(500),
});

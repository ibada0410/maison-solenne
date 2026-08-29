/**
 * The committed baseline content. Used verbatim when Supabase env vars are
 * absent (local dev, CI, first deploy) and bulk-inserted into a fresh Supabase
 * project on first boot. Regenerate with `npx tsx scripts/export-seed.ts`.
 */
import type {
  Collection,
  ImageManifest,
  JournalEntry,
  Product,
  SiteConfig,
} from "@/content/types";

import productsSeed from "@/content/seed/products.json";
import collectionsSeed from "@/content/seed/collections.json";
import journalSeed from "@/content/seed/journal.json";
import siteSeed from "@/content/seed/site.json";
import imagesSeed from "@/content/seed/images.json";

export const seedProducts = productsSeed as unknown as Product[];
export const seedCollections = collectionsSeed as unknown as Collection[];
export const seedJournal = journalSeed as unknown as JournalEntry[];
export const seedImages = imagesSeed as unknown as ImageManifest;
export const seedSite = siteSeed as unknown as SiteConfig;

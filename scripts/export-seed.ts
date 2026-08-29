/**
 * Freezes the current `content/*.ts` modules into `content/seed/*.json`.
 *
 *   npx tsx scripts/export-seed.ts
 *
 * The seed JSON is the offline fallback for lib/data (used when Supabase env
 * vars are absent) and the source the app bulk-inserts into a fresh Supabase
 * project on first boot. Re-run this only if you change the baseline content in
 * code rather than through the admin panel.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "../content/products";
import { collections } from "../content/collections";
import { journal } from "../content/journal";
import { site, nav, footer } from "../content/site";
import { IMAGES } from "../content/images";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const OUT = path.join(ROOT, "content", "seed");
mkdirSync(OUT, { recursive: true });

const write = (name: string, data: unknown) => {
  writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 2) + "\n");
  console.log(`  content/seed/${name}`);
};

write("products.json", products);
write("collections.json", collections);
write("journal.json", journal);
write("site.json", { site, nav, footer });
write("images.json", IMAGES);

console.log(
  `\nSeed written: ${products.length} products, ${collections.length} collections, ` +
    `${journal.length} journal entries, ${Object.keys(IMAGES).length} image slots.`,
);

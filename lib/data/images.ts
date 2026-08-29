import "server-only";

import { cache } from "react";
import type { ImageManifest, ImageSlot } from "@/content/types";
import { isSupabaseConfigured } from "./config";
import { NotConfiguredError, isNotConfigured } from "./errors";
import { seedImages } from "./seed";
import { serverClient } from "./supabase";

const TABLE = "image_slots";

let seedPromise: Promise<void> | null = null;
async function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = (async () => {
      const sb = serverClient();
      const { count, error } = await sb.from(TABLE).select("*", { count: "exact", head: true });
      if (error) throw error;
      if ((count ?? 0) === 0) {
        const rows = Object.entries(seedImages).map(([slot, data]) => ({ slot, data }));
        const { error: insErr } = await sb.from(TABLE).insert(rows);
        if (insErr) throw insErr;
      }
    })().catch((e) => {
      seedPromise = null;
      throw e;
    });
  }
  return seedPromise;
}

/** The full slot → ImageSlot map. Seed merged under the DB so a fresh slot in
 *  code still resolves even before it exists as a row. */
export const getImageManifest = cache(async (): Promise<ImageManifest> => {
  if (!isSupabaseConfigured()) return seedImages;
  try {
    await ensureSeeded();
    const { data, error } = await serverClient().from(TABLE).select("slot, data");
    if (error) throw error;
    const db = Object.fromEntries((data ?? []).map((r) => [r.slot, r.data as ImageSlot]));
    return { ...seedImages, ...db };
  } catch (e) {
    if (!isNotConfigured(e)) console.error("[data:images] read failed, serving seed —", e);
    return seedImages;
  }
});

export async function upsertImageSlot(slot: string, entry: ImageSlot): Promise<void> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  const { error } = await serverClient()
    .from(TABLE)
    .upsert({ slot, data: entry, updated_at: new Date().toISOString() }, { onConflict: "slot" });
  if (error) throw error;
}

/** Assign (or clear) the photograph for a slot, keeping its alt/note/aspect. */
export async function assignImage(
  slot: string,
  patch: Partial<Pick<ImageSlot, "src" | "alt" | "note" | "credit">>,
): Promise<ImageSlot> {
  const manifest = await getImageManifest();
  const current = manifest[slot] ?? {
    src: null,
    alt: "Maison Solenne",
    note: "",
    aspect: "landscape" as const,
  };
  const next: ImageSlot = { ...current, ...patch };
  await upsertImageSlot(slot, next);
  return next;
}

export async function pendingImageCount(): Promise<number> {
  const manifest = await getImageManifest();
  return Object.values(manifest).filter((i) => !i.src).length;
}

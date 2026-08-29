import "server-only";

import { MEDIA_BUCKET } from "./config";
import { NotConfiguredError } from "./errors";
import { isSupabaseConfigured } from "./config";
import { serverClient } from "./supabase";

const MAX_BYTES = 8 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
const EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function safeName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export async function uploadMedia(file: File): Promise<{ url: string; path: string }> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  if (!ALLOWED.has(file.type)) throw new Error("Use a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX_BYTES) throw new Error("That image is over 8 MB.");

  const ext = EXT[file.type];
  const base = safeName(file.name) || "photo";
  const path = `${Date.now().toString(36)}-${base}.${ext}`;

  const sb = serverClient();
  const { error } = await sb.storage.from(MEDIA_BUCKET).upload(path, file, {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw error;

  const { data } = sb.storage.from(MEDIA_BUCKET).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

export type MediaFile = { name: string; url: string; size: number; createdAt: string | null };

export async function listMedia(): Promise<MediaFile[]> {
  if (!isSupabaseConfigured()) return [];
  const sb = serverClient();
  const { data, error } = await sb.storage
    .from(MEDIA_BUCKET)
    .list("", { limit: 500, sortBy: { column: "created_at", order: "desc" } });
  if (error) throw error;
  return (data ?? [])
    .filter((f) => f.id) // skip folder placeholders
    .map((f) => ({
      name: f.name,
      url: sb.storage.from(MEDIA_BUCKET).getPublicUrl(f.name).data.publicUrl,
      size: (f.metadata?.size as number) ?? 0,
      createdAt: f.created_at ?? null,
    }));
}

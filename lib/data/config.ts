/**
 * Central read of the Supabase / admin environment. Safe to import anywhere
 * (no secrets are exported — only booleans and the public URL).
 */

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export function isSupabaseConfigured(): boolean {
  return SUPABASE_URL.length > 0 && SERVICE_ROLE_KEY.length > 0;
}

export function isAdminConfigured(): boolean {
  return (
    (process.env.ADMIN_PASSWORD ?? "").length > 0 &&
    (process.env.ADMIN_SESSION_SECRET ?? "").length > 0
  );
}

/** The storage bucket public base, e.g. https://xxx.supabase.co/storage/v1/object/public/media */
export const MEDIA_BUCKET = "media";
export function mediaPublicBase(): string {
  return SUPABASE_URL
    ? `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}`
    : "";
}

/** Host portion for next.config images.remotePatterns hints / validation. */
export function supabaseHost(): string | null {
  try {
    return SUPABASE_URL ? new URL(SUPABASE_URL).host : null;
  } catch {
    return null;
  }
}

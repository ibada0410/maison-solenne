/** Thrown by write paths when Supabase env vars are absent. Reads never throw —
 *  they fall back to the committed seed JSON. */
export class NotConfiguredError extends Error {
  constructor() {
    super(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to enable editing.",
    );
    this.name = "NotConfiguredError";
  }
}

export function isNotConfigured(e: unknown): e is NotConfiguredError {
  return e instanceof NotConfiguredError || (e as { name?: string })?.name === "NotConfiguredError";
}

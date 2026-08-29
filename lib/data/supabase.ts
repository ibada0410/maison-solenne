import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL, isSupabaseConfigured } from "./config";
import { NotConfiguredError } from "./errors";

let client: SupabaseClient | null = null;

/**
 * Service-role Supabase client. Server-only — never import this from a client
 * component. Row Level Security stays fully closed; all access is via this key.
 */
export function serverClient(): SupabaseClient {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  if (!client) {
    client = createClient(SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY as string, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { headers: { "x-application": "maison-solenne-admin" } },
    });
  }
  return client;
}

export { isSupabaseConfigured };

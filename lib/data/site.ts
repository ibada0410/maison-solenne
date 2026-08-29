import "server-only";

import { cache } from "react";
import type { FooterConfig, NavItem, SiteConfig, SiteMeta } from "@/content/types";
import { isSupabaseConfigured } from "./config";
import { NotConfiguredError, isNotConfigured } from "./errors";
import { seedSite } from "./seed";
import { serverClient } from "./supabase";

const TABLE = "site_settings";
type Key = keyof SiteConfig; // "site" | "nav" | "footer"

let seedPromise: Promise<void> | null = null;
async function ensureSeeded() {
  if (!seedPromise) {
    seedPromise = (async () => {
      const sb = serverClient();
      const { count, error } = await sb.from(TABLE).select("*", { count: "exact", head: true });
      if (error) throw error;
      if ((count ?? 0) === 0) {
        const rows = (Object.keys(seedSite) as Key[]).map((key) => ({
          key,
          value: seedSite[key],
        }));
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

export const getSiteConfig = cache(async (): Promise<SiteConfig> => {
  if (!isSupabaseConfigured()) return seedSite;
  try {
    await ensureSeeded();
    const { data, error } = await serverClient().from(TABLE).select("key, value");
    if (error) throw error;
    const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
    return {
      site: (map.site ?? seedSite.site) as SiteMeta,
      nav: (map.nav ?? seedSite.nav) as NavItem[],
      footer: (map.footer ?? seedSite.footer) as FooterConfig,
    };
  } catch (e) {
    if (!isNotConfigured(e)) console.error("[data:site] read failed, serving seed —", e);
    return seedSite;
  }
});

export async function getSiteMeta(): Promise<SiteMeta> {
  return (await getSiteConfig()).site;
}

export async function updateSiteConfig(patch: Partial<SiteConfig>): Promise<void> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  const rows = (Object.keys(patch) as Key[]).map((key) => ({
    key,
    value: patch[key],
    updated_at: new Date().toISOString(),
  }));
  if (rows.length === 0) return;
  const { error } = await serverClient().from(TABLE).upsert(rows, { onConflict: "key" });
  if (error) throw error;
}

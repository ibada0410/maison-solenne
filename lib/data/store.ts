import "server-only";

import { serverClient } from "./supabase";
import { isSupabaseConfigured } from "./config";
import { NotConfiguredError, isNotConfigured } from "./errors";

/**
 * A tiny jsonb-keyed store shared by products / collections / journal. Each row
 * is `{ <keyField>: string, data: <the whole object>, sort: int }`. Filtering
 * and shaping happen in JS — the datasets are dozens of rows, not thousands.
 *
 * Reads never throw: without Supabase they return the committed seed. If
 * Supabase is connected but the table is empty, the seed is inserted once.
 */
export function makeStore<T extends Record<string, unknown>>(opts: {
  table: string;
  keyField: keyof T & string;
  seed: T[];
  sortOf: (item: T, index: number) => number;
}) {
  const { table, keyField, seed, sortOf } = opts;
  const col = keyField as string; // Supabase's column-name generics don't accept `keyof T & string`
  const seeded = [...seed].map((item, i) => ({ item, sort: sortOf(item, i) }));
  const seedSorted = () => [...seeded].sort((a, b) => a.sort - b.sort).map((r) => r.item);

  let seedPromise: Promise<void> | null = null;
  async function ensureSeeded() {
    if (!seedPromise) {
      seedPromise = (async () => {
        const sb = serverClient();
        const { count, error } = await sb
          .from(table)
          .select("*", { count: "exact", head: true });
        if (error) throw error;
        if ((count ?? 0) === 0) {
          const rows = seeded.map(({ item, sort }) => ({
            [keyField]: item[keyField],
            data: item,
            sort,
          }));
          const { error: insErr } = await sb.from(table).insert(rows);
          if (insErr) throw insErr;
        }
      })().catch((e) => {
        seedPromise = null; // let a later call retry
        throw e;
      });
    }
    return seedPromise;
  }

  async function readAll(): Promise<T[]> {
    if (!isSupabaseConfigured()) return seedSorted();
    try {
      await ensureSeeded();
      const { data, error } = await serverClient()
        .from(table)
        .select("data, sort")
        .order("sort", { ascending: true });
      if (error) throw error;
      return (data ?? []).map((r) => r.data as T);
    } catch (e) {
      if (isNotConfigured(e)) return seedSorted();
      console.error(`[data:${table}] read failed, serving seed —`, e);
      return seedSorted();
    }
  }

  async function upsert(item: T, sort?: number): Promise<void> {
    if (!isSupabaseConfigured()) throw new NotConfiguredError();
    const { error } = await serverClient()
      .from(table)
      .upsert(
        {
          [keyField]: item[keyField],
          data: item,
          ...(sort === undefined ? {} : { sort }),
          updated_at: new Date().toISOString(),
        },
        { onConflict: col },
      );
    if (error) throw error;
  }

  async function remove(key: string): Promise<void> {
    if (!isSupabaseConfigured()) throw new NotConfiguredError();
    const { error } = await serverClient().from(table).delete().eq(col, key);
    if (error) throw error;
  }

  async function reorder(keysInOrder: string[]): Promise<void> {
    if (!isSupabaseConfigured()) throw new NotConfiguredError();
    const sb = serverClient();
    await Promise.all(
      keysInOrder.map((key, i) =>
        sb.from(table).update({ sort: i, updated_at: new Date().toISOString() }).eq(col, key),
      ),
    );
  }

  return { readAll, upsert, remove, reorder };
}

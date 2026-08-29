import "server-only";

import { cache } from "react";
import type { JournalEntry } from "@/content/types";
import { seedJournal } from "./seed";
import { makeStore } from "./store";

// Newest first; `sort` mirrors the date so the admin can still hand-order.
const store = makeStore<JournalEntry>({
  table: "journal",
  keyField: "slug",
  seed: seedJournal,
  sortOf: (e) => -new Date(e.date).getTime(),
});

export const getJournal = cache(async (): Promise<JournalEntry[]> => store.readAll());

export async function getJournalEntry(slug: string): Promise<JournalEntry | undefined> {
  return (await getJournal()).find((e) => e.slug === slug);
}

export async function upsertJournalEntry(entry: JournalEntry): Promise<void> {
  return store.upsert(entry, -new Date(entry.date).getTime());
}

export async function deleteJournalEntry(slug: string): Promise<void> {
  return store.remove(slug);
}

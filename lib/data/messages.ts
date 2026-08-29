import "server-only";

import type { Message, MessageKind } from "@/content/types";
import { isSupabaseConfigured } from "./config";
import { NotConfiguredError } from "./errors";
import { serverClient } from "./supabase";

const TABLE = "messages";

type Row = {
  id: string;
  kind: MessageKind;
  payload: Record<string, string>;
  read: boolean;
  created_at: string;
};

const toMessage = (r: Row): Message => ({
  id: r.id,
  kind: r.kind,
  payload: r.payload ?? {},
  read: r.read,
  createdAt: r.created_at,
});

export async function getMessages(): Promise<Message[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await serverClient()
    .from(TABLE)
    .select("id, kind, payload, read, created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return (data as Row[]).map(toMessage);
}

export async function getUnreadCount(): Promise<number> {
  if (!isSupabaseConfigured()) return 0;
  const { count, error } = await serverClient()
    .from(TABLE)
    .select("*", { count: "exact", head: true })
    .eq("read", false);
  if (error) throw error;
  return count ?? 0;
}

/** Called from the public /api/contact route when a visitor submits a form. */
export async function createMessage(
  kind: MessageKind,
  payload: Record<string, string>,
): Promise<void> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  const { error } = await serverClient().from(TABLE).insert({ kind, payload });
  if (error) throw error;
}

export async function setMessageRead(id: string, read: boolean): Promise<void> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  const { error } = await serverClient().from(TABLE).update({ read }).eq("id", id);
  if (error) throw error;
}

export async function deleteMessage(id: string): Promise<void> {
  if (!isSupabaseConfigured()) throw new NotConfiguredError();
  const { error } = await serverClient().from(TABLE).delete().eq("id", id);
  if (error) throw error;
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { ImageManifest, JournalBlock, JournalEntry } from "@/content/types";
import { api, slugify } from "@/lib/admin-client";
import { Field, Input, SaveBar, Select, TextArea } from "./ui";
import { ImageSlotField } from "./ImageSlotField";

const CATEGORIES = ["Craft", "The House", "Stones", "Portrait"] as const;

export function JournalForm({
  initial,
  manifest,
  mode,
  canEdit,
}: {
  initial: JournalEntry;
  manifest: ImageManifest;
  mode: "create" | "edit";
  canEdit: boolean;
}) {
  const router = useRouter();
  const [e, setE] = useState<JournalEntry>(initial);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ text: string; kind: "ok" | "error" } | null>(null);
  const set = <K extends keyof JournalEntry>(k: K, v: JournalEntry[K]) => setE((x) => ({ ...x, [k]: v }));

  const setBlock = (i: number, patch: Partial<JournalBlock>) =>
    set("body", e.body.map((b, j) => (j === i ? ({ ...b, ...patch } as JournalBlock) : b)));
  const moveBlock = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= e.body.length) return;
    const next = e.body.slice();
    [next[i], next[j]] = [next[j], next[i]];
    set("body", next);
  };
  const addBlock = (type: JournalBlock["type"]) =>
    set("body", [...e.body, type === "quote" ? { type, text: "" } : { type, text: "" }]);

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const body: JournalEntry = {
        ...e,
        readingMinutes: Number(e.readingMinutes) || 1,
        body: e.body.filter((b) => b.text.trim()),
      };
      if (mode === "create") await api("/api/admin/journal", "POST", body);
      else await api(`/api/admin/journal/${initial.slug}`, "PUT", body);
      router.push("/admin/journal");
      router.refresh();
    } catch (err) {
      setMsg({ text: err instanceof Error ? err.message : "Save failed.", kind: "error" });
      setSaving(false);
    }
  }
  async function remove() {
    if (!confirm(`Delete “${initial.title}”?`)) return;
    setSaving(true);
    try {
      await api(`/api/admin/journal/${initial.slug}`, "DELETE");
      router.push("/admin/journal");
      router.refresh();
    } catch (err) {
      setMsg({ text: err instanceof Error ? err.message : "Delete failed.", kind: "error" });
      setSaving(false);
    }
  }

  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        {mode === "create" ? "New journal entry" : initial.title}
      </h1>
      <div className="admin-row">
        <Field label="Title">
          <Input
            value={e.title}
            onChange={(ev) =>
              setE((x) => ({
                ...x,
                title: ev.target.value,
                slug: slugTouched ? x.slug : slugify(ev.target.value),
              }))
            }
          />
        </Field>
        <Field label="Slug">
          <Input
            value={e.slug}
            onChange={(ev) => {
              setSlugTouched(true);
              set("slug", slugify(ev.target.value));
            }}
            style={{ fontFamily: "ui-monospace, monospace" }}
          />
        </Field>
      </div>
      <Field label="Standfirst (dek)">
        <TextArea value={e.dek} onChange={(ev) => set("dek", ev.target.value)} rows={2} />
      </Field>
      <div className="admin-row">
        <Field label="Category">
          <Select value={e.category} onChange={(ev) => set("category", ev.target.value as JournalEntry["category"])}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </Field>
        <Field label="Date">
          <Input type="date" value={e.date} onChange={(ev) => set("date", ev.target.value)} />
        </Field>
        <Field label="Reading minutes">
          <Input
            type="number"
            value={e.readingMinutes}
            onChange={(ev) => set("readingMinutes", Number(ev.target.value))}
          />
        </Field>
      </div>
      <div className="admin-field">
        <span>Hero image</span>
        <ImageSlotField slot={e.heroSlot} manifest={manifest} onSlotChange={(n) => set("heroSlot", n)} />
      </div>

      <div className="admin-field">
        <span>Body</span>
        {e.body.map((b, i) => (
          <div key={i} style={{ border: "1px solid var(--line)", padding: "0.7rem", marginBottom: "0.5rem", background: "#fff" }}>
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem", alignItems: "center" }}>
              <select
                className="admin-select"
                style={{ width: "auto" }}
                value={b.type}
                onChange={(ev) => setBlock(i, { type: ev.target.value as JournalBlock["type"] })}
              >
                <option value="p">Paragraph</option>
                <option value="h">Heading</option>
                <option value="quote">Pull quote</option>
              </select>
              <button type="button" className="admin-btn admin-btn--ghost" onClick={() => moveBlock(i, -1)}>↑</button>
              <button type="button" className="admin-btn admin-btn--ghost" onClick={() => moveBlock(i, 1)}>↓</button>
              <button
                type="button"
                className="admin-btn admin-btn--danger"
                style={{ marginLeft: "auto" }}
                onClick={() => set("body", e.body.filter((_, j) => j !== i))}
              >
                Remove
              </button>
            </div>
            <TextArea
              value={b.text}
              onChange={(ev) => setBlock(i, { text: ev.target.value })}
              rows={b.type === "h" ? 1 : 3}
            />
            {b.type === "quote" && (
              <Input
                placeholder="Attribution (optional)"
                value={b.who ?? ""}
                onChange={(ev) => setBlock(i, { who: ev.target.value } as Partial<JournalBlock>)}
                style={{ marginTop: "0.4rem" }}
              />
            )}
          </div>
        ))}
        <div style={{ display: "flex", gap: "0.4rem" }}>
          <button type="button" className="admin-btn admin-btn--ghost" onClick={() => addBlock("p")}>+ Paragraph</button>
          <button type="button" className="admin-btn admin-btn--ghost" onClick={() => addBlock("h")}>+ Heading</button>
          <button type="button" className="admin-btn admin-btn--ghost" onClick={() => addBlock("quote")}>+ Quote</button>
        </div>
      </div>

      {!canEdit && (
        <p className="admin-msg" data-kind="error">
          Connect Supabase to save changes.
        </p>
      )}
      <SaveBar
        onSave={save}
        onDelete={mode === "edit" ? remove : undefined}
        saving={saving}
        disabled={!canEdit || !e.title || !e.slug}
        message={msg?.text}
        messageKind={msg?.kind}
        deleteLabel="Delete entry"
      />
    </>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Collection, ImageManifest } from "@/content/types";
import { api, slugify } from "@/lib/admin-client";
import { Field, Input, SaveBar, TextArea } from "./ui";
import { ImageSlotField } from "./ImageSlotField";

export function CollectionForm({
  initial,
  manifest,
  mode,
  canEdit,
}: {
  initial: Collection;
  manifest: ImageManifest;
  mode: "create" | "edit";
  canEdit: boolean;
}) {
  const router = useRouter();
  const [c, setC] = useState<Collection>(initial);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ text: string; kind: "ok" | "error" } | null>(null);
  const set = <K extends keyof Collection>(k: K, v: Collection[K]) => setC((x) => ({ ...x, [k]: v }));

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const body = { ...c, order: Number(c.order) || 0 };
      if (mode === "create") await api("/api/admin/collections", "POST", body);
      else await api(`/api/admin/collections/${initial.slug}`, "PUT", body);
      router.push("/admin/collections");
      router.refresh();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : "Save failed.", kind: "error" });
      setSaving(false);
    }
  }
  async function remove() {
    if (!confirm(`Delete the ${initial.name} collection?`)) return;
    setSaving(true);
    try {
      await api(`/api/admin/collections/${initial.slug}`, "DELETE");
      router.push("/admin/collections");
      router.refresh();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : "Delete failed.", kind: "error" });
      setSaving(false);
    }
  }

  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        {mode === "create" ? "New collection" : initial.name}
      </h1>
      <div className="admin-row">
        <Field label="Name">
          <Input
            value={c.name}
            onChange={(e) =>
              setC((x) => ({ ...x, name: e.target.value, slug: slugTouched ? x.slug : slugify(e.target.value) }))
            }
          />
        </Field>
        <Field label="Slug">
          <Input
            value={c.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
            style={{ fontFamily: "ui-monospace, monospace" }}
          />
        </Field>
        <Field label="Order" hint="Lower shows first.">
          <Input type="number" value={c.order} onChange={(e) => set("order", Number(e.target.value))} />
        </Field>
      </div>
      <Field label="Eyebrow" hint="Small label above the name, e.g. “The signature”.">
        <Input value={c.eyebrow} onChange={(e) => set("eyebrow", e.target.value)} />
      </Field>
      <Field label="Tagline">
        <Input value={c.tagline} onChange={(e) => set("tagline", e.target.value)} />
      </Field>
      <Field label="Description">
        <TextArea value={c.description} onChange={(e) => set("description", e.target.value)} rows={5} />
      </Field>
      <div className="admin-field">
        <span>Hero image</span>
        <ImageSlotField
          slot={c.heroSlot}
          manifest={manifest}
          onSlotChange={(next) => set("heroSlot", next)}
        />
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
        disabled={!canEdit || !c.name || !c.slug}
        message={msg?.text}
        messageKind={msg?.kind}
        deleteLabel="Delete collection"
      />
    </>
  );
}

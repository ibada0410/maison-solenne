"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Collection, ImageManifest, Product } from "@/content/types";
import { api, slugify } from "@/lib/admin-client";
import { Field, Input, Repeatable, SaveBar, Select, TextArea } from "./ui";
import { ImageSlotField } from "./ImageSlotField";

const CATEGORIES = ["rings", "necklaces", "earrings", "bracelets"] as const;
const FINENESS = ["750", "950", "925"] as const;

export function ProductForm({
  initial,
  collections,
  manifest,
  mode,
  canEdit,
}: {
  initial: Product;
  collections: Collection[];
  manifest: ImageManifest;
  mode: "create" | "edit";
  canEdit: boolean;
}) {
  const router = useRouter();
  const [p, setP] = useState<Product>(initial);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ text: string; kind: "ok" | "error" } | null>(null);

  const set = <K extends keyof Product>(k: K, v: Product[K]) => setP((x) => ({ ...x, [k]: v }));

  function onName(name: string) {
    setP((x) => ({
      ...x,
      name,
      slug: slugTouched ? x.slug : slugify(name),
    }));
  }

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      const body: Product = {
        ...p,
        price: Number(p.price) || 0,
        details: p.details.filter((d) => d.trim()),
        sizes: (p.sizes ?? []).filter((s) => s.trim()),
        images: p.images.map((s) => s.trim()).filter(Boolean),
      };
      if (mode === "create") {
        await api("/api/admin/products", "POST", body);
      } else {
        await api(`/api/admin/products/${initial.slug}`, "PUT", body);
      }
      router.push("/admin/products");
      router.refresh();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : "Save failed.", kind: "error" });
      setSaving(false);
    }
  }

  async function remove() {
    if (!confirm(`Delete “${initial.name}”? This cannot be undone.`)) return;
    setSaving(true);
    try {
      await api(`/api/admin/products/${initial.slug}`, "DELETE");
      router.push("/admin/products");
      router.refresh();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : "Delete failed.", kind: "error" });
      setSaving(false);
    }
  }

  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        {mode === "create" ? "New product" : initial.name}
      </h1>

      <div className="admin-row">
        <Field label="Name">
          <Input value={p.name} onChange={(e) => onName(e.target.value)} />
        </Field>
        <Field label="Slug" hint="Used in the URL. Auto-fills from the name.">
          <Input
            value={p.slug}
            onChange={(e) => {
              setSlugTouched(true);
              set("slug", slugify(e.target.value));
            }}
            style={{ fontFamily: "ui-monospace, monospace" }}
          />
        </Field>
      </div>

      <div className="admin-row">
        <Field label="Collection">
          <Select value={p.collection} onChange={(e) => set("collection", e.target.value)}>
            {collections.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Category">
          <Select value={p.category} onChange={(e) => set("category", e.target.value as Product["category"])}>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </Select>
        </Field>
        <Field label="Fineness" hint="750 = 18k gold, 950 = platinum, 925 = silver">
          <Select value={p.fineness} onChange={(e) => set("fineness", e.target.value as Product["fineness"])}>
            {FINENESS.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </Select>
        </Field>
        <Field label="Price (PKR)">
          <Input
            type="number"
            value={p.price}
            onChange={(e) => set("price", Number(e.target.value))}
          />
        </Field>
      </div>

      <div className="admin-row">
        <Field label="Metal">
          <Input value={p.metal} onChange={(e) => set("metal", e.target.value)} />
        </Field>
        <Field label="Stones" hint="Write “None” if there are no stones.">
          <Input value={p.stones} onChange={(e) => set("stones", e.target.value)} />
        </Field>
      </div>

      <Field label="One-line" hint="Shown under the name on the product page.">
        <Input value={p.line} onChange={(e) => set("line", e.target.value)} />
      </Field>

      <Field label="Description">
        <TextArea value={p.description} onChange={(e) => set("description", e.target.value)} rows={5} />
      </Field>

      <Repeatable label="Details" values={p.details} onChange={(v) => set("details", v)} placeholder="18k solid gold, hand-finished" />
      <Repeatable
        label="Sizes / lengths"
        values={p.sizes ?? []}
        onChange={(v) => set("sizes", v)}
        placeholder="7"
      />

      <div className="admin-field">
        <span>Photographs</span>
        <p className="admin-note" style={{ marginBottom: "0.5rem" }}>
          Each row is an image slot. Upload a photo, or manage everything from the Media page. The
          first slot is the lead image.
        </p>
        {p.images.map((slot, i) => (
          <ImageSlotField
            key={i}
            slot={slot}
            manifest={manifest}
            onSlotChange={(next) => set("images", p.images.map((s, j) => (j === i ? next : s)))}
            onRemove={() => set("images", p.images.filter((_, j) => j !== i))}
          />
        ))}
        <button
          type="button"
          className="admin-btn admin-btn--ghost"
          onClick={() => set("images", [...p.images, `product.${p.slug || "piece"}.${p.images.length + 1}`])}
        >
          + Add image slot
        </button>
      </div>

      <Field label="Featured on the homepage">
        <label style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <input
            type="checkbox"
            checked={Boolean(p.featured)}
            onChange={(e) => set("featured", e.target.checked)}
          />
          <span>Show this piece in the homepage “featured” sequence</span>
        </label>
      </Field>

      {!canEdit && (
        <p className="admin-msg" data-kind="error">
          Connect Supabase to save changes.
        </p>
      )}
      <SaveBar
        onSave={save}
        onDelete={mode === "edit" ? remove : undefined}
        saving={saving}
        disabled={!canEdit || !p.name || !p.slug}
        message={msg?.text}
        messageKind={msg?.kind}
        deleteLabel="Delete product"
      />
    </>
  );
}

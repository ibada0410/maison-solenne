"use client";

import { useMemo, useState } from "react";
import type { ImageManifest } from "@/content/types";
import { ImageSlotField } from "./ImageSlotField";

const GROUPS: { label: string; test: (slot: string) => boolean }[] = [
  { label: "Homepage & editorial", test: (s) => /^(hero|nav|signature|showcase|craft|story|campaign)\b/.test(s) },
  { label: "Collections", test: (s) => s.startsWith("collection.") },
  { label: "Products", test: (s) => s.startsWith("product.") },
  { label: "Journal", test: (s) => s.startsWith("journal.") },
];

export function MediaLibrary({
  manifest,
  canEdit,
}: {
  manifest: ImageManifest;
  canEdit: boolean;
}) {
  const [q, setQ] = useState("");
  const [onlyMissing, setOnlyMissing] = useState(false);

  const slots = useMemo(() => Object.keys(manifest).sort(), [manifest]);
  const filtered = slots.filter((s) => {
    if (q && !s.toLowerCase().includes(q.toLowerCase()) && !manifest[s].alt.toLowerCase().includes(q.toLowerCase()))
      return false;
    if (onlyMissing && manifest[s].src) return false;
    return true;
  });

  return (
    <>
      <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap" }}>
        <input
          className="admin-input"
          placeholder="Filter slots…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          style={{ maxWidth: "20rem" }}
        />
        <label style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
          <input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} />
          <span className="admin-note">Only slots without a photo</span>
        </label>
      </div>

      {!canEdit && (
        <p className="admin-msg" data-kind="error" style={{ marginBottom: "1rem" }}>
          Connect Supabase to upload and assign photography.
        </p>
      )}

      {GROUPS.map((g) => {
        const groupSlots = filtered.filter((s) => g.test(s));
        if (groupSlots.length === 0) return null;
        return (
          <section key={g.label} style={{ marginBottom: "2rem" }}>
            <h2 className="admin-h1" style={{ fontSize: "1rem", marginBottom: "0.6rem" }}>
              {g.label} <span className="admin-note">({groupSlots.length})</span>
            </h2>
            {groupSlots.map((slot) => (
              <ImageSlotField
                key={slot}
                slot={slot}
                manifest={manifest}
                canEditSlot={false}
                showNote
                allowUnassign
              />
            ))}
          </section>
        );
      })}
    </>
  );
}

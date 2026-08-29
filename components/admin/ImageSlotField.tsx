"use client";

import { useRef, useState } from "react";
import type { ImageManifest } from "@/content/types";
import { api } from "@/lib/admin-client";

/**
 * Shows the photo currently assigned to an image slot and lets the admin upload
 * a replacement. The slot key itself is editable (advanced) via `onSlotChange`.
 */
export function ImageSlotField({
  slot,
  manifest,
  onSlotChange,
  onRemove,
  canEditSlot = true,
  showNote = false,
  allowUnassign = false,
}: {
  slot: string;
  manifest: ImageManifest;
  onSlotChange?: (next: string) => void;
  onRemove?: () => void;
  canEditSlot?: boolean;
  showNote?: boolean;
  allowUnassign?: boolean;
}) {
  const entry = manifest[slot];
  const fileRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState<string | null>(entry?.src ?? null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function unassign() {
    setBusy(true);
    setErr("");
    try {
      await api("/api/admin/media/assign", "PUT", { slot, src: null, alt: entry?.alt, note: entry?.note });
      setSrc(null);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed.");
    } finally {
      setBusy(false);
    }
  }

  async function upload(file: File) {
    setBusy(true);
    setErr("");
    try {
      const form = new FormData();
      form.append("file", file);
      const { url } = await api<{ url: string }>("/api/admin/media", "POST", form);
      await api("/api/admin/media/assign", "PUT", {
        slot,
        src: url,
        alt: entry?.alt,
        note: entry?.note,
      });
      setSrc(url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "0.75rem",
        alignItems: "flex-start",
        border: "1px solid var(--line)",
        padding: "0.6rem",
        marginBottom: "0.5rem",
        background: "#fff",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="admin-thumb" src={src ?? "/img/placeholder.svg"} alt="" width={44} height={44} />
      <div style={{ flex: 1 }}>
        <input
          className="admin-input"
          value={slot}
          readOnly={!canEditSlot || !onSlotChange}
          onChange={(e) => onSlotChange?.(e.target.value)}
          style={{ fontFamily: "ui-monospace, monospace", fontSize: "0.8rem" }}
        />
        <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.4rem", flexWrap: "wrap" }}>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
          >
            {busy ? "Uploading…" : src ? "Replace photo" : "Upload photo"}
          </button>
          {allowUnassign && src && (
            <button type="button" className="admin-btn admin-btn--ghost" disabled={busy} onClick={unassign}>
              Clear
            </button>
          )}
          {onRemove && (
            <button type="button" className="admin-btn admin-btn--danger" onClick={onRemove}>
              Remove slot
            </button>
          )}
        </div>
        {showNote && entry?.note && (
          <p className="admin-note" style={{ marginTop: "0.35rem" }}>
            {entry.note}
          </p>
        )}
        {err && (
          <p className="admin-msg" data-kind="error" style={{ marginTop: "0.35rem" }}>
            {err}
          </p>
        )}
        {!src && !err && <p className="admin-note" style={{ marginTop: "0.35rem" }}>Placeholder — no photo yet.</p>}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        hidden
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void upload(f);
          e.target.value = "";
        }}
      />
    </div>
  );
}

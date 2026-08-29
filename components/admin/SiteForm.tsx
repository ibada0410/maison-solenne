"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FooterColumn, NavChild, NavItem, SiteConfig, SiteMeta } from "@/content/types";
import { api } from "@/lib/admin-client";
import { Field, Input, SaveBar, TextArea } from "./ui";

function LinkRows({
  label,
  rows,
  onChange,
}: {
  label: string;
  rows: NavChild[];
  onChange: (r: NavChild[]) => void;
}) {
  const set = (i: number, patch: Partial<NavChild>) =>
    onChange(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className="admin-field">
      <span>{label}</span>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem" }}>
          <input
            className="admin-input"
            placeholder="Label"
            value={r.label}
            onChange={(e) => set(i, { label: e.target.value })}
          />
          <input
            className="admin-input"
            placeholder="/href"
            value={r.href}
            onChange={(e) => set(i, { href: e.target.value })}
            style={{ fontFamily: "ui-monospace, monospace" }}
          />
          <button
            type="button"
            className="admin-btn admin-btn--danger"
            onClick={() => onChange(rows.filter((_, j) => j !== i))}
          >
            ✕
          </button>
        </div>
      ))}
      <button
        type="button"
        className="admin-btn admin-btn--ghost"
        onClick={() => onChange([...rows, { label: "", href: "" }])}
      >
        + Add link
      </button>
    </div>
  );
}

export function SiteForm({ initial, canEdit }: { initial: SiteConfig; canEdit: boolean }) {
  const router = useRouter();
  const [site, setSite] = useState<SiteMeta>(initial.site);
  const [nav, setNav] = useState<NavItem[]>(initial.nav);
  const [footer, setFooter] = useState(initial.footer);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ text: string; kind: "ok" | "error" } | null>(null);
  const sm = <K extends keyof SiteMeta>(k: K, v: SiteMeta[K]) => setSite((x) => ({ ...x, [k]: v }));

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      await api("/api/admin/site", "PUT", { site, nav, footer });
      setMsg({ text: "Saved. The site updates on the next page load.", kind: "ok" });
      router.refresh();
    } catch (e) {
      setMsg({ text: e instanceof Error ? e.message : "Save failed.", kind: "error" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        Site &amp; navigation
      </h1>

      <h2 className="admin-h1" style={{ fontSize: "1.05rem", marginTop: "1.5rem" }}>
        The house
      </h2>
      <div className="admin-row">
        <Field label="Name" hint="Short name, used in prose.">
          <Input value={site.name} onChange={(e) => sm("name", e.target.value)} />
        </Field>
        <Field label="Legal name">
          <Input value={site.legalName} onChange={(e) => sm("legalName", e.target.value)} />
        </Field>
        <Field label="Wordmark" hint="How it's set in the header, usually all caps.">
          <Input value={site.wordmark} onChange={(e) => sm("wordmark", e.target.value)} />
        </Field>
      </div>
      <div className="admin-row">
        <Field label="Tagline">
          <Input value={site.tagline} onChange={(e) => sm("tagline", e.target.value)} />
        </Field>
        <Field label="Supporting line">
          <Input value={site.support} onChange={(e) => sm("support", e.target.value)} />
        </Field>
      </div>
      <Field label="Description" hint="Used for search engines and social shares.">
        <TextArea value={site.description} onChange={(e) => sm("description", e.target.value)} rows={2} />
      </Field>
      <div className="admin-row">
        <Field label="Site URL">
          <Input value={site.url} onChange={(e) => sm("url", e.target.value)} />
        </Field>
        <Field label="Locale">
          <Input value={site.locale} onChange={(e) => sm("locale", e.target.value)} />
        </Field>
        <Field label="City / origin">
          <Input value={site.founded} onChange={(e) => sm("founded", e.target.value)} />
        </Field>
      </div>

      <h2 className="admin-h1" style={{ fontSize: "1.05rem", marginTop: "2rem" }}>
        Header menu
      </h2>
      {nav.map((item, i) => (
        <div
          key={i}
          style={{ border: "1px solid var(--line)", padding: "0.8rem", marginBottom: "0.6rem", background: "#fff" }}
        >
          <div style={{ display: "flex", gap: "0.4rem" }}>
            <input
              className="admin-input"
              placeholder="Label"
              value={item.label}
              onChange={(e) => setNav(nav.map((n, j) => (j === i ? { ...n, label: e.target.value } : n)))}
            />
            <input
              className="admin-input"
              placeholder="/href"
              value={item.href}
              onChange={(e) => setNav(nav.map((n, j) => (j === i ? { ...n, href: e.target.value } : n)))}
              style={{ fontFamily: "ui-monospace, monospace" }}
            />
            <button
              type="button"
              className="admin-btn admin-btn--danger"
              onClick={() => setNav(nav.filter((_, j) => j !== i))}
            >
              ✕
            </button>
          </div>
          {item.panel && (
            <details style={{ marginTop: "0.6rem" }}>
              <summary className="admin-note">Mega-menu panel (advanced)</summary>
              <TextArea
                style={{ marginTop: "0.4rem", fontFamily: "ui-monospace, monospace", fontSize: "0.8rem" }}
                rows={8}
                defaultValue={JSON.stringify(item.panel, null, 2)}
                onBlur={(e) => {
                  try {
                    const panel = JSON.parse(e.target.value);
                    setNav(nav.map((n, j) => (j === i ? { ...n, panel } : n)));
                    setMsg(null);
                  } catch {
                    setMsg({ text: `Menu panel for “${item.label}” is not valid JSON.`, kind: "error" });
                  }
                }}
              />
            </details>
          )}
        </div>
      ))}
      <button
        type="button"
        className="admin-btn admin-btn--ghost"
        onClick={() => setNav([...nav, { label: "", href: "" }])}
      >
        + Add menu item
      </button>

      <h2 className="admin-h1" style={{ fontSize: "1.05rem", marginTop: "2rem" }}>
        Footer
      </h2>
      <Field label="Footer note">
        <Input value={footer.note} onChange={(e) => setFooter({ ...footer, note: e.target.value })} />
      </Field>
      {footer.columns.map((col: FooterColumn, i: number) => (
        <div
          key={i}
          style={{ border: "1px solid var(--line)", padding: "0.8rem", marginBottom: "0.6rem", background: "#fff" }}
        >
          <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.5rem" }}>
            <input
              className="admin-input"
              placeholder="Column heading"
              value={col.heading}
              onChange={(e) =>
                setFooter({
                  ...footer,
                  columns: footer.columns.map((c, j) => (j === i ? { ...c, heading: e.target.value } : c)),
                })
              }
            />
            <button
              type="button"
              className="admin-btn admin-btn--danger"
              onClick={() => setFooter({ ...footer, columns: footer.columns.filter((_, j) => j !== i) })}
            >
              Remove column
            </button>
          </div>
          <LinkRows
            label="Links"
            rows={col.links}
            onChange={(links) =>
              setFooter({
                ...footer,
                columns: footer.columns.map((c, j) => (j === i ? { ...c, links } : c)),
              })
            }
          />
        </div>
      ))}
      <button
        type="button"
        className="admin-btn admin-btn--ghost"
        onClick={() => setFooter({ ...footer, columns: [...footer.columns, { heading: "", links: [] }] })}
      >
        + Add footer column
      </button>

      <LinkRows
        label="Legal links"
        rows={footer.legal}
        onChange={(legal) => setFooter({ ...footer, legal })}
      />
      <LinkRows
        label="Social links"
        rows={footer.social}
        onChange={(social) => setFooter({ ...footer, social })}
      />

      {!canEdit && (
        <p className="admin-msg" data-kind="error">
          Connect Supabase to save changes.
        </p>
      )}
      <SaveBar
        onSave={save}
        saving={saving}
        disabled={!canEdit}
        message={msg?.text}
        messageKind={msg?.kind}
      />
    </>
  );
}

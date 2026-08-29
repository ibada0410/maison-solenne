"use client";

import Link from "next/link";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {children}
      {hint && (
        <span className="admin-note" style={{ marginTop: "0.3rem", display: "block" }}>
          {hint}
        </span>
      )}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`admin-input ${props.className ?? ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`admin-textarea ${props.className ?? ""}`} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`admin-select ${props.className ?? ""}`} />;
}

/** Editable list of short strings (details, sizes, etc.). */
export function Repeatable({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  const set = (i: number, v: string) => onChange(values.map((x, j) => (j === i ? v : x)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= values.length) return;
    const next = values.slice();
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="admin-field">
      <span>{label}</span>
      {values.map((v, i) => (
        <div key={i} style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem" }}>
          <input
            className="admin-input"
            value={v}
            placeholder={placeholder}
            onChange={(e) => set(i, e.target.value)}
          />
          <button type="button" className="admin-btn admin-btn--ghost" onClick={() => move(i, -1)} aria-label="Move up">
            ↑
          </button>
          <button type="button" className="admin-btn admin-btn--ghost" onClick={() => move(i, 1)} aria-label="Move down">
            ↓
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--danger"
            onClick={() => onChange(values.filter((_, j) => j !== i))}
            aria-label="Remove"
          >
            ✕
          </button>
        </div>
      ))}
      <button type="button" className="admin-btn admin-btn--ghost" onClick={() => onChange([...values, ""])}>
        + Add
      </button>
    </div>
  );
}

export function SaveBar({
  onSave,
  onDelete,
  saving,
  message,
  messageKind,
  disabled,
  deleteLabel = "Delete",
}: {
  onSave: () => void;
  onDelete?: () => void;
  saving: boolean;
  message?: string;
  messageKind?: "ok" | "error";
  disabled?: boolean;
  deleteLabel?: string;
}) {
  return (
    <div className="admin-savebar">
      <button type="button" className="admin-btn" onClick={onSave} disabled={saving || disabled}>
        {saving ? "Saving…" : "Save changes"}
      </button>
      {onDelete && (
        <button type="button" className="admin-btn admin-btn--danger" onClick={onDelete} disabled={saving}>
          {deleteLabel}
        </button>
      )}
      {message && (
        <span className="admin-msg" data-kind={messageKind}>
          {message}
        </span>
      )}
    </div>
  );
}

export function Toolbar({ title, action }: { title: string; action?: { href: string; label: string } }) {
  return (
    <div className="admin-toolbar">
      <h1 className="admin-h1" style={{ fontSize: "1.5rem", margin: 0 }}>
        {title}
      </h1>
      {action && (
        <Link href={action.href} className="admin-btn">
          {action.label}
        </Link>
      )}
    </div>
  );
}

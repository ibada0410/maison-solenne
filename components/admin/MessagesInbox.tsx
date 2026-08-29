"use client";

import { Fragment, useState } from "react";
import type { Message } from "@/content/types";
import { api } from "@/lib/admin-client";

export function MessagesInbox({ initial }: { initial: Message[] }) {
  const [messages, setMessages] = useState(initial);
  const [openId, setOpenId] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  async function toggleRead(m: Message) {
    setBusy(m.id);
    try {
      await api(`/api/admin/messages/${m.id}`, "PATCH", { read: !m.read });
      setMessages((xs) => xs.map((x) => (x.id === m.id ? { ...x, read: !x.read } : x)));
    } finally {
      setBusy(null);
    }
  }
  async function remove(m: Message) {
    if (!confirm("Delete this message?")) return;
    setBusy(m.id);
    try {
      await api(`/api/admin/messages/${m.id}`, "DELETE");
      setMessages((xs) => xs.filter((x) => x.id !== m.id));
    } finally {
      setBusy(null);
    }
  }

  if (messages.length === 0) return <p className="admin-note">No messages yet.</p>;

  return (
    <table className="admin-table">
      <thead>
        <tr>
          <th style={{ width: 110 }}>Type</th>
          <th>From</th>
          <th>Received</th>
          <th style={{ width: 160 }} />
        </tr>
      </thead>
      <tbody>
        {messages.map((m) => (
          <Fragment key={m.id}>
            <tr style={{ fontWeight: m.read ? 400 : 600 }}>
              <td>
                <span className="admin-tag">{m.kind}</span>
              </td>
              <td>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  style={{ border: 0, padding: 0 }}
                  onClick={() => setOpenId(openId === m.id ? null : m.id)}
                >
                  {m.payload.name || m.payload.email || "—"}
                </button>
              </td>
              <td className="admin-note">{new Date(m.createdAt).toLocaleString("en-GB")}</td>
              <td style={{ textAlign: "right" }}>
                <button
                  type="button"
                  className="admin-btn admin-btn--ghost"
                  disabled={busy === m.id}
                  onClick={() => toggleRead(m)}
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
                >
                  {m.read ? "Mark unread" : "Mark read"}
                </button>{" "}
                <button
                  type="button"
                  className="admin-btn admin-btn--danger"
                  disabled={busy === m.id}
                  onClick={() => remove(m)}
                  style={{ padding: "0.25rem 0.5rem", fontSize: "0.75rem" }}
                >
                  Delete
                </button>
              </td>
            </tr>
            {openId === m.id && (
              <tr>
                <td colSpan={4} style={{ background: "#faf8f2" }}>
                  <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "120px 1fr", gap: "0.3rem 1rem" }}>
                    {Object.entries(m.payload).map(([k, v]) => (
                      <div key={k} style={{ display: "contents" }}>
                        <dt className="admin-note" style={{ textTransform: "capitalize" }}>
                          {k}
                        </dt>
                        <dd style={{ margin: 0 }}>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}

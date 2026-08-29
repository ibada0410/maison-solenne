"use client";

import { useState } from "react";
import styles from "./account.module.css";

/**
 * Posts to /api/contact, which files the request in the admin Messages inbox
 * (when Supabase is connected) and always acknowledges in the house voice.
 */
export function AppointmentForm() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "appointment",
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          intent: String(fd.get("when") ?? ""),
          message: String(fd.get("note") ?? ""),
          company: String(fd.get("company") ?? ""),
        }),
      });
      if (!res.ok) {
        const b = await res.json().catch(() => ({}));
        throw new Error(b.error ?? "Something went wrong.");
      }
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <div className={styles.sent} role="status">
        <p className="u-serif">Thank you.</p>
        <p>
          We have your request. Someone from the house will write to you within two working days to
          find a time. If it is urgent, call the studio on the number below.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit}>
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1 }}
      />
      <div className={styles.field}>
        <label htmlFor="ap-name" className="u-eyebrow">
          Name
        </label>
        <input id="ap-name" name="name" type="text" required autoComplete="name" />
      </div>
      <div className={styles.field}>
        <label htmlFor="ap-email" className="u-eyebrow">
          Email
        </label>
        <input id="ap-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className={styles.field}>
        <label htmlFor="ap-when" className="u-eyebrow">
          Rough timing
        </label>
        <input id="ap-when" name="when" type="text" placeholder="A weekday afternoon, next month…" />
      </div>
      <div className={styles.field}>
        <label htmlFor="ap-note" className="u-eyebrow">
          Anything we should know
        </label>
        <textarea id="ap-note" name="note" rows={4} />
      </div>
      <button type="submit" className={styles.submit} data-cursor disabled={busy}>
        {busy ? "Sending…" : "Request an appointment"}
      </button>
      {error && (
        <p role="alert" style={{ marginTop: "1rem", color: "#9a2c2c", fontSize: "0.85rem" }}>
          {error}
        </p>
      )}
    </form>
  );
}

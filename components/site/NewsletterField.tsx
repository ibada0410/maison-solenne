"use client";

import { useState } from "react";
import styles from "./Footer.module.css";

/**
 * Front-of-house only — no list is stored. On submit it just acknowledges,
 * in the house voice, and clears.
 */
export function NewsletterField() {
  const [value, setValue] = useState("");
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    const email = value.trim();
    setDone(true);
    setValue("");
    window.setTimeout(() => setDone(false), 6000);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "newsletter", email }),
      });
    } catch {
      /* the acknowledgement already showed; a dropped signup is not worth alarming over */
    }
  }

  return (
    <form className={styles.news} onSubmit={submit}>
      <label htmlFor="news-email" className="u-eyebrow">
        Correspondence
      </label>
      <div className={styles.newsRow}>
        <input
          id="news-email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={styles.newsInput}
        />
        <button type="submit" className={styles.newsBtn} data-cursor>
          Subscribe
        </button>
      </div>
      <p className={styles.newsMsg} aria-live="polite">
        {done ? "Noted. We write rarely, and only when there is something to say." : " "}
      </p>
    </form>
  );
}

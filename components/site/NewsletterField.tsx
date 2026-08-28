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

  return (
    <form
      className={styles.news}
      onSubmit={(e) => {
        e.preventDefault();
        if (!value.trim()) return;
        setDone(true);
        setValue("");
        window.setTimeout(() => setDone(false), 6000);
      }}
    >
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

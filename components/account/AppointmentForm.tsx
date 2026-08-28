"use client";

import { useState } from "react";
import styles from "./account.module.css";

/**
 * Front-of-house only. Nothing is transmitted or stored — on submit it
 * acknowledges in the house voice. A real booking backend slots in here later.
 */
export function AppointmentForm() {
  const [sent, setSent] = useState(false);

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
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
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
      <button type="submit" className={styles.submit} data-cursor>
        Request an appointment
      </button>
    </form>
  );
}

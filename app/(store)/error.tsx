"use client";

import { useEffect } from "react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      className="u-container u-page"
      style={{
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: "1.25rem",
        maxWidth: "36rem",
      }}
    >
      <h1 style={{ fontSize: "var(--fs-display-m)" }}>Something went wrong at our end.</h1>
      <p className="u-lead">The page didn&rsquo;t load as it should. Try once more.</p>
      <button
        type="button"
        onClick={reset}
        style={{
          alignSelf: "flex-start",
          padding: "0.9rem 1.75rem",
          background: "var(--ink)",
          color: "var(--ivory)",
          fontSize: "0.76rem",
          letterSpacing: "0.16em",
          textTransform: "uppercase",
        }}
      >
        Reload
      </button>
    </div>
  );
}

import Link from "next/link";

/** Root 404 — shown only for paths outside the storefront (which has its own
 *  styled not-found). Kept deliberately plain. */
export default function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--font-sans, system-ui)",
        background: "var(--ivory, #f4f1ea)",
        color: "var(--ink, #0b0b0a)",
        textAlign: "center",
        padding: "2rem",
      }}
    >
      <div>
        <p style={{ fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
          404
        </p>
        <p style={{ margin: "0.75rem 0 1.5rem", fontSize: "1.1rem" }}>This page doesn&rsquo;t exist.</p>
        <Link href="/" style={{ textDecoration: "underline" }}>
          Return home
        </Link>
      </div>
    </div>
  );
}

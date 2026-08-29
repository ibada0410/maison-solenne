import Link from "next/link";
import { AssayMark } from "@/components/ui/AssayMark";

export default function NotFound() {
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
      <AssayMark size={22} letter="0" />
      <h1 style={{ fontSize: "var(--fs-display-l)" }}>This page isn&rsquo;t part of the collection.</h1>
      <p className="u-lead">
        The link may be old, or the piece may have moved. The doors are still open.
      </p>
      <p style={{ display: "flex", gap: "1.5rem", marginTop: "0.5rem" }}>
        <Link href="/" className="u-underline">
          Home
        </Link>
        <Link href="/jewelry" className="u-underline">
          All jewelry
        </Link>
        <Link href="/collections" className="u-underline">
          Collections
        </Link>
      </p>
    </div>
  );
}

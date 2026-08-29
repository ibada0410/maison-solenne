"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function LogoutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      className="admin-btn admin-btn--ghost"
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await fetch("/api/admin/auth/logout", { method: "POST" });
        router.replace("/admin/login");
        router.refresh();
      }}
      style={{ padding: "0.35rem 0.7rem", fontSize: "0.78rem" }}
    >
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}

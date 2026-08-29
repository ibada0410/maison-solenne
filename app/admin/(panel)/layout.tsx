import Link from "next/link";
import { getUnreadCount, isSupabaseConfigured } from "@/lib/data";
import { AdminNav } from "@/components/admin/AdminNav";
import { LogoutButton } from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const connected = isSupabaseConfigured();
  const unread = connected ? await getUnreadCount().catch(() => 0) : 0;

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <Link href="/admin" className="admin-brand">
          SOLENNE
        </Link>
        <AdminNav unread={unread} />
        <div className="admin-side-foot">
          <span>{connected ? "Supabase connected" : "Not connected — read only"}</span>
          <Link href="/" target="_blank" rel="noreferrer">
            View site ↗
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="admin-main">
        {!connected && (
          <div className="admin-banner">
            <strong>Editing is disabled until Supabase is connected.</strong>
            Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> (see{" "}
            <code>SUPABASE_SETUP.md</code>). Until then the panel shows the built-in seed content and
            saving is turned off.
          </div>
        )}
        {children}
      </main>
    </div>
  );
}

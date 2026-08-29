import Link from "next/link";
import {
  getProducts,
  getCollections,
  getJournal,
  getMessages,
  isSupabaseConfigured,
  pendingImageCount,
} from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [products, collections, journal, messages, pendingImages] = await Promise.all([
    getProducts(),
    getCollections(),
    getJournal(),
    isSupabaseConfigured() ? getMessages().catch(() => []) : Promise.resolve([]),
    pendingImageCount().catch(() => 0),
  ]);
  const unread = messages.filter((m) => !m.read).length;

  const cards = [
    { n: products.length, l: "Products", href: "/admin/products" },
    { n: collections.length, l: "Collections", href: "/admin/collections" },
    { n: journal.length, l: "Journal entries", href: "/admin/journal" },
    { n: pendingImages, l: "Image slots without a photo", href: "/admin/media" },
    { n: unread, l: "Unread messages", href: "/admin/messages" },
  ];

  return (
    <>
      <h1 className="admin-h1">Studio</h1>
      <p className="admin-lede">
        Every change here is live on the site within a few seconds — no rebuild.
      </p>

      <div className="admin-grid">
        {cards.map((c) => (
          <Link key={c.l} href={c.href} className="admin-card" style={{ textDecoration: "none" }}>
            <div className="n">{c.n}</div>
            <div className="l">{c.l}</div>
          </Link>
        ))}
      </div>

      {messages.length > 0 && (
        <>
          <h2 className="admin-h1" style={{ fontSize: "1.2rem", margin: "2.5rem 0 0.75rem" }}>
            Latest messages
          </h2>
          <table className="admin-table">
            <tbody>
              {messages.slice(0, 6).map((m) => (
                <tr key={m.id}>
                  <td style={{ width: 120 }}>
                    <span className="admin-tag">{m.kind}</span>
                  </td>
                  <td>{m.payload.name || m.payload.email || "—"}</td>
                  <td className="admin-note">{new Date(m.createdAt).toLocaleDateString("en-GB")}</td>
                  <td style={{ textAlign: "right" }}>
                    {!m.read && <span className="admin-tag">new</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ marginTop: "0.75rem" }}>
            <Link href="/admin/messages" className="admin-note">
              All messages →
            </Link>
          </p>
        </>
      )}
    </>
  );
}

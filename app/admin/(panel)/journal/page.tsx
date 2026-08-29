import Link from "next/link";
import { getJournal } from "@/lib/data";
import { Toolbar } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function JournalList() {
  const journal = await getJournal();
  return (
    <>
      <Toolbar title="Journal" action={{ href: "/admin/journal/new", label: "New entry" }} />
      <table className="admin-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {journal.map((e) => (
            <tr key={e.slug}>
              <td>
                <Link href={`/admin/journal/${e.slug}`}>{e.title}</Link>
                <div className="admin-note">{e.dek}</div>
              </td>
              <td>
                <span className="admin-tag">{e.category}</span>
              </td>
              <td className="admin-note">{new Date(e.date).toLocaleDateString("en-GB")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

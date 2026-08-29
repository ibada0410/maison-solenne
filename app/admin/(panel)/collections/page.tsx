import Link from "next/link";
import { getCollections, getImageManifest, getProducts } from "@/lib/data";
import { resolveImage } from "@/lib/images/manifest";
import { Toolbar } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function CollectionsList() {
  const [collections, products, manifest] = await Promise.all([
    getCollections(),
    getProducts(),
    getImageManifest(),
  ]);
  const counts = products.reduce<Record<string, number>>((m, p) => {
    m[p.collection] = (m[p.collection] ?? 0) + 1;
    return m;
  }, {});

  return (
    <>
      <Toolbar title="Collections" action={{ href: "/admin/collections/new", label: "New collection" }} />
      <table className="admin-table">
        <thead>
          <tr>
            <th style={{ width: 56 }} />
            <th>Name</th>
            <th>Order</th>
            <th>Pieces</th>
          </tr>
        </thead>
        <tbody>
          {collections.map((c) => {
            const img = resolveImage(manifest, c.heroSlot);
            return (
              <tr key={c.slug}>
                <td>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="admin-thumb" src={img.src ?? "/img/placeholder.svg"} alt="" />
                </td>
                <td>
                  <Link href={`/admin/collections/${c.slug}`}>{c.name}</Link>
                  <div className="admin-note">{c.tagline}</div>
                </td>
                <td>{c.order}</td>
                <td>{counts[c.slug] ?? 0}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

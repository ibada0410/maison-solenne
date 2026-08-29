import Link from "next/link";
import { getCollectionNames, getImageManifest, getProducts } from "@/lib/data";
import { formatPrice } from "@/lib/utils";
import { resolveImage } from "@/lib/images/manifest";
import { Toolbar } from "@/components/admin/ui";

export const dynamic = "force-dynamic";

export default async function ProductsList() {
  const [products, names, manifest] = await Promise.all([
    getProducts(),
    getCollectionNames(),
    getImageManifest(),
  ]);

  return (
    <>
      <Toolbar title="Products" action={{ href: "/admin/products/new", label: "New product" }} />
      <table className="admin-table">
        <thead>
          <tr>
            <th style={{ width: 56 }} />
            <th>Name</th>
            <th>Collection</th>
            <th>Price</th>
            <th>Featured</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const img = resolveImage(manifest, p.images[0]);
            return (
              <tr key={p.slug}>
                <td>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="admin-thumb" src={img.src ?? "/img/placeholder.svg"} alt="" />
                </td>
                <td>
                  <Link href={`/admin/products/${p.slug}`}>{p.name}</Link>
                  <div className="admin-note" style={{ fontFamily: "ui-monospace, monospace" }}>
                    {p.slug}
                  </div>
                </td>
                <td>{names[p.collection] ?? p.collection}</td>
                <td>{formatPrice(p.price)}</td>
                <td>{p.featured ? <span className="admin-tag">yes</span> : ""}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
}

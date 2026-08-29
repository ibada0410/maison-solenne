import { getCollections, getImageManifest, isSupabaseConfigured } from "@/lib/data";
import type { Product } from "@/content/types";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function NewProduct() {
  const [collections, manifest] = await Promise.all([getCollections(), getImageManifest()]);

  const blank: Product = {
    slug: "",
    name: "",
    collection: collections[0]?.slug ?? "aurelia",
    category: "rings",
    fineness: "750",
    price: 0,
    metal: "18k yellow gold",
    stones: "None",
    line: "",
    description: "",
    details: [],
    sizes: [],
    images: [],
    featured: false,
  };

  return (
    <ProductForm
      initial={blank}
      collections={collections}
      manifest={manifest}
      mode="create"
      canEdit={isSupabaseConfigured()}
    />
  );
}

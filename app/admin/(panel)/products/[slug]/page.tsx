import { notFound } from "next/navigation";
import { getCollections, getImageManifest, getProduct, isSupabaseConfigured } from "@/lib/data";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProduct({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [product, collections, manifest] = await Promise.all([
    getProduct(slug),
    getCollections(),
    getImageManifest(),
  ]);
  if (!product) notFound();

  return (
    <ProductForm
      initial={product}
      collections={collections}
      manifest={manifest}
      mode="edit"
      canEdit={isSupabaseConfigured()}
    />
  );
}

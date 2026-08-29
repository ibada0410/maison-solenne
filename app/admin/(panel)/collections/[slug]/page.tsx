import { notFound } from "next/navigation";
import { getCollection, getImageManifest, isSupabaseConfigured } from "@/lib/data";
import { CollectionForm } from "@/components/admin/CollectionForm";

export const dynamic = "force-dynamic";

export default async function EditCollection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [collection, manifest] = await Promise.all([getCollection(slug), getImageManifest()]);
  if (!collection) notFound();
  return (
    <CollectionForm
      initial={collection}
      manifest={manifest}
      mode="edit"
      canEdit={isSupabaseConfigured()}
    />
  );
}

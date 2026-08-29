import { getCollections, getImageManifest, isSupabaseConfigured } from "@/lib/data";
import type { Collection } from "@/content/types";
import { CollectionForm } from "@/components/admin/CollectionForm";

export const dynamic = "force-dynamic";

export default async function NewCollection() {
  const [existing, manifest] = await Promise.all([getCollections(), getImageManifest()]);
  const blank: Collection = {
    slug: "",
    name: "",
    eyebrow: "",
    tagline: "",
    description: "",
    heroSlot: "collection..hero",
    order: existing.length + 1,
  };
  return (
    <CollectionForm
      initial={blank}
      manifest={manifest}
      mode="create"
      canEdit={isSupabaseConfigured()}
    />
  );
}

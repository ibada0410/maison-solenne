import { getImageManifest, isSupabaseConfigured, pendingImageCount } from "@/lib/data";
import { MediaLibrary } from "@/components/admin/MediaLibrary";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const [manifest, pending] = await Promise.all([
    getImageManifest(),
    pendingImageCount().catch(() => 0),
  ]);
  return (
    <>
      <h1 className="admin-h1" style={{ fontSize: "1.5rem" }}>
        Media
      </h1>
      <p className="admin-lede">
        {pending > 0
          ? `${pending} of ${Object.keys(manifest).length} slots still use a placeholder.`
          : "Every slot has a photograph."}{" "}
        Uploads go to Supabase Storage; assigning is instant on the site.
      </p>
      <MediaLibrary manifest={manifest} canEdit={isSupabaseConfigured()} />
    </>
  );
}

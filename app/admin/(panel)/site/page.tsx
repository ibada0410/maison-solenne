import { getSiteConfig, isSupabaseConfigured } from "@/lib/data";
import { SiteForm } from "@/components/admin/SiteForm";

export const dynamic = "force-dynamic";

export default async function SitePage() {
  const config = await getSiteConfig();
  return <SiteForm initial={config} canEdit={isSupabaseConfigured()} />;
}

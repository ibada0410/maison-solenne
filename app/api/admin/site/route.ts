import { revalidatePath } from "next/cache";
import { getSiteConfig, updateSiteConfig } from "@/lib/data";
import { sitePatchSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => jsonOk(await getSiteConfig()));
}

export async function PUT(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, sitePatchSchema);
    if ("response" in parsed) return parsed.response;
    if (Object.keys(parsed.data).length === 0) return jsonError("Nothing to update.");
    await updateSiteConfig(parsed.data);
    revalidatePath("/", "layout");
    return jsonOk(await getSiteConfig());
  });
}

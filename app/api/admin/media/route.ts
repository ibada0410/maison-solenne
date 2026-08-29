import { getImageManifest, listMedia, uploadMedia } from "@/lib/data";
import { jsonError, jsonOk, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => {
    const [manifest, files] = await Promise.all([
      getImageManifest(),
      listMedia().catch(() => []),
    ]);
    return jsonOk({ manifest, files });
  });
}

export async function POST(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const form = await req.formData().catch(() => null);
    const file = form?.get("file");
    if (!(file instanceof File)) return jsonError("Attach an image file as `file`.");
    const { url, path } = await uploadMedia(file);
    return jsonOk({ url, path }, 201);
  });
}

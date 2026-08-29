import { revalidatePath } from "next/cache";
import { getCollections, upsertCollection } from "@/lib/data";
import { collectionSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => jsonOk({ collections: await getCollections() }));
}

export async function POST(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, collectionSchema);
    if ("response" in parsed) return parsed.response;
    const existing = await getCollections();
    if (existing.some((c) => c.slug === parsed.data.slug)) {
      return jsonError("A collection with that slug already exists.", 409);
    }
    await upsertCollection(parsed.data, parsed.data.order);
    revalidatePath("/", "layout");
    return jsonOk({ collection: parsed.data }, 201);
  });
}

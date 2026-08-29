import { revalidatePath } from "next/cache";
import {
  deleteCollection,
  getCollection,
  getCollections,
  upsertCollection,
} from "@/lib/data";
import { collectionSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  return run(async () => {
    const collection = await getCollection(slug);
    return collection ? jsonOk({ collection }) : jsonError("Not found", 404);
  });
}

export async function PUT(req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    const parsed = await readBody(req, collectionSchema);
    if ("response" in parsed) return parsed.response;
    const next = parsed.data;
    const all = await getCollections();
    if (!all.some((c) => c.slug === slug)) return jsonError("Not found", 404);
    if (next.slug !== slug) {
      if (all.some((c) => c.slug === next.slug)) {
        return jsonError("Another collection already uses that slug.", 409);
      }
      await upsertCollection(next, next.order);
      await deleteCollection(slug);
    } else {
      await upsertCollection(next, next.order);
    }
    revalidatePath("/", "layout");
    return jsonOk({ collection: next });
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    await deleteCollection(slug);
    revalidatePath("/", "layout");
    return jsonOk();
  });
}

import { revalidatePath } from "next/cache";
import { reorderCollections, reorderProducts } from "@/lib/data";
import { reorderSchema } from "@/lib/schemas";
import { jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, reorderSchema);
    if ("response" in parsed) return parsed.response;
    const { kind, slugs } = parsed.data;
    if (kind === "products") await reorderProducts(slugs);
    else await reorderCollections(slugs);
    revalidatePath("/", "layout");
    return jsonOk();
  });
}

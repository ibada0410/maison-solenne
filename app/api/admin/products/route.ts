import { revalidatePath } from "next/cache";
import { getProducts, upsertProduct } from "@/lib/data";
import { productSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => jsonOk({ products: await getProducts() }));
}

export async function POST(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, productSchema);
    if ("response" in parsed) return parsed.response;
    const existing = await getProducts();
    if (existing.some((p) => p.slug === parsed.data.slug)) {
      return jsonError("A product with that slug already exists.", 409);
    }
    await upsertProduct(parsed.data, existing.length);
    revalidatePath("/", "layout");
    return jsonOk({ product: parsed.data }, 201);
  });
}

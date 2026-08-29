import { revalidatePath } from "next/cache";
import { deleteProduct, getProduct, getProducts, upsertProduct } from "@/lib/data";
import { productSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  return run(async () => {
    const product = await getProduct(slug);
    return product ? jsonOk({ product }) : jsonError("Not found", 404);
  });
}

export async function PUT(req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    const parsed = await readBody(req, productSchema);
    if ("response" in parsed) return parsed.response;
    const next = parsed.data;

    const all = await getProducts();
    const current = all.find((p) => p.slug === slug);
    if (!current) return jsonError("Not found", 404);
    const sort = all.indexOf(current);

    if (next.slug !== slug) {
      if (all.some((p) => p.slug === next.slug)) {
        return jsonError("Another product already uses that slug.", 409);
      }
      await upsertProduct(next, sort);
      await deleteProduct(slug);
    } else {
      await upsertProduct(next, sort);
    }
    revalidatePath("/", "layout");
    return jsonOk({ product: next });
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    await deleteProduct(slug);
    revalidatePath("/", "layout");
    return jsonOk();
  });
}

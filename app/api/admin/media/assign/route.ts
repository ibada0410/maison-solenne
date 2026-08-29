import { revalidatePath } from "next/cache";
import { assignImage } from "@/lib/data";
import { imageAssignSchema } from "@/lib/schemas";
import { jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function PUT(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, imageAssignSchema);
    if ("response" in parsed) return parsed.response;
    const { slot, ...patch } = parsed.data;
    const entry = await assignImage(slot, patch);
    revalidatePath("/", "layout");
    return jsonOk({ slot, entry });
  });
}

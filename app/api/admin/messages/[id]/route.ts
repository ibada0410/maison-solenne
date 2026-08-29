import { z } from "zod";
import { deleteMessage, setMessageRead } from "@/lib/data";
import { jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { id } = await params;
  return run(async () => {
    const parsed = await readBody(req, z.object({ read: z.boolean() }));
    if ("response" in parsed) return parsed.response;
    await setMessageRead(id, parsed.data.read);
    return jsonOk();
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { id } = await params;
  return run(async () => {
    await deleteMessage(id);
    return jsonOk();
  });
}

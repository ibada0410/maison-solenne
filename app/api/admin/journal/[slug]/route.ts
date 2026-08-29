import { revalidatePath } from "next/cache";
import {
  deleteJournalEntry,
  getJournal,
  getJournalEntry,
  upsertJournalEntry,
} from "@/lib/data";
import { journalSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  return run(async () => {
    const entry = await getJournalEntry(slug);
    return entry ? jsonOk({ entry }) : jsonError("Not found", 404);
  });
}

export async function PUT(req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    const parsed = await readBody(req, journalSchema);
    if ("response" in parsed) return parsed.response;
    const next = parsed.data;
    const all = await getJournal();
    if (!all.some((e) => e.slug === slug)) return jsonError("Not found", 404);
    if (next.slug !== slug) {
      if (all.some((e) => e.slug === next.slug)) {
        return jsonError("Another entry already uses that slug.", 409);
      }
      await upsertJournalEntry(next);
      await deleteJournalEntry(slug);
    } else {
      await upsertJournalEntry(next);
    }
    revalidatePath("/", "layout");
    return jsonOk({ entry: next });
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const gate = requireSupabase();
  if (gate) return gate;
  const { slug } = await params;
  return run(async () => {
    await deleteJournalEntry(slug);
    revalidatePath("/", "layout");
    return jsonOk();
  });
}

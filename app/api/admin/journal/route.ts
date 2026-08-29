import { revalidatePath } from "next/cache";
import { getJournal, upsertJournalEntry } from "@/lib/data";
import { journalSchema } from "@/lib/schemas";
import { jsonError, jsonOk, readBody, requireSupabase, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => jsonOk({ journal: await getJournal() }));
}

export async function POST(req: Request) {
  const gate = requireSupabase();
  if (gate) return gate;
  return run(async () => {
    const parsed = await readBody(req, journalSchema);
    if ("response" in parsed) return parsed.response;
    const existing = await getJournal();
    if (existing.some((e) => e.slug === parsed.data.slug)) {
      return jsonError("A journal entry with that slug already exists.", 409);
    }
    await upsertJournalEntry(parsed.data);
    revalidatePath("/", "layout");
    return jsonOk({ entry: parsed.data }, 201);
  });
}

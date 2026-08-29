import { getMessages } from "@/lib/data";
import { jsonOk, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return run(async () => jsonOk({ messages: await getMessages() }));
}

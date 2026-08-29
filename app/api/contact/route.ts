import { z } from "zod";
import { createMessage, isSupabaseConfigured } from "@/lib/data";
import { jsonError, jsonOk, run } from "@/lib/api";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const schema = z.object({
  kind: z.enum(["appointment", "newsletter", "contact"]),
  name: z.string().trim().max(120).optional(),
  email: z.string().trim().email().max(200),
  message: z.string().trim().max(4000).optional(),
  intent: z.string().trim().max(200).optional(),
  // honeypot — real users leave this empty
  company: z.string().max(0).optional(),
});

const hits = new Map<string, { n: number; t: number }>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = hits.get(ip);
  if (!rec || now - rec.t > 60_000) {
    hits.set(ip, { n: 1, t: now });
    return false;
  }
  rec.n += 1;
  return rec.n > 5;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return jsonError("Too many submissions. Try again shortly.", 429);

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return jsonError("Expected a JSON body.");
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return jsonError("Please check the form and try again.", 422);
  if (parsed.data.company) return jsonOk(); // silently drop bots

  if (!isSupabaseConfigured()) {
    // Nothing to write to yet — acknowledge so the visitor isn't blocked.
    return jsonOk({ stored: false });
  }

  return run(async () => {
    const payload = Object.fromEntries(
      Object.entries(parsed.data).filter(([k, v]) => k !== "kind" && k !== "company" && v),
    ) as Record<string, string>;
    await createMessage(parsed.data.kind, payload);
    return jsonOk({ stored: true });
  });
}

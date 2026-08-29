import { NextResponse } from "next/server";
import type { ZodType } from "zod";
import { isNotConfigured } from "@/lib/data/errors";
import { isSupabaseConfigured } from "@/lib/data/config";

export const jsonOk = (data: unknown = { ok: true }, status = 200) =>
  NextResponse.json(data, { status });

export const jsonError = (message: string, status = 400) =>
  NextResponse.json({ error: message }, { status });

/** Reject writes when Supabase isn't wired up. */
export function requireSupabase(): NextResponse | null {
  if (isSupabaseConfigured()) return null;
  return jsonError(
    "Supabase is not connected. Add the environment variables from SUPABASE_SETUP.md.",
    503,
  );
}

/** Parse + validate a JSON body. Returns the value or a NextResponse to return. */
export async function readBody<T>(
  req: Request,
  schema: ZodType<T>,
): Promise<{ data: T } | { response: NextResponse }> {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return { response: jsonError("Expected a JSON body.") };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return {
      response: jsonError(
        `${first.path.join(".") || "body"}: ${first.message}`,
        422,
      ),
    };
  }
  return { data: parsed.data };
}

/** Wrap a handler so data-layer "not configured" and unknown errors become clean JSON. */
export async function run(fn: () => Promise<NextResponse>): Promise<NextResponse> {
  try {
    return await fn();
  } catch (e) {
    if (isNotConfigured(e)) return requireSupabase() ?? jsonError("Not configured", 503);
    console.error("[api]", e);
    const message = e instanceof Error ? e.message : "Something went wrong.";
    return jsonError(message, 500);
  }
}

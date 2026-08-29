import { NextResponse } from "next/server";
import { createSessionToken, passwordMatches, sessionCookie } from "@/lib/auth";
import { isAdminConfigured } from "@/lib/data/config";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Admin is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET." },
      { status: 503 },
    );
  }

  let password = "";
  try {
    ({ password = "" } = await req.json());
  } catch {
    return NextResponse.json({ error: "Bad request" }, { status: 400 });
  }

  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 400)); // blunt brute force
    return NextResponse.json({ error: "That password is not right." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(sessionCookie(await createSessionToken()));
  return res;
}

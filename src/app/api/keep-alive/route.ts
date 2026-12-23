import { createHash, timingSafeEqual } from "node:crypto";
import { connection, NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

function isAuthorizedCronRequest(
  authHeader: string | null,
  expectedSecret: string,
): boolean {
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return false;
  }

  const providedToken = authHeader.slice("Bearer ".length).trim();
  if (!providedToken) {
    return false;
  }

  const expectedDigest = createHash("sha256").update(expectedSecret).digest();
  const providedDigest = createHash("sha256").update(providedToken).digest();
  return timingSafeEqual(expectedDigest, providedDigest);
}

export async function GET(request: NextRequest) {
  await connection();

  const cronSecret = process.env.CRON_SECRET?.trim();
  if (!cronSecret) {
    return NextResponse.json(
      { ok: false, error: "Service unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  const authHeader = request.headers.get("authorization");
  if (!isAuthorizedCronRequest(authHeader, cronSecret)) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const supabaseAdmin = createAdminClient();
    const nowIso = new Date().toISOString();

    const { error } = await supabaseAdmin.from("keep_alive").upsert(
      {
        id: 1,
        last_ping_at: nowIso,
      },
      { onConflict: "id" },
    );

    if (error) {
      return NextResponse.json(
        { ok: false, error: "Database ping failed" },
        { status: 500, headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json(
      { ok: true, last_ping_at: nowIso },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Database ping unavailable" },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

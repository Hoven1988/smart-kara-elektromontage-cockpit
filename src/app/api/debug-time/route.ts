import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const now = new Date();
  return NextResponse.json({
    tzEnv: process.env.TZ ?? null,
    isoUtc: now.toISOString(),
    deDate: now.toLocaleString("de-DE", { dateStyle: "short", timeStyle: "medium" }),
    resolvedTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  });
}

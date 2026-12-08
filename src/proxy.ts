import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, homePathForRole, verifySessionToken } from "@/lib/auth";

// /api/cron/reminders wird von Vercels Cron-Scheduler ohne Session-Cookie
// aufgerufen - die Route schützt sich selbst über CRON_SECRET.
const PUBLIC_PATHS = ["/login", "/api/login", "/api/cron/reminders", "/api/debug-time"];

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (PUBLIC_PATHS.some((p) => pathname === p)) {
    return NextResponse.next();
  }

  const session = await verifySessionToken(req.cookies.get(SESSION_COOKIE)?.value);

  if (!session) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith("/admin") && session.role !== "admin") {
    return NextResponse.redirect(new URL(homePathForRole(session.role), req.url));
  }

  // Admins landen sonst versehentlich auf der Monteur-Startseite "/",
  // wenn sie direkt die Basis-URL aufrufen statt über /willkommen zu gehen.
  if (pathname === "/" && session.role === "admin") {
    return NextResponse.redirect(new URL("/admin", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|logo.jpg|icons|sw.js).*)"],
};

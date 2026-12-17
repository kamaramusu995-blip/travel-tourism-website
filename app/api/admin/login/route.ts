import { NextResponse } from "next/server";
import { ADMIN_COOKIE, adminEnabled, newSessionValue, passwordMatches } from "@/lib/admin-auth";

/** POST /api/admin/login — checks the staff password and sets the session cookie. */
export async function POST(request: Request) {
  if (!adminEnabled()) {
    return NextResponse.json(
      { message: "The staff page is switched off. Set ADMIN_PASSWORD (8+ characters) in .env.local and restart." },
      { status: 503 },
    );
  }

  const body = await request.json().catch(() => ({}));
  const password = typeof body.password === "string" ? body.password : "";

  if (!passwordMatches(password)) {
    // Small delay makes guessing passwords slower.
    await new Promise((resolve) => setTimeout(resolve, 600));
    return NextResponse.json({ message: "That password is not correct." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, newSessionValue(), {
    httpOnly: true, // JavaScript in the page cannot read it
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production", // HTTPS only on the live site
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });
  return response;
}

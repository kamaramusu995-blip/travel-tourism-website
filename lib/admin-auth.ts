import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

/**
 * A simple password check for the staff page at /admin.
 *
 * When the right password is entered, the server stores a signed value in a
 * cookie the browser cannot read with JavaScript (httpOnly). The value is
 * derived from ADMIN_PASSWORD, so changing the password logs everyone out.
 *
 * This is enough for a small project. A real product should use proper
 * user accounts (for example Auth.js or Supabase Auth).
 */

export const ADMIN_COOKIE = "admin_session";

/** True when an admin password has been configured. */
export function adminEnabled(): boolean {
  return (process.env.ADMIN_PASSWORD ?? "").length >= 8;
}

function sessionToken(): string {
  return createHmac("sha256", process.env.ADMIN_PASSWORD as string)
    .update("salone-trails-admin-session")
    .digest("hex");
}

/** Compares two strings in constant time, so the timing does not leak hints. */
function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && timingSafeEqual(bufA, bufB);
}

export function passwordMatches(attempt: string): boolean {
  return adminEnabled() && safeEqual(attempt, process.env.ADMIN_PASSWORD as string);
}

export function newSessionValue(): string {
  return sessionToken();
}

/** Reads the cookie on the current request and checks it. */
export async function isAdmin(): Promise<boolean> {
  if (!adminEnabled()) return false;
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(value && safeEqual(value, sessionToken()));
}

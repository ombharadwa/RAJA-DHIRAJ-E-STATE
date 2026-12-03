import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE = "rd_admin";

export function adminPassword() {
  return process.env.ADMIN_PASSWORD ?? "";
}

export async function isAdmin() {
  const expected = adminPassword();
  if (!expected) return false;

  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === expected;
}

export async function requireAdmin() {
  if (await isAdmin()) return null;
  return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
}

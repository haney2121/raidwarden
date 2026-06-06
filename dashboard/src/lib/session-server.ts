import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

/**
 * Fetch the current logged-in user session from your backend.
 * Server-side only - uses Next.js cookies() function.
 * Use this in server components only.
 */
export async function fetchUserSession() {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.get("connect.sid")?.value ?? "";

  console.log({ cookieHeader });

  const res = await fetch(`${BASE_URL}/api/auth/discord/session`, {
    credentials: "include",
    headers: cookieHeader ? { cookie: `connect.sid=${cookieHeader}` } : {},
    cache: "no-store",
  });

  if (res.status === 401) {
    return null; // Not logged in
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch session: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

/**
 * Client-side version of fetchUserSession.
 * Works in browser environment by relying on automatic cookie handling.
 */
export async function fetchUserSessionClient() {
  const res = await fetch(`${BASE_URL}/api/auth/discord/session`, {
    credentials: "include",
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

import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

/**
 * Internal helper to fetch with cookies (SSR-safe)
 */

export async function apiFetch<T,>(path: string, options: RequestInit = {}) {
  // Await the cookies promise first
  const cookieStore = await cookies(); // now cookieStore is ReadonlyRequestCookies

  // Access the specific cookie
  const cookieHeader = cookieStore.get("connect.sid")?.value ?? "";

  console.log({cookieHeader})

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.headers || {}),
      ...(cookieHeader ? { cookie: `connect.sid=${cookieHeader}` } : {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`);
  }

  return res.json() as T;
}


export async function fetchUserGuilds<T,>() {
  return apiFetch<T>("/api/guilds");
}

export async function fetchGuildConfig<T,>(guildId: string) {
  return apiFetch<T>(`/api/guildConfig/${guildId}/config`);
}

export async function updateGuildConfig<T,>(guildId: string, config: any) {
  return apiFetch<T>(`/api/guildConfig/${guildId}/config`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(config),
  });
}

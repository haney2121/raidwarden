const BASE_URL = "https://us.api.blizzard.com";
export const LOCALE = "en_US";

let token: string | null = null;
let expiresAt: number | null = null;

export async function getBlizzardToken(): Promise<string> {
  const now = Date.now();

  if (token && expiresAt && now < expiresAt) {
    return token;
  }

  const resp = await fetch("https://us.battle.net/oauth/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(
          `${process.env.BLIZZARD_CLIENT_ID}:${process.env.BLIZZARD_CLIENT_SECRET}`,
        ).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!resp.ok) throw new Error("Failed to fetch Blizzard token");

  const data = await resp.json();
  if (!data.access_token || !data.expires_in)
    throw new Error("Invalid token response");

  token = data.access_token;
  expiresAt = now + (data.expires_in - 60) * 1000;

  console.log({ token });
  return token as string;
}

export async function blizzardFetch<T>(url: string, token: string) {
  const fetchUrl = url.includes("locale") ? url : `${url}&locale=${LOCALE}`;
  const resp = await fetch(fetchUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });

  console.log({ resp });

  if (!resp.ok) return null;
  return resp.json() as T;
}

export { BASE_URL };

const BASE_URL = 'https://raid-helper.dev/api';

export async function raidHelperFetch<T>(url: string): Promise<T | null> {
  const resp = await fetch(url);
  if (!resp.ok) return null;
  return resp.json() as T;
}

export { BASE_URL };

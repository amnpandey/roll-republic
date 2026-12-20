/**
 * Future HTTP client for catalog, orders, accounts and admin APIs.
 * The current site reads from local sample data so the storefront can ship
 * before the backend is ready.
 */
export async function apiGet<T>(path: string): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured yet.");
  }

  const response = await fetch(`${base}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

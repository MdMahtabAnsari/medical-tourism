export async function api<T>(organizationId: string, path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("X-Organization-Id", organizationId);
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");
  if (init.method === "POST" && !headers.has("Idempotency-Key")) throw new Error("Supply a stable idempotency key for the action");
  const res = await fetch("/api/v1" + path, { ...init, headers, credentials: "same-origin", cache: "no-store" });
  if (!res.ok) throw new Error("API request failed: " + res.status);
  return res.json() as Promise<T>;
}

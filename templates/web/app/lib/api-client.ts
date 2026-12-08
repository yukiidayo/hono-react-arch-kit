export async function apiGet<T>(path: string): Promise<T> {
  const base = import.meta.env.VITE_BACKEND_BASE_URL ?? '';
  const res = await fetch(`${base}${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

/** Reads named string fields from a JSON request. Returns null if the body is malformed. */
export async function readStrings<K extends string>(req: Request, ...keys: K[]): Promise<Record<K, string> | null> {
  const body: unknown = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return null;
  const record = body as Record<string, unknown>;
  const out = {} as Record<K, string>;
  for (const key of keys) {
    const value = record[key] ?? "";
    if (typeof value !== "string") return null;
    out[key] = value.trim();
  }
  return out;
}

export const badRequest = (error: string) => Response.json({ error }, { status: 400 });

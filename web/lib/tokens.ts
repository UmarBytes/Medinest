/** Login tokens from Supabase, kept in cookies that browser scripts cannot read. Used by proxy.ts and lib/session.ts. */
export const ACCESS = "mn_access", REFRESH = "mn_refresh";
export type Tokens = { access_token: string; refresh_token: string; user?: { app_metadata?: { providers?: string[] } } };
export const cookieOptions = { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 12 * 60 * 60 } as const;

export const authUrl = (path: string) => `${(process.env.SUPABASE_URL ?? "").replace(/\/+$/, "")}/auth/v1/${path}`;

/** Asks Supabase for tokens. Returns null when it refuses; throws when it cannot be reached. */
export async function getTokens(grant: "password" | "refresh_token" | "pkce", body: Record<string, string>): Promise<Tokens | null> {
  const r = await fetch(authUrl(`token?grant_type=${grant}`), {
    method: "POST", headers: { apikey: process.env.SUPABASE_SECRET_KEY ?? "", "Content-Type": "application/json" },
    body: JSON.stringify(body), signal: AbortSignal.timeout(10_000),
  });
  if (r.ok) return r.json();
  if ([400, 401, 403, 404, 422].includes(r.status)) return null;
  throw new Error(`Supabase login answered ${r.status}`);
}

/** Unverified contents of a token. Only for the expiry, user id and way of signing in: Supabase checks the signature on every request. */
export function readToken(token = ""): { sub?: string; exp?: number; amr?: { method: string }[] } {
  try { return JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString()) ?? {}; } catch { return {}; }
}

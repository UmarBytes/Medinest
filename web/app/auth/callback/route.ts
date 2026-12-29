import { NextResponse, type NextRequest } from "next/server";
import { VERIFIER, verifierCookie } from "@/lib/google";
import type { Profile } from "@/lib/records";
import { env } from "@/lib/server";
import { ACCESS, authUrl, cookieOptions, getTokens, readToken, REFRESH } from "@/lib/tokens";

/** Google's answer. Only patients and staff that an admin has already added get in. */
export async function GET(req: NextRequest) {
  const go = (path: string) => {
    const out = NextResponse.redirect(new URL(path, req.nextUrl.origin), 303);
    out.cookies.set(VERIFIER, "", { ...verifierCookie, maxAge: 0 });
    out.headers.set("Cache-Control", "no-store");
    return out;
  };
  const code = req.nextUrl.searchParams.get("code"), verifier = req.cookies.get(VERIFIER)?.value;
  if (!code || !verifier) return go("/login?google=failed");
  try {
    const t = await getTokens("pkce", { auth_code: code, code_verifier: verifier });
    const id = readToken(t?.access_token).sub;
    if (!t || !id) return go("/login?google=failed");
    const headers = { apikey: env("SUPABASE_SECRET_KEY") }, signal = AbortSignal.timeout(10_000);
    const r = await fetch(`${env("SUPABASE_URL").replace(/\/+$/, "")}/rest/v1/profiles?id=eq.${encodeURIComponent(id)}`, { headers, cache: "no-store", signal });
    if (!r.ok) throw new Error(`Supabase answered ${r.status} for profiles`);
    const [profile] = (await r.json()) as Profile[];
    if (profile?.active && profile.role !== "admin") {
      const out = go("/portal");
      out.cookies.set(ACCESS, t.access_token, cookieOptions); out.cookies.set(REFRESH, t.refresh_token, cookieOptions);
      return out;
    }
    await fetch(authUrl("logout?scope=local"), { method: "POST", headers: { ...headers, Authorization: `Bearer ${t.access_token}` }, signal });
    // Supabase has just made an empty account for a stranger. Remove it, or an admin could not add this email later.
    const ways = t.user?.app_metadata?.providers;
    if (!profile && ways?.length === 1 && ways[0] === "google") await fetch(authUrl(`admin/users/${id}`), { method: "DELETE", headers, signal });
    return go(`/login?google=${!profile ? "unknown" : profile.active ? "admin" : "off"}`);
  } catch (e) {
    console.error("Google login:", e instanceof Error ? e.message : e);
    return go("/login?google=failed");
  }
}

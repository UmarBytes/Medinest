import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { env } from "./server";
import { ACCESS, readToken } from "./tokens";
import type { Profile, Role } from "./records";

export const accessToken = async () => (await cookies()).get(ACCESS)?.value;

/** Database request as the signed-in person, so the rules in supabase/records.sql decide what comes back. */
export async function db(path: string, init: { method?: string; body?: unknown; count?: boolean } = {}) {
  const token = await accessToken();
  if (!token) redirect("/login"); // never fall back to the secret key's own access
  const r = await fetch(`${env("SUPABASE_URL").replace(/\/+$/, "")}/rest/v1/${path}`, {
    method: init.method ?? "GET", cache: "no-store", signal: AbortSignal.timeout(10_000),
    headers: { apikey: env("SUPABASE_SECRET_KEY"), Authorization: `Bearer ${token}`, "Content-Type": "application/json", Prefer: init.count ? "count=exact" : "return=representation" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
  if (r.status === 401) redirect("/login");
  if (!r.ok) throw new Error(`Supabase answered ${r.status} for ${path.split("?")[0]}`);
  return r;
}
export async function rows<T>(path: string): Promise<T[]> { return (await db(path)).json(); }
export async function count(path: string) { return Number((await db(`${path}&select=id&limit=1`, { count: true })).headers.get("content-range")?.split("/")[1] ?? 0); }

export const me = cache(async (): Promise<Profile | null> => {
  const { sub: id, amr } = readToken(await accessToken());
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  const p = (await rows<Profile>(`profiles?id=eq.${id}`)).find((x) => x.id === id && x.active); // Supabase has now checked the token
  if (!p) return null;
  const google = Array.isArray(amr) && amr.some((a) => a.method === "oauth");
  return { ...p, must_change_password: p.must_change_password && !google }; // no password was used, so none to replace
});

/** Every portal page and form starts here. */
export async function requireUser(...roles: Role[]) {
  const user = await me();
  if (!user) redirect("/login?off=1");
  if (user.must_change_password) redirect("/portal/account");
  if (roles.length && !roles.includes(user.role)) redirect("/portal");
  return user;
}

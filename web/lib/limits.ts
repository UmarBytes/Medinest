import "server-only";
import { createHmac } from "node:crypto";
import { env } from "./server";
import { site } from "./site";

export const TOO_MANY_FORMS = `Too many forms were sent from your connection. Please try again in an hour, or call ${site.phones[0]}.`;

/** False when this visitor has gone over the limit. The hosting service must set x-forwarded-for itself (Vercel does). */
export async function allowed(what: "form" | "login", headers: Headers, who = "") {
  const [max, seconds] = what === "form" ? [10, 3600] : [10, 900];
  const ip = headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const key = `${what}:${createHmac("sha256", env("SUPABASE_SECRET_KEY")).update(`${ip}|${who}`).digest("base64url")}`;
  try {
    const r = await fetch(`${env("SUPABASE_URL").replace(/\/+$/, "")}/rest/v1/rpc/allow_request`, {
      method: "POST", headers: { apikey: env("SUPABASE_SECRET_KEY"), "Content-Type": "application/json" }, cache: "no-store",
      body: JSON.stringify({ limit_key: key, max_hits: max, period_seconds: seconds }), signal: AbortSignal.timeout(5_000),
    });
    if (!r.ok) throw new Error(`Supabase answered ${r.status}`);
    return (await r.json()) !== false;
  } catch (e) { // a broken limit must not stop a patient asking for care
    console.error("Limit not checked:", e instanceof Error ? e.message : e);
    return true;
  }
}

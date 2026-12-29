/** Server only: used by app/api. Reads the secret keys from .env.local. */
import { allowed, TOO_MANY_FORMS } from "./limits";

type Row = Record<string, string | string[]>;

export class BadInput extends Error {}
/** People never see this field, so only a program fills it in. See components/trap.tsx. */
export function noTrap(v: unknown) { if (v) throw new BadInput(); }

export function text(v: unknown, max: number, required = true) {
  const s = typeof v === "string" ? v.trim() : "";
  if ((required && !s) || s.length > max) throw new BadInput();
  return s;
}
export function list(v: unknown) {
  if (!Array.isArray(v) || !v.length || v.length > 10) throw new BadInput();
  return v.map((x) => text(x, 60));
}
export function email(v: unknown) {
  const s = text(v, 254);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw new BadInput("Enter an email such as name@example.com.");
  return s;
}
export function phone(v: unknown) {
  const s = text(v, 30);
  if (!/^\+?[\d\s()-]+$/.test(s) || !/^\d{7,15}$/.test(s.replace(/\D/g, ""))) throw new BadInput("Enter a phone number with 7 to 15 digits.");
  return s;
}

export function env(name: string) {
  const v = process.env[name];
  if (!v) throw new Error(`${name} is not set in .env.local`);
  return v;
}

/** Returns false when this request_key was already saved. */
export async function save(table: string, row: Row) {
  const r = await fetch(`${env("SUPABASE_URL").replace(/\/+$/, "")}/rest/v1/${table}?on_conflict=request_key&select=id`, {
    method: "POST",
    headers: { apikey: env("SUPABASE_SECRET_KEY"), "Content-Type": "application/json", Prefer: "resolution=ignore-duplicates,return=representation" },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`Supabase answered ${r.status} for ${table}`);
  return ((await r.json()) as unknown[]).length > 0;
}

export async function notify(subject: string, row: Row, extra = "") {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env("EMAIL_FROM"), to: env("ENQUIRY_TO"), reply_to: row.email, subject,
      text: Object.entries(row).filter(([k]) => k !== "request_key").map(([k, v]) => `${k.replace(/_/g, " ")}: ${Array.isArray(v) ? v.join(", ") : v}`).join("\n") + (extra && `\n\n${extra}`),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!r.ok) throw new Error(`Resend answered ${r.status}`);
}

/** Saves the form, then emails the team. A failed email never loses a saved request. */
export async function handleForm(req: Request, table: string, subject: string, read: (b: Record<string, unknown>) => Row) {
  let row: Row;
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object") throw new BadInput();
    noTrap((body as Record<string, unknown>).trap);
    row = read(body as Record<string, unknown>);
  } catch (e) {
    return Response.json({ error: (e instanceof BadInput && e.message) || "Check the form and try again." }, { status: 400 });
  }
  if (!(await allowed("form", req.headers))) return Response.json({ error: TOO_MANY_FORMS }, { status: 429 });
  try {
    if (await save(table, row)) await notify(subject, row).catch((e) => console.error("Saved, but the email failed:", e instanceof Error ? e.message : e));
    return Response.json({ ok: true });
  } catch (e) {
    console.error("Form not saved:", e instanceof Error ? e.message : e);
    return Response.json({ error: "Not saved." }, { status: 503 });
  }
}

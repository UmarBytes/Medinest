"use server";
import { randomInt } from "node:crypto";
import { refresh } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect, unstable_rethrow } from "next/navigation";
import { bloodGroups, staffRoles, type Patient, type Profile, type Result, type Role } from "./records";
import { allowed } from "./limits";
import { env } from "./server";
import { accessToken, db, me, requireUser, rows } from "./session";
import { ACCESS, authUrl, cookieOptions, getTokens, REFRESH } from "./tokens";

/** Its message is shown to the person using the form. */
class Problem extends Error {}
async function run(work: () => Promise<Result>): Promise<Result> {
  try { return await work(); } catch (e) {
    unstable_rethrow(e); // redirects
    if (e instanceof Problem) return { error: e.message };
    console.error("Portal:", e instanceof Error ? e.message : e);
    return { error: "This did not go through. Your answers are still here, so please try again in a minute." };
  }
}
function get(f: FormData, name: string, label: string, max = 200, required = true) {
  const v = f.get(name), s = typeof v === "string" ? v.trim() : "";
  if (required && !s) throw new Problem(`${label} is required.`);
  if (s.length > max) throw new Problem(`${label} is too long. Use up to ${max} characters.`);
  return s;
}
function id(f: FormData, name: string, label: string) {
  const s = get(f, name, label);
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(s)) throw new Problem(`${label} was not found.`);
  return s;
}
function getEmail(f: FormData) {
  const s = get(f, "email", "Email", 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw new Problem("Enter an email such as name@example.com.");
  return s;
}
function getPhone(f: FormData) {
  const s = get(f, "phone", "Phone", 30);
  if (!/^\+?[\d\s()-]+$/.test(s) || !/^\d{7,15}$/.test(s.replace(/\D/g, ""))) throw new Problem("Enter a phone number with 7 to 15 digits.");
  return s;
}

/** Supabase requests with the server's own access. Call only after requireUser("admin"), or for the person's own account. */
async function server(path: string, method: string, body?: unknown) {
  const url = path.startsWith("auth:") ? authUrl(path.slice(5)) : `${env("SUPABASE_URL").replace(/\/+$/, "")}/rest/v1/${path}`;
  const r = await fetch(url, { method, headers: { apikey: env("SUPABASE_SECRET_KEY"), "Content-Type": "application/json", Prefer: "return=representation" }, body: body ? JSON.stringify(body) : undefined, cache: "no-store", signal: AbortSignal.timeout(10_000) });
  const data = await r.json().catch(() => null);
  if (r.status === 422 && data?.error_code === "email_exists") throw new Problem("This email already has a login.");
  if (!r.ok) throw new Error(`Supabase answered ${r.status} for ${path.split(/[/?]/)[0]}`);
  return data;
}
const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
const newPassword = () => Array.from({ length: 12 }, () => letters[randomInt(letters.length)]).join("");

async function createLogin(p: { role: Role; name: string; email: string; phone: string }, then?: (userId: string) => Promise<void>) {
  const password = newPassword();
  const user = await server("auth:admin/users", "POST", { email: p.email, password, email_confirm: true });
  try {
    await server("profiles", "POST", { id: user.id, ...p });
    await then?.(user.id);
  } catch (e) { // leave no half-made login behind
    await server(`profiles?id=eq.${user.id}`, "DELETE").catch(() => {});
    await server(`auth:admin/users/${user.id}`, "DELETE").catch(() => {});
    throw e;
  }
  return { email: p.email, password };
}

export async function login(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    const email = getEmail(f), password = get(f, "password", "Password", 200);
    if (!(await allowed("login", await headers(), email))) throw new Problem("Too many tries. Please wait 15 minutes, then try again.");
    const t = await getTokens("password", { email, password });
    if (!t) throw new Problem("The email or password is not right.");
    const c = await cookies();
    c.set(ACCESS, t.access_token, cookieOptions); c.set(REFRESH, t.refresh_token, cookieOptions);
    redirect("/portal");
  });
}
export async function logout() {
  const token = await accessToken(), c = await cookies();
  if (token) await fetch(authUrl("logout?scope=local"), { method: "POST", headers: { apikey: env("SUPABASE_SECRET_KEY"), Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(5_000) }).catch(() => {});
  c.delete(ACCESS); c.delete(REFRESH);
  redirect("/login");
}
export async function changePassword(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    const user = await me();
    if (!user) redirect("/login?off=1");
    const current = get(f, "current", "Current password", 200), next = String(f.get("next") ?? "");
    if (next.length < 10 || next.length > 72) throw new Problem("Use 10 to 72 characters for the new password.");
    if (next !== f.get("again")) throw new Problem("The two new passwords are not the same.");
    if (next === current) throw new Problem("Choose a password you have not used here before.");
    const t = await getTokens("password", { email: user.email, password: current });
    if (!t) throw new Problem("The current password is not right.");
    await server(`auth:admin/users/${user.id}`, "PUT", { password: next });
    await server(`profiles?id=eq.${user.id}`, "PATCH", { must_change_password: false });
    const fresh = await getTokens("password", { email: user.email, password: next });
    if (!fresh) redirect("/login");
    const c = await cookies();
    c.set(ACCESS, fresh.access_token, cookieOptions); c.set(REFRESH, fresh.refresh_token, cookieOptions);
    redirect("/portal");
  });
}

export async function createStaff(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("admin");
    const role = get(f, "role", "Role");
    if (!Object.hasOwn(staffRoles, role)) throw new Problem("Choose a role.");
    const login = await createLogin({ role: role as Role, name: get(f, "name", "Name", 100), email: getEmail(f), phone: getPhone(f) });
    refresh();
    return { ok: "Staff login created.", login };
  });
}
export async function createPatientLogin(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("admin");
    const pid = id(f, "patient", "Patient"), [p] = await rows<Patient>(`patients?id=eq.${pid}`);
    if (!p) throw new Problem("Patient was not found.");
    if (p.login_id) throw new Problem("This patient already has a login.");
    const login = await createLogin({ role: "patient", name: p.name, email: getEmail(f), phone: p.phone }, async (userId) => {
      const saved = await server(`patients?id=eq.${pid}&login_id=is.null`, "PATCH", { login_id: userId });
      if (!saved?.length) throw new Problem("This patient already has a login.");
    });
    // No refresh here: it would replace this form, and the password shown in it, too early.
    return { ok: "Patient login created.", login };
  });
}
async function otherProfile(f: FormData) {
  const admin = await requireUser("admin"), pid = id(f, "profile", "Account");
  if (pid === admin.id) throw new Problem("Use the My account page for your own login.");
  const [p] = await rows<Profile>(`profiles?id=eq.${pid}`);
  if (!p) throw new Problem("Account was not found.");
  return p;
}
export async function resetPassword(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    const p = await otherProfile(f), password = newPassword();
    await server(`profiles?id=eq.${p.id}`, "PATCH", { must_change_password: true });
    await server(`auth:admin/users/${p.id}`, "PUT", { password });
    return { ok: "New password created. The old one no longer works.", login: { email: p.email, password } };
  });
}
export async function setActive(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    const p = await otherProfile(f), active = f.get("active") === "yes";
    await server(`profiles?id=eq.${p.id}`, "PATCH", { active });
    refresh();
    return { ok: active ? "Login turned on." : "Login turned off." };
  });
}

export async function savePatient(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("admin");
    const birth = get(f, "birth_date", "Date of birth", 10, false), gender = get(f, "gender", "Gender", 10, false), blood = get(f, "blood_group", "Blood group", 3, false);
    if (birth && (!/^\d{4}-\d{2}-\d{2}$/.test(birth) || isNaN(Date.parse(birth)) || birth < "1900" || Date.parse(birth) > Date.now())) throw new Problem("Check the date of birth.");
    if (!["", "female", "male", "other"].includes(gender) || (blood && !bloodGroups.includes(blood))) throw new Problem("Check the gender and blood group.");
    const patient = {
      name: get(f, "name", "Name", 100), phone: getPhone(f), birth_date: birth || null, gender, blood_group: blood,
      address: get(f, "address", "Address", 300, false), emergency_contact: get(f, "emergency_contact", "Emergency contact", 200, false),
      conditions: get(f, "conditions", "Medical conditions", 3000, false), allergies: get(f, "allergies", "Allergies", 1000, false), medicines: get(f, "medicines", "Current medicines", 2000, false),
    };
    if (f.get("id")) {
      const saved = await (await db(`patients?id=eq.${id(f, "id", "Patient")}`, { method: "PATCH", body: patient })).json();
      if (!saved.length) throw new Problem("Patient was not found.");
      refresh();
      return { ok: "Patient details saved." };
    }
    const [saved] = await (await db("patients", { method: "POST", body: patient })).json();
    redirect(`/portal/patients/${saved.id}`);
  });
}
export async function createVisit(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("admin");
    const at = get(f, "visit_at", "Date and time", 16);
    if (!/^20\d{2}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(at) || isNaN(Date.parse(`${at}:00+05:00`))) throw new Problem("Check the date and time.");
    await db("visits", { method: "POST", body: {
      patient_id: id(f, "patient", "Patient"), staff_id: id(f, "staff", "Staff member"), service: get(f, "service", "Service", 100),
      reason: get(f, "reason", "Illness or reason", 300), visit_at: `${at}:00+05:00`, // Pakistan time
    } });
    refresh();
    return { ok: "Visit added." };
  });
}
export async function setVisitStatus(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("admin");
    const status = f.get("status") === "cancelled" ? "cancelled" : "scheduled";
    // A finished visit can be reopened, never cancelled.
    const from = status === "cancelled" ? "&status=eq.scheduled" : "";
    const saved = await (await db(`visits?id=eq.${id(f, "visit", "Visit")}${from}`, { method: "PATCH", body: { status } })).json();
    if (!saved.length) throw new Problem("This visit has changed. Reload the page.");
    refresh();
    return {};
  });
}
export async function finishVisit(_: Result, f: FormData): Promise<Result> {
  return run(async () => {
    await requireUser("nurse", "caregiver", "therapist", "doctor");
    await db("rpc/finish_visit", { method: "POST", body: { visit: id(f, "visit", "Visit"), new_findings: get(f, "findings", "What you found and did", 5000), new_advice: get(f, "advice", "Advice", 5000, false) } });
    refresh();
    return { ok: "Visit record saved." };
  });
}

// Makes the first admin login. Run from the web folder: npm run create-admin  (or: npm run create-admin -- "Name" name@example.com)
import { randomInt } from "node:crypto";
import { createInterface } from "node:readline/promises";
const url = (process.env.SUPABASE_URL ?? "").replace(/\/+$/, ""), key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) { console.error("Fill in SUPABASE_URL and SUPABASE_SECRET_KEY in .env.local first."); process.exit(1); }
const call = async (path, method, body) => {
  const r = await fetch(url + path, { method, headers: { apikey: key, "Content-Type": "application/json", Prefer: "return=representation" }, body: body && JSON.stringify(body) });
  const data = await r.json().catch(() => null);
  if (!r.ok) throw new Error(data?.msg ?? data?.message ?? `Supabase answered ${r.status}`);
  return data;
};
let [name = "", email = ""] = process.argv.slice(2);
if (!name) {
  const ask = createInterface({ input: process.stdin, output: process.stdout });
  name = await ask.question("Your name: "); email = await ask.question("Your email: ");
  ask.close();
}
name = name.trim(); email = email.trim().toLowerCase();
if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { console.error("Enter a name and a valid email."); process.exit(1); }
const letters = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789";
const password = Array.from({ length: 12 }, () => letters[randomInt(letters.length)]).join("");
try {
  await call("/rest/v1/profiles?select=id&limit=1", "GET"); // stops here if records.sql has not been run
  const user = await call("/auth/v1/admin/users", "POST", { email, password, email_confirm: true });
  try { await call("/rest/v1/profiles", "POST", { id: user.id, role: "admin", name, email }); }
  catch (e) { await call(`/auth/v1/admin/users/${user.id}`, "DELETE").catch(() => {}); throw e; }
  console.log(`\nAdmin login created.\n  Email:              ${email}\n  Temporary password: ${password}\nLog in at /login. You will choose your own password there.`);
} catch (e) { console.error("Not created:", e.message); process.exit(1); }

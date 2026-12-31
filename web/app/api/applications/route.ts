import { randomUUID } from "node:crypto";
import { privateLink, removePrivate, uploadPrivate } from "@/lib/cloudinary"; 
import { roles } from "@/lib/content";
import { allowed, TOO_MANY_FORMS } from "@/lib/limits"; 
import { BadInput, email, noTrap, notify, phone, save, text } from "@/lib/server";
import { extension, fileProblem, MAX_TOTAL_MB } from "@/lib/uploads";   
 
export const maxDuration = 60;  
const LINK_DAYS = 7;
 
/** The first bytes must match the file name, so a renamed program is refused. */
const starts: Record<string, string> = { ".pdf": "25504446", ".doc": "d0cf11e0", ".xls": "d0cf11e0", ".docx": "504b0304", ".xlsx": "504b0304", ".jpg": "ffd8ff", ".jpeg": "ffd8ff", ".png": "89504e47" };
async function checkContent(f: File) {
  const head = Buffer.from(await f.slice(0, 4).arrayBuffer()).toString("hex");
  if (!head.startsWith(starts[extension(f.name)])) throw new BadInput(`${f.name} could not be read. Save it again and retry.`);
}
const safeName = (name: string) => name.slice(0, -extension(name).length).replace(/[^A-Za-z0-9_-]+/g, "-").slice(0, 60) + extension(name);
const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(req: Request) {
  if (Number(req.headers.get("content-length")) > (MAX_TOTAL_MB + 0.4) * 1024 * 1024) return fail(`Your files are over ${MAX_TOTAL_MB} MB in total.`, 413);
  let row: Record<string, string | string[]>, files: File[];
  try {
    const f = await req.formData();
    noTrap(f.get("leave_empty"));
    const pick = (k: string) => f.getAll(k).filter((x): x is File => x instanceof File && x.size > 0);
    const [cv] = pick("cv"), docs = pick("documents"), problem = fileProblem(cv, docs);
    if (problem) throw new BadInput(problem);
    files = [cv, ...docs];
    await Promise.all(files.map(checkContent));
    const role = text(f.get("role"), 30);
    if (!Object.hasOwn(roles, role)) throw new BadInput();
    row = { request_key: text(f.get("requestKey"), 60), role, name: text(f.get("name"), 100), email: email(f.get("email")), phone: phone(f.get("phone")), experience: text(f.get("experience"), 1000, false) };
  } catch (e) {
    return fail((e instanceof BadInput && e.message) || "Check your details and try again.", 400);
  }
  if (!(await allowed("form", req.headers))) return fail(TOO_MANY_FORMS, 429);

  const folder = `medinest/applications/${randomUUID()}`;
  const ids = files.map((f, i) => `${folder}/${i + 1}-${safeName(f.name)}`);
  const cleanUp = () => Promise.allSettled(ids.map(removePrivate));
  try {
    const sent = await Promise.allSettled(files.map((f, i) => uploadPrivate(ids[i], f)));
    const bad = sent.find((r) => r.status === "rejected");
    if (bad) throw bad.reason;
    if (!(await save("applications", { ...row, files: ids }))) { await cleanUp(); return Response.json({ ok: true }); } // a retry: already saved
  } catch (e) {
    console.error("Application not saved:", e instanceof Error ? e.message : e);
    await cleanUp();
    return fail("Not saved.", 503);
  }
  const links = ids.map((id) => `${id.split("/").pop()}\n${privateLink(id, LINK_DAYS)}`).join("\n\n");
  await notify("New job application", row, `Files (links work for ${LINK_DAYS} days, then open them in Cloudinary: ${folder})\n\n${links}`)
    .catch((e) => console.error("Saved, but the email failed:", e instanceof Error ? e.message : e));
  return Response.json({ ok: true });
}

/** Server only. Private file storage: files open only through a signed link or the Cloudinary account. */
import { createHash } from "node:crypto";
import { env } from "./server";

function signed(params: Record<string, string>) {
  const p: Record<string, string> = { ...params, timestamp: String(Math.floor(Date.now() / 1000)) };
  const base = Object.keys(p).sort().map((k) => `${k}=${p[k]}`).join("&");
  return { ...p, api_key: env("CLOUDINARY_API_KEY"), signature: createHash("sha1").update(base + env("CLOUDINARY_API_SECRET")).digest("hex") };
}
const url = (action: string) => `https://api.cloudinary.com/v1_1/${env("CLOUDINARY_CLOUD_NAME")}/raw/${action}`;

async function post(action: string, params: Record<string, string>, file?: File) {
  const body = new FormData();
  for (const [k, v] of Object.entries(signed(params))) body.set(k, v);
  if (file) body.set("file", file);
  const r = await fetch(url(action), { method: "POST", body, signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw new Error(`Cloudinary answered ${r.status} to ${action}`);
}
export const uploadPrivate = (id: string, file: File) => post("upload", { public_id: id, type: "authenticated" }, file);
export const removePrivate = (id: string) => post("destroy", { public_id: id, type: "authenticated" });

/** A download link that stops working after the given number of days. */
export function privateLink(id: string, days: number) {
  const expires_at = String(Math.floor(Date.now() / 1000) + days * 86_400);
  return `${url("download")}?${new URLSearchParams(signed({ public_id: id, type: "authenticated", expires_at }))}`;
}

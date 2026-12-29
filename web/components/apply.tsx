"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { submitApplication } from "@/lib/api";
import { Trap } from "./trap";
import { CV_TYPES, DOC_TYPES, fileProblem, MAX_DOCS, MAX_TOTAL_MB } from "@/lib/uploads";

export function ApplyForm({ role, name }: { role: string; name: string }) {
  const [key] = useState(() => Date.now().toString(36) + Math.random().toString(36).slice(2)); // a retried application is saved once
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "done") done.current?.focus(); }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const f = new FormData(e.currentTarget);
    const pick = (k: string) => f.getAll(k).filter((x): x is File => x instanceof File && x.size > 0);
    const problem = fileProblem(pick("cv")[0], pick("documents"));
    setError(problem);
    if (problem) return;
    f.set("role", role); f.set("requestKey", key);
    setState("busy");
    try { await submitApplication(f); setState("done"); }
    catch (x) { setError(x instanceof Error ? x.message : ""); setState("idle"); }
  }
  if (state === "done") return <div ref={done} tabIndex={-1} role="status" className="card p-8 text-navy outline-none"><b>Thank you for applying.</b> We have your application and files, and our team will contact you.</div>;
  const lab = "font-semibold text-ink", file = "field file:mr-4 file:rounded-full file:border-0 file:bg-chip file:px-4 file:py-2 file:font-semibold file:text-link", hint = "mt-1 block text-sm font-normal text-soft";
  return (
    <form onSubmit={onSubmit} className="card grid gap-x-4 gap-y-5 p-6 sm:grid-cols-2 sm:p-8">
      <label className={`${lab} sm:col-span-2`}>Full name<input required name="name" maxLength={100} autoComplete="name" className="field" /></label>
      <label className={lab}>Email<input required name="email" type="email" autoComplete="email" className="field" /></label>
      <label className={lab}>Phone<input required name="phone" type="tel" autoComplete="tel" className="field" /></label>
      <label className={`${lab} sm:col-span-2`}>Your experience (optional)<textarea name="experience" rows={4} maxLength={1000} className="field" /></label>
      <label className={lab}>CV<input required name="cv" type="file" accept={CV_TYPES.join()} className={file} /><span className={hint}>PDF or Word</span></label>
      <label className={lab}>Certificates and other documents (optional)<input name="documents" type="file" multiple accept={DOC_TYPES.join()} className={file} /><span className={hint}>Up to {MAX_DOCS} files: PDF, Word, Excel, JPG or PNG</span></label>
      <p className="text-sm sm:col-span-2">All files together can be up to {MAX_TOTAL_MB} MB. We use your details only to review your application, under our <Link href="/policies" className="text-link underline">data protection policy</Link>.</p>
      <Trap />
      {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
      <button className="btn justify-self-start disabled:opacity-60 sm:col-span-2" disabled={state === "busy"}>{state === "busy" ? "Sending files..." : `Apply as a ${name}`}</button>
    </form>
  );
}

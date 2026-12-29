"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { startTransition, useActionState, useEffect, useId, useRef, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import type { Result } from "@/lib/records";

type Action = (prev: Result, f: FormData) => Promise<Result>;
/** Sends a form to a server action, keeps the answers when it fails, and shows the outcome. */
export function ActionForm({ action, submit, small, clear, confirm: ask, className = "grid gap-x-4 gap-y-4 sm:grid-cols-2", children }: {
  action: Action; submit: string; small?: boolean; clear?: boolean; confirm?: string; className?: string; children?: React.ReactNode;
}) {
  const [r, send, busy] = useActionState(action, {});
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => { if (clear && r.ok) form.current?.reset(); }, [r, clear]);
  return (
    <form ref={form} className={className} onSubmit={(e) => {
      e.preventDefault();
      if (busy || (ask && !confirm(ask))) return;
      const f = new FormData(e.currentTarget);
      startTransition(() => send(f));
    }}>
      {children}
      <div className={small ? "" : "col-span-full"}>
        <button disabled={busy} className={small ? "rounded-full border border-link px-4 py-1.5 text-sm font-semibold text-link hover:bg-chip disabled:opacity-60" : "btn !px-7 !py-3 disabled:opacity-60"}>{busy ? "Please wait..." : submit}</button>
        <div aria-live="polite">
          {r.error && <p className="mt-2 text-red-700">{r.error}</p>}
          {r.ok && <p className="mt-2 font-semibold text-green-800">{r.ok}</p>}
          {r.login && <div className="mt-2 rounded-lg bg-mint p-4 text-navy"><p>Email: <b className="break-all">{r.login.email}</b></p><p>Temporary password: <b className="font-mono text-lg">{r.login.password}</b></p><p className="mt-1 text-sm">Shown only once. Pass it on privately. A new password is chosen at first login.</p></div>}
        </div>
      </div>
    </form>
  );
}
export function PortalNav({ links }: { links: [string, string][] }) {
  const path = usePathname();
  return <nav aria-label="Portal" className="flex flex-wrap gap-x-6 gap-y-1">{links.map(([t, h]) => {
    const on = h === "/portal" ? path === h : path.startsWith(h);
    return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={`border-b-2 py-2 font-semibold ${on ? "border-white" : "border-transparent hover:border-white/50"}`}>{t}</Link>;
  })}</nav>;
}
/** Hides the public website's menu, footer and chat inside the portal. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/portal") ? null : children;
}
/** Password box with an eye button that shows what is being typed. */
export function PasswordField({ label, ...input }: { label: string } & React.ComponentProps<"input">) {
  const id = useId(), [show, setShow] = useState(false), Icon = show ? EyeOff : Eye;
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">{label}</label>
      <div className="relative">
        <input required {...input} id={id} type={show ? "text" : "password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} className="field pr-12" />
        <button type="button" aria-label={show ? "Hide password" : "Show password"} aria-controls={id} onClick={() => setShow(!show)} className="absolute top-1 right-0 bottom-0 grid w-12 place-items-center text-soft hover:text-link"><Icon size={20} aria-hidden /></button>
      </div>
    </div>
  );
}

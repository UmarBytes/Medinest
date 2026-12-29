"use client";
import Link from "next/link";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Bed, HandHeart, Landmark, Briefcase, Syringe, Accessibility, PersonStanding, Plus } from "lucide-react";
import { Stars } from "./ui";
import { CareScene, NurseScene, TherapyScene } from "./art";
import { getService, groups, type Group } from "@/lib/services";
import { reviews } from "@/lib/content";
import { submitPartnerRequest } from "@/lib/api";
import { Trap } from "./trap";

const tabs: { g: Group; I: React.ElementType; Art: React.ElementType; slugs: string[] }[] = [
  { g: "home-care", I: Accessibility, Art: CareScene, slugs: ["elderly-care", "respite-care", "caregivers", "part-time-caregiver", "medical-escort"] },
  { g: "home-nursing", I: Syringe, Art: NurseScene, slugs: ["private-nurse", "iv-drip", "stoma-care", "wound-care", "medication-administration", "ngt-feeding", "catheter-care"] },
  { g: "home-therapy", I: PersonStanding, Art: TherapyScene, slugs: ["physiotherapy", "occupational-therapy", "speech-therapy"] },
];
function useTabKeys(n: number, set: (i: number) => void) {
  return (e: React.KeyboardEvent, i: number) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (i + d + n) % n; set(next);
    (e.currentTarget.parentElement?.children[next] as HTMLElement)?.focus();
  };
}
export function ServiceTabs() {
  const [on, setOn] = useState(0);
  const keys = useTabKeys(tabs.length, setOn);
  const { g, Art, slugs } = tabs[on];
  return (
    <section className="pb-[60px]"><div className="mx-auto max-w-[1100px] px-5">
      <div className="grid items-center gap-6 lg:grid-cols-[170px_1fr] lg:gap-[26px]">
        <h2 className="h2 text-center lg:text-left">Our Services</h2>
        <div role="tablist" aria-label="Our Services" className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-[30px]">
          {tabs.map((t, i) => <button key={t.g} role="tab" id={`tab-${i}`} aria-selected={i === on} aria-controls="svc-panel" tabIndex={i === on ? 0 : -1} onKeyDown={(e) => keys(e, i)} onClick={() => setOn(i)}
            className={`flex h-[100px] flex-col items-center justify-center gap-2 rounded-xl px-2 text-[15px] shadow-card transition ${i === on ? "bg-brand font-semibold text-white" : "bg-white text-navy hover:bg-chip"}`}><t.I size={34} strokeWidth={1.4} aria-hidden />{groups[t.g].short}</button>)}
        </div>
      </div>
      <div role="tabpanel" id="svc-panel" aria-labelledby={`tab-${on}`} className="mt-10 flex flex-col-reverse items-center justify-between gap-8 lg:flex-row lg:pr-10 lg:pl-6">
        <div className="min-h-[366px] w-full max-w-[665px] rounded-[36px] bg-white p-7 sm:p-9">
          <h3 className="text-2xl font-medium"><Link href={`/services/${g}`} className="hover:text-link">{groups[g].short}</Link></h3>
          <p className="mt-6 leading-6 text-navy">{groups[g].text}</p>
          <div className="mt-9 flex flex-wrap gap-3">{slugs.map((s) => <Link key={s} href={`/services/${s}`} className="chip">{getService(s)!.name}</Link>)}</div>
        </div>
        <div className="relative w-[220px] shrink-0">
          <span className="absolute -top-2 -left-2 size-16 rounded-tl-[30px] border-t-2 border-l-2 border-dashed border-brand" /><span className="absolute -right-2 -bottom-2 size-16 rounded-br-[30px] border-r-2 border-b-2 border-dashed border-brand" />
          <div className="h-[290px] overflow-hidden rounded-[28px] bg-wave"><Art blobs={false} className="mt-6 h-[430px] max-w-none -translate-x-[150px]" /></div>
        </div>
      </div>
    </div></section>
  );
}
const partnerTabs = [{ n: "Hospitals", I: Bed }, { n: "Community Providers", I: HandHeart }, { n: "Government Organisations", I: Landmark }, { n: "Corporates", I: Briefcase }];
export function Partners() {
  const [on, setOn] = useState(0);
  const keys = useTabKeys(partnerTabs.length, setOn);
  const T = partnerTabs[on];
  return (
    <div className="card px-6 py-6 sm:px-8">
      <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-[50px]"><b className="text-navy">In partnership with</b>
        <div role="tablist" aria-label="Partner type" className="flex flex-wrap justify-center gap-x-10 gap-y-2">{partnerTabs.map((p, i) => <button key={p.n} role="tab" aria-selected={i === on} aria-controls="partner-panel" tabIndex={i === on ? 0 : -1} onKeyDown={(e) => keys(e, i)} onClick={() => setOn(i)} className={i === on ? "font-medium text-link" : "text-soft hover:text-link"}>{p.n}</button>)}</div></div>
      <div role="tabpanel" id="partner-panel" aria-label={T.n} className="mt-5 flex flex-wrap items-center justify-around gap-5 text-neutral-400">{[1, 2, 3, 4, 5, 6].map((i) => <span key={i} className={`flex items-center gap-1.5 text-[13px] font-semibold ${i > 4 ? "max-sm:hidden" : ""}`}><T.I size={22} aria-hidden />Partner logo</span>)}</div>
    </div>
  );
}
export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const n = reviews.length, go = (d: number) => setI((i + d + n) % n);
  const arrow = "grid size-10 shrink-0 place-items-center rounded-full text-neutral-500 hover:bg-white hover:text-deep";
  return (
    <section className="py-[70px]" aria-roledescription="carousel" aria-label="Customer reviews"><div className="wrap"><h2 className="h2 text-center">What our customers say</h2>
      <div className="mt-8 flex items-center gap-2 sm:gap-10"><button aria-label="Previous reviews" className={arrow} onClick={() => go(-1)}><ChevronLeft size={34} /></button>
        <div aria-live="polite" className="grid min-h-[230px] flex-1 gap-14 text-center lg:grid-cols-2">{[0, 1].map((k) => { const r = reviews[(i + k) % n]; return <figure key={k} className={k ? "hidden lg:block" : ""}><Stars /><h3 className="mt-2 text-xl font-bold">{r.title}</h3><blockquote className="mx-auto mt-3 max-w-[450px] text-[17px] leading-[27px] text-navy">{r.text}</blockquote><figcaption className="mt-4 text-soft">{r.by}, sample review</figcaption></figure>; })}</div>
        <button aria-label="Next reviews" className={arrow} onClick={() => go(1)}><ChevronRight size={34} /></button></div></div></section>
  );
}
export function Faqs({ items }: { items: { q: string; a: string }[] }) {
  const half = Math.ceil(items.length / 2);
  return <div className="grid items-start gap-4 lg:grid-cols-2 lg:gap-x-12">{[items.slice(0, half), items.slice(half)].map((col, c) => <div key={c} className="space-y-4">{col.map((f) => (
    <details key={f.q} className="group rounded-xl bg-white shadow-card"><summary className="flex min-h-[80px] list-none items-center justify-between gap-4 px-7 py-4 font-semibold text-navy">{f.q}<span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand text-white transition group-open:rotate-45"><Plus size={16} strokeWidth={3} /></span></summary><p className="px-7 pb-6 leading-6">{f.a}</p></details>))}</div>)}</div>;
}
const appSteps = [["Create your care profile", "Who is care for?", ["Myself", "My parent", "Someone else"]], ["Receive an assessment of your care needs", "Care assessment", ["Mobility", "Daily living", "Medical history"]], ["Book a visit and get matched to a Care Pro", "Choose a time", ["Mon, 9:00 AM", "Wed, 2:00 PM", "Fri, 10:00 AM"]], ["Pay as you go or save with prepaid packages", "Payment", ["Pay as you go", "10-hour package", "40-hour package"]], ["Stay updated with detailed visit reports", "Visit report", ["Breakfast: finished", "Walk: 15 minutes", "Mood: cheerful"]]] as const;
export function AppSteps() {
  const [on, setOn] = useState(0);
  return (
    <div className="mt-12 grid items-center gap-12 lg:grid-cols-2"><ol className="mx-auto w-full max-w-[480px] space-y-2">{appSteps.map(([t], i) => <li key={t}><button aria-pressed={i === on} onClick={() => setOn(i)} className={`flex w-full items-center gap-4 rounded-md border-2 px-4 py-4 text-left text-lg font-medium text-navy ${i === on ? "border-brand bg-mint" : "border-transparent hover:bg-chip"}`}><span className="text-2xl font-semibold text-link">0{i + 1}</span>{t}</button></li>)}</ol>
      <PhoneFrame title={appSteps[on][1]}><div className="space-y-3 p-4" aria-live="polite">{appSteps[on][2].map((o, i) => <div key={o} className={`rounded-lg border p-3 text-sm text-navy ${i ? "border-neutral-200 bg-white" : "border-brand bg-mint font-semibold"}`}>{o}</div>)}<div className="rounded-full bg-sun py-2.5 text-center text-sm font-semibold text-black">Continue</div></div></PhoneFrame></div>
  );
}
export function PhoneFrame({ title, eyebrow, children, className = "mx-auto" }: { title: string; eyebrow?: string; children: React.ReactNode; className?: string }) {
  return <div className={`w-[258px] overflow-hidden rounded-[30px] border-[9px] border-white bg-mist shadow-card ${className}`}><div className="mx-auto mb-2 flex h-5 w-28 items-center justify-center gap-2 rounded-b-xl bg-white"><span className="size-1.5 rounded-full bg-neutral-300" /><span className="h-1 w-8 rounded bg-neutral-300" /></div><div className="px-4 pb-2.5"><p className="text-[10px] text-soft">{eyebrow}</p><p className="text-sm font-semibold text-navy">{title}</p></div>{children}</div>;
}
export function PartnerForm() {
  const [key] = useState(() => Date.now().toString(36) + Math.random().toString(36).slice(2)); // a retried request is saved once
  const [st, setSt] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [why, setWhy] = useState("");
  if (st === "done") return <p role="status" className="card p-8 text-navy"><b>Thank you.</b> Your request is saved, and our team will contact you.</p>;
  return (
    <form className="card grid gap-4 p-7 sm:grid-cols-2" onSubmit={async (e) => { e.preventDefault(); if (st === "busy") return; const f = new FormData(e.currentTarget); const v = (k: string) => String(f.get(k)); setSt("busy"); try { await submitPartnerRequest({ requestKey: key, name: v("name"), organisation: v("organisation"), email: v("email"), phone: v("phone"), trap: v("leave_empty") }); setSt("done"); } catch (x) { setWhy(x instanceof Error ? x.message : ""); setSt("fail"); } }}>
      {[["name", "Your name", "text", "name"], ["organisation", "Organisation", "text", "organization"], ["email", "Work email", "email", "email"], ["phone", "Phone", "tel", "tel"]].map(([n, l, t, a]) => <label key={n} className="font-semibold">{l}<input required name={n} type={t} autoComplete={a} className="field" /></label>)}
      {st === "fail" && <p role="alert" className="text-red-700 sm:col-span-2">{why || "Your request could not be sent. Please try again."}</p>}
      <Trap />
      <button className="btn justify-self-start sm:col-span-2" disabled={st === "busy"}>{st === "busy" ? "Sending..." : "Request case study"}</button>
    </form>
  );
}

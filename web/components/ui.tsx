"use client";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { FaApple, FaGooglePlay } from "react-icons/fa6";
import { Clock, IdCard, Smartphone, Star, X, QrCode } from "lucide-react";
import { submitEnquiry } from "@/lib/api";
import { Trap } from "./trap";
import { site } from "@/lib/site";
import { reviews } from "@/lib/content";

export function Logo({ dark }: { dark?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 text-[22px] font-semibold ${dark ? "text-brand" : "text-white"}`}>
      <svg viewBox="0 0 48 42" className="h-9 w-10" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 20C10 38 38 38 44 20" /><path d="M9 28C16 33 32 33 39 28" opacity=".65" />
        <path d="M24 25C14 18 13 8 19 7C22 6.500 24 9 24 11C24 9 26 6.500 29 7C35 8 34 18 24 25Z" />
      </svg>
      {site.name}
    </span>
  );
}
export function Stars({ size = 26 }: { size?: number }) {
  return <span className="inline-flex gap-0.5" role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={size} className="fill-sun text-sun" />)}</span>;
}
export function StoreBadges({ small, center }: { small?: boolean; center?: boolean }) {
  const cls = `flex items-center gap-2 rounded-lg border border-neutral-500 bg-black text-left text-white transition hover:bg-neutral-800 ${small ? "px-2.5 py-1" : "px-3 py-1.5"}`;
  return (
    <div className={`flex flex-wrap gap-2.5 ${center ? "justify-center" : ""}`}>
      {[{ I: FaApple, n: "App Store" }, { I: FaGooglePlay, n: "Google Play" }].map(({ I, n }) => (
        <Link key={n} href="/about/app" className={cls}>
          <I size={small ? 20 : 26} aria-hidden />
          <span className="leading-none"><span className={small ? "block text-[8px]" : "block text-[10px]"}>Coming soon on</span><span className={small ? "text-sm font-medium" : "text-[19px] font-medium"}>{n}</span></span>
        </Link>
      ))}
    </div>
  );
}

const Ctx = createContext<(interest?: string) => void>(() => {});
export const useGetCare = () => useContext(Ctx);
export function GetCareButton({ className = "btn", children = "Get Care Now", interest }: { className?: string; children?: React.ReactNode; interest?: string }) {
  const open = useGetCare();
  return <button type="button" className={className} onClick={() => open(interest)}>{children}</button>;
}
export function GetCareProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [session, setSession] = useState(0);
  const [interest, setInterest] = useState<string>();
  const open = useCallback((i?: string) => { setInterest(i); setSession((n) => n + 1); ref.current?.showModal(); }, []);
  const perks = [
    { I: Clock, t: <>Tell us your needs and get a call in <b>your chosen window</b></> },
    { I: IdCard, t: <>See your <b>carer&apos;s</b> experience and qualifications</> },
    { I: Smartphone, t: <>Book, manage and pay for visits <b>all in one place</b></> },
  ];
  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog ref={ref} aria-labelledby="gc-title" onClick={(e) => { const t = e.target as HTMLElement; if (t === ref.current || t.closest("a")) ref.current?.close(); }}
        className="m-auto max-h-[calc(100dvh-24px)] w-[min(1000px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-lg bg-white p-0 text-ink backdrop:bg-[#424958]/85">
        <div className="relative bg-mint px-5 pt-10 pb-6 sm:px-10">
          <button type="button" aria-label="Close" onClick={() => ref.current?.close()} className="absolute top-3 right-3 rounded-full p-2 text-black hover:bg-white/60"><X /></button>
          <div className="grid gap-8 md:grid-cols-[1.15fr_1fr]">
            <div>
              <h2 id="gc-title" className="pr-8 text-[28px] leading-none font-bold sm:text-4xl">Get care now with {site.name}</h2>
              <ul className="mt-4 space-y-3">{perks.map(({ I, t }, i) => <li key={i} className="flex items-center gap-4 rounded-lg bg-white p-4"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint text-deep"><I /></span><span>{t}</span></li>)}</ul>
            </div>
            <div className="hidden flex-col items-center justify-center gap-3 text-center md:flex">
              <p>The {site.name} app is on its way</p>
              <div className="grid size-36 place-items-center rounded-2xl bg-white text-center text-xs text-soft shadow-lite"><span><QrCode size={56} className="mx-auto mb-2 text-navy" />QR code coming soon</span></div>
              <StoreBadges center />
            </div>
          </div>
          <h3 className="mt-7 text-center text-2xl font-bold">What our customers say</h3>
          <div className="mt-4 grid gap-6 sm:grid-cols-3">{reviews.slice(0, 3).map((r) => <div key={r.by} className="text-sm"><b className="text-black">{r.by}</b><p className="text-soft">Sample review</p><Stars size={17} /><p className="line-clamp-3 text-navy">{r.text}</p><Link href="/reviews" className="mt-2 inline-block border-b border-current text-link">Read more</Link></div>)}</div>
        </div>
        <EnquiryForm key={session} interest={interest} />
      </dialog>
    </Ctx.Provider>
  );
}

const reasons = ["Post-hospital discharge", "Home helper is unavailable", "Family caregiver is unavailable (work, travel)", "Family caregiver needs a break", "Long-term care for an older adult", "Therapy or rehabilitation", "Other"];
const interests = ["Personal Care", "Nursing", "Physiotherapy", "Speech Therapy", "Occupational Therapy", "Severe Disability Assessment"];
const windows = ["9am - 12pm", "12pm - 3pm", "3pm - 6pm"];

export function EnquiryForm({ interest }: { interest?: string }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [name, setName] = useState("");
  const [why, setWhy] = useState("");
  const [key] = useState(() => Date.now().toString(36) + Math.random().toString(36).slice(2)); // sent with retries so one enquiry is saved once
  const done = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "done") done.current?.focus(); }, [state]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "busy") return;
    const form = e.currentTarget, f = new FormData(form);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const er: Record<string, string> = {};
    if (!v("firstName")) er.firstName = "Enter your first name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) er.email = "Enter an email such as name@example.com.";
    if (!/^\+?[\d\s()-]+$/.test(v("phone")) || !/^\d{7,15}$/.test(v("phone").replace(/\D/g, ""))) er.phone = "Enter a phone number with 7 to 15 digits.";
    if (!v("reason")) er.reason = "Choose a reason.";
    if (!f.getAll("interests").length) er.interests = "Choose at least one type of care.";
    if (!f.getAll("callback").length) er.callback = "Choose at least one time.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) { form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus(); return; }
    setState("busy");
    try {
      await submitEnquiry({ requestKey: key, firstName: v("firstName"), lastName: v("lastName"), email: v("email"), phone: v("phone"), reason: v("reason"), interests: f.getAll("interests").map(String), callback: f.getAll("callback").map(String), sourcePage: location.pathname, trap: v("leave_empty") });
      setName(v("firstName")); setState("done");
    } catch (x) { setWhy(x instanceof Error ? x.message : ""); setState("fail"); }
  }
  if (state === "done") return (
    <div ref={done} tabIndex={-1} role="status" className="px-6 py-14 text-center outline-none">
      <h3 className="text-2xl font-bold">Thank you, {name}</h3>
      <p className="mx-auto mt-3 max-w-lg">Your request is saved, and a Care Advisor will call you back. A callback does not book a visit or create a charge.</p>
    </div>
  );
  const err = (k: string) => errors[k] && <span id={`e-${k}`} className="mt-1 block text-sm font-normal text-red-700">{errors[k]}</span>;
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });
  const req = <span className="text-red-700" aria-hidden> *</span>;
  const lab = "block font-semibold text-ink";
  const boxes = (k: string, legend: string, opts: string[]) => (
    <fieldset className="sm:col-span-2" {...aria(k)}><legend className={lab}>{legend}{req}</legend>
      <div className="mt-2 flex flex-wrap gap-x-7 gap-y-2.5">{opts.map((o) => <label key={o} className="flex items-center gap-2"><input type="checkbox" name={k} value={o} defaultChecked={k === "interests" && o === interest} className="size-[18px] accent-deep" />{o}</label>)}</div>{err(k)}
    </fieldset>
  );
  return (
    <form noValidate onSubmit={onSubmit} className="px-5 py-8 sm:px-10">
      <h2 className="text-center text-2xl font-bold">Speak to our Care Advisors</h2>
      <p className="mt-4">Fill out the form below and a Care Advisor will call you back with the information you need.</p>
      <p className="mt-1 text-sm">Fields marked <span className="text-red-700">*</span> are required.</p>
      <div className="mt-5 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <label className={lab}>First Name{req}<input name="firstName" autoComplete="given-name" className="field" {...aria("firstName")} />{err("firstName")}</label>
        <label className={lab}>Last Name<input name="lastName" autoComplete="family-name" className="field" /></label>
        <label className={lab}>Email{req}<input name="email" type="email" autoComplete="email" className="field" {...aria("email")} />{err("email")}</label>
        <label className={lab}>Phone{req}<input name="phone" type="tel" autoComplete="tel" className="field" {...aria("phone")} />{err("phone")}</label>
        <label className={`${lab} sm:col-span-2`}>Why are you seeking care support?{req}<select name="reason" defaultValue="" className="field" {...aria("reason")}><option value="" disabled>Select a reason</option>{reasons.map((r) => <option key={r}>{r}</option>)}</select>{err("reason")}</label>
        {boxes("interests", "What type of care are you interested in?", interests)}
        {boxes("callback", "When is a good time to call you?", windows)}
      </div>
      <p className="mt-6 text-sm">By submitting this form you agree to be contacted about your enquiry under our <Link href="/policies" className="text-link underline">data protection policy</Link>.</p>
      {state === "fail" && <p role="alert" className="mt-4 text-red-700">{why || "Your request could not be sent. Your answers are still here, so please try again."}</p>}
      <Trap />
      <button className="btn mt-6 disabled:opacity-60" disabled={state === "busy"}>{state === "busy" ? "Sending..." : "Get Care Now"}</button>
    </form>
  );
}

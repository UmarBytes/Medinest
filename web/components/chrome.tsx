"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Brain, Building2, ChevronDown, HandHeart, HeartPulse, Lightbulb, Mail, Menu, MessagesSquare, Phone, Ribbon, Share2, Stethoscope, Wallet, X, Activity, PersonStanding } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa6";
import { GetCareButton, Logo, useGetCare } from "./ui";
import { RolePortrait } from "./art";
import { site, telHref } from "@/lib/site";
import { roles } from "@/lib/content";
import { healthArticles, resourceArticles } from "@/lib/articles";
import { getService } from "@/lib/services";

type L = [string, string];
type Col = { title: string; icon: React.ElementType; tint: string; links: L[] };
type Item = { label: string; cols?: Col[]; roles?: boolean; promo?: { title: string; text: string; href: string; icon: React.ElementType }; all?: L[] };
const svc = (...slugs: string[]): L[] => slugs.map((s) => [getService(s)!.name, `/services/${s}`]);
const pain = (...slugs: string[]): L[] => slugs.map((s) => [`For ${getService(s)!.name.replace(" Treatment", "")}`, `/services/${s}`]);
const art = (list: typeof healthArticles, base: string, slugs: string[]): L[] => slugs.map((s) => { const a = list.find((x) => x.slug === s)!; return [a.menu ?? a.title, `/${base}/${s}`]; });
const teal = "#32bdc7", amber = "#f0a030", rose = "#f0686e";

const nav: Item[] = [
  { label: "About Us", cols: [
    { title: "About", icon: Lightbulb, tint: teal, links: [["Our Story", "/about"], ["Our Care Pros", "/about/carepros"], [`${site.name} App`, "/about/app"], ["Reviews", "/reviews"]] },
    { title: "Connect", icon: Share2, tint: amber, links: [["Help Centre", "/help"], ["Contact Us", "/contact-us"], ["Pressroom", "/resources?category=Pressroom"], ["Careers", "/jobs"]] } ] },
  { label: "Our Services", all: [["View All Services", "/services"], ["View All Pricing", "/pricing"]], cols: [
    { title: "Home Care & Nursing", icon: HandHeart, tint: teal, links: [...svc("home-care", "home-nursing", "elderly-care", "respite-care", "caregivers", "part-time-caregiver", "private-nurse", "medical-escort"), ["Subsidised Home Care & Nursing", "/subsidised-care"]] },
    { title: "Home Therapy", icon: PersonStanding, tint: amber, links: [...svc("home-therapy", "physiotherapy", "occupational-therapy", "speech-therapy"), ...pain("back-pain-treatment", "neck-pain-treatment", "knee-pain-treatment", "muscle-strain-treatment", "sports-injury-treatment"), ["Subsidised Home Therapy", "/subsidised-care"]] },
    { title: "Specialised Care", icon: Ribbon, tint: rose, links: svc("dementia-care", "parkinsons-disease-care", "cancer-care", "stroke-rehabilitation", "hypertension-care", "diabetes-care", "arthritis-treatment", "post-surgery-care", "palliative-care", "end-of-life-care") } ] },
  { label: "Care Pro Careers", roles: true, all: [["View All Careers", "/jobs"]] },
  { label: `${site.name} Academy`, promo: { title: `${site.name} Academy`, text: "Practical training to build caregiving and lifesaving skills with confidence", href: "/caregiver-training", icon: BookOpen } },
  { label: "Partnerships", promo: { title: "Partners", text: "See how we support hospitals, clinics and organisations", href: "/partners", icon: Building2 } },
  { label: "Health", all: [["View All", "/health"]], cols: [
    { title: "Conditions", icon: HeartPulse, tint: teal, links: art(healthArticles, "health", ["dementia", "stroke", "parkinsons-disease", "cancer", "hypertension", "diabetes", "heart-attack", "pneumonia", "sports-injuries", "bedsores", "fracture"]) },
    { title: "Symptoms", icon: Activity, tint: amber, links: art(healthArticles, "health", ["stroke-symptoms", "dementia-symptoms", "parkinsons-symptoms"]) },
    { title: "Procedures", icon: Stethoscope, tint: rose, links: art(healthArticles, "health", ["stoma", "palliative-care", "physiotherapy", "speech-therapy", "iv-drip"]) } ] },
  { label: "Resources", all: [["View All", "/resources"]], cols: [
    { title: "Costs & Financing", icon: Wallet, tint: teal, links: art(resourceArticles, "resources", ["financial-assistance", "health-insurance-basics", "planning-care-costs"]) },
    { title: "Facilities", icon: Building2, tint: amber, links: art(resourceArticles, "resources", ["nursing-homes", "hospital-to-home", "day-care-centres"]) },
    { title: "Caregiving", icon: Brain, tint: rose, links: art(resourceArticles, "resources", ["activities-of-daily-living", "activities-for-elderly", "caregiver-stress", "fall-prevention", "support-groups", "hiring-home-help"]) } ] },
];

const Dot = ({ c }: { c: Col }) => <span className="grid size-9 place-items-center rounded-full" style={{ background: `${c.tint}26`, color: c.tint }}><c.icon size={20} aria-hidden /></span>;

function Panel({ item }: { item: Item }) {
  return (
    <div className="rounded-b-md bg-white p-6 text-left shadow-[0_6px_16px_rgb(0_0_0/.25)]">
      {item.cols && <div className="flex">{item.cols.map((c, i) => (
        <div key={c.title} className={`w-[200px] ${i ? "border-l border-neutral-200 pl-5" : ""}`}><Dot c={c} /><p className="mt-3 mb-3 font-bold text-navy">{c.title}</p>
          <ul className="space-y-2.5 pr-3 text-sm">{c.links.map(([t, h]) => <li key={t}><Link href={h} className="text-soft hover:text-link">{t}</Link></li>)}</ul></div>
      ))}</div>}
      {item.roles && <div className="flex">{Object.entries(roles).map(([k, r], i) => (
        <Link key={k} href={`/jobs/${k}`} className={`w-[215px] px-4 text-center ${i ? "border-l border-neutral-200" : ""}`}><RolePortrait role={k} className="mx-auto h-[125px]" /><b className="mt-3 block text-navy">{r.name}</b><span className="mt-2 block text-sm text-soft">{r.line}</span></Link>
      ))}</div>}
      {item.promo && <Link href={item.promo.href} className="flex w-[330px] items-center gap-4"><span className="grid size-16 shrink-0 place-items-center rounded-full bg-mint text-deep"><item.promo.icon size={30} /></span><span><b className="block text-navy">{item.promo.title}</b><span className="mt-1 block text-sm text-soft">{item.promo.text}</span></span></Link>}
      {item.all && <div className="mt-5 flex justify-around text-sm font-medium">{item.all.map(([t, h]) => <Link key={t} href={h} className="text-soft hover:text-link">{t}</Link>)}</div>}
    </div>
  );
}
const Flag = () => <svg viewBox="0 0 30 22" className="h-[22px] w-[30px] rounded-[3px]" aria-hidden><rect width="30" height="22" fill="#0a5c36" /><rect width="7.500" height="22" fill="#fff" /><circle cx="19" cy="11" r="6" fill="#fff" /><circle cx="21" cy="9.500" r="5.300" fill="#0a5c36" /><circle cx="22.500" cy="7.800" r="1.200" fill="#fff" /></svg>;

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const root = useRef<HTMLElement>(null);
  const close = () => { setOpen(null); setDrawer(false); };
  useEffect(close, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    const out = (e: PointerEvent) => !root.current?.contains(e.target as Node) && close();
    addEventListener("keydown", key); addEventListener("pointerdown", out);
    return () => { removeEventListener("keydown", key); removeEventListener("pointerdown", out); };
  }, []);
  const hover = (v: string | null) => (e: React.PointerEvent) => { if (e.pointerType === "mouse") setOpen(v); };
  return (
    <header ref={root} className="sticky top-0 z-40 bg-head text-white" onClick={(e) => (e.target as HTMLElement).closest("a") && close()}>
      <div className="wrap hidden lg:block">
        <div className="flex h-[71px] items-center justify-between border-b border-white/40">
          <Link href="/" aria-label={`${site.name} home`}><Logo /></Link>
          <div className="flex items-center gap-2.5 text-sm">
            <a href={telHref(site.phones[0])} className="flex h-10 items-center gap-2 rounded-full border border-white px-5 font-bold"><Phone size={18} className="fill-white" />{site.phones[0]}</a>
            <GetCareButton className="h-10 rounded-full bg-white px-5 font-medium text-link hover:bg-mint" />
            <Link href="/login" className="px-2 font-bold hover:underline">Log in</Link>
            <div className="relative ml-2" onPointerEnter={hover("city")} onPointerLeave={hover(null)}>
              <button aria-expanded={open === "city"} aria-label={`Location: ${site.city}`} onClick={() => setOpen("city")} className="flex items-center gap-3 p-1"><Flag /><ChevronDown size={12} strokeWidth={4} /></button>
              {open === "city" && <div className="absolute top-full right-0 z-10 pt-3"><ul className="w-52 rounded-md bg-white p-2 text-navy shadow-card"><li className="flex justify-between rounded bg-chip px-3 py-2 font-semibold">{site.city}<span className="font-normal">Selected</span></li>{["Karachi", "Islamabad"].map((c) => <li key={c} className="flex justify-between px-3 py-2 text-soft">{c}<span>Coming soon</span></li>)}</ul></div>}
            </div>
          </div>
        </div>
        <nav aria-label="Main" className="relative flex h-[54px] justify-center">
          {nav.map((it, i) => (
            <div key={it.label} className={i < 5 ? "xl:relative" : "relative"} onPointerEnter={hover(it.label)} onPointerLeave={hover(null)}>
              <button aria-expanded={open === it.label} onClick={() => setOpen(it.label)} className="flex h-full items-center gap-2 px-4 text-[15px] font-semibold xl:px-[26px]">{it.label}<svg width="7" height="6" aria-hidden><path d="M0 0H7L3.500 6Z" fill="currentColor" /></svg></button>
              {open === it.label && <div className={`absolute top-full z-10 ${i < 1 ? "left-0" : i < 3 ? "left-0 xl:-left-40" : i < 5 ? "left-1/2 -translate-x-1/2" : "right-0"}`}><Panel item={it} /></div>}
            </div>
          ))}
        </nav>
      </div>
      <div className="flex h-[54px] items-center justify-between px-4 lg:hidden">
        <button aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} onClick={() => setDrawer(!drawer)} className="p-2">{drawer ? <X /> : <Menu />}</button>
        <Link href="/" aria-label={`${site.name} home`} className="scale-[.85]"><Logo /></Link>
        <a href={telHref(site.phones[0])} className="flex items-center gap-1.5 rounded-full bg-sun px-3 py-1.5 text-xs font-bold text-black"><Phone size={15} className="fill-black" />Call us</a>
      </div>
      {drawer && <nav aria-label="Mobile" className="absolute inset-x-0 top-full max-h-[calc(100dvh-54px)] overflow-y-auto bg-white p-5 text-navy shadow-card lg:hidden">
        {nav.map((it) => <details key={it.label} name="m" className="group border-b border-neutral-200"><summary className="flex list-none items-center justify-between py-4 font-semibold">{it.label}<ChevronDown size={18} className="group-open:rotate-180" /></summary>
          <div className="pb-4 pl-3">{it.cols?.map((c) => <div key={c.title} className="mb-3"><p className="mb-1 font-bold text-link">{c.title}</p>{c.links.map(([t, h]) => <Link key={t} href={h} className="block py-2 text-soft">{t}</Link>)}</div>)}
            {it.roles && Object.entries(roles).map(([k, r]) => <Link key={k} href={`/jobs/${k}`} className="block py-2 text-soft">{r.name}</Link>)}
            {it.promo && <Link href={it.promo.href} className="block py-2 text-soft">{it.promo.title}</Link>}
            {it.all?.map(([t, h]) => <Link key={t} href={h} className="block py-2 font-semibold">{t}</Link>)}</div></details>)}
        <GetCareButton className="btn mt-5 w-full" />
        <Link href="/login" className="mt-4 block py-2 text-center font-semibold text-link">Log in</Link>
      </nav>}
    </header>
  );
}

const foot: [string, L[]][] = [
  ["About", [["Our Story", "/about"], ["Our Care Pros", "/about/carepros"], [`${site.name} App`, "/about/app"], ["Reviews", "/reviews"]]],
  ["Holistic Healthcare", [["Home Care", "/services/home-care"], ["Home Nursing", "/services/home-nursing"], ["Home Therapy", "/services/home-therapy"], ["Health A-Z", "/health"], ["Resources", "/resources"], ["Pricing", "/pricing"]]],
  ["Care Pro Careers", [["Nurse Jobs", "/jobs/nurse"], ["Therapist Jobs", "/jobs/therapist"], ["Caregiver Jobs", "/jobs/caregiver"]]],
  ["Care Network", [["Partners", "/partners"], [`${site.name} Academy`, "/caregiver-training"]]],
  ["Connect", [["Help Centre", "/help"], ["Contact Us", "/contact-us"], ["Pressroom", "/resources?category=Pressroom"], ["Careers", "/jobs"]]],
];
export function Footer() {
  return (
    <footer className="bg-mist"><div className="wrap"><div className="grid gap-9 border-t border-neutral-300 pt-10 md:grid-cols-[1.5fr_repeat(5,1fr)]">
      <div><Link href="/" aria-label={`${site.name} home`} className="inline-block"><Logo dark /></Link><p className="mt-6 flex max-w-60 gap-3 text-sm text-soft"><Mail size={20} className="shrink-0" />{site.address}</p>
        <div className="mt-4 flex gap-3 text-sm text-soft"><Phone size={20} className="shrink-0" /><ul className="space-y-1.5">{site.phones.map((p) => <li key={p}><a href={telHref(p)} className="hover:text-link">{p}</a></li>)}</ul></div>
        {/* Add profile URLs here once the accounts exist. */}
        <div className="mt-10 flex gap-6 text-neutral-400" aria-hidden><FaFacebookF size={20} /><FaInstagram size={20} /><FaLinkedinIn size={20} /></div></div>
      {foot.map(([t, ls]) => <div key={t}><p className="mb-2 text-[13px] font-bold uppercase">{t}</p><ul className="space-y-2 text-[15px]">{ls.map(([n, h]) => <li key={n}><Link href={h} className="hover:text-link">{n}</Link></li>)}</ul></div>)}
    </div><p className="py-8 text-sm text-soft md:text-right"><Link href="/policies" className="font-medium text-ink hover:text-link">Policies</Link> © {new Date().getFullYear()} {site.name}. All rights reserved.</p></div></footer>
  );
}

export function ChatWidget() {
  const open = useGetCare();
  const [tip, setTip] = useState(false);
  useEffect(() => { const t = setTimeout(() => { if (!sessionStorage.getItem("chat-tip") && innerWidth >= 1024) setTip(true); }, 2500); return () => clearTimeout(t); }, []);
  const hide = () => { setTip(false); sessionStorage.setItem("chat-tip", "1"); };
  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-2 sm:right-7">
      {tip && <div className="relative w-60 rounded-md bg-white p-4 pr-8 text-sm leading-6 text-black shadow-card">Hello from {site.name}! Are you looking for care for yourself or a loved one?<button aria-label="Dismiss message" onClick={hide} className="absolute top-2 right-2"><X size={16} /></button></div>}
      <button aria-label="Contact a Care Advisor" onClick={() => { hide(); open(); }} className="grid size-[60px] place-items-center rounded-full bg-[#f9b700] text-navy shadow-card hover:brightness-95"><MessagesSquare size={28} /></button>
    </div>
  );
}

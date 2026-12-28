import Link from "next/link";
import { notFound } from "next/navigation";
import { Activity, Apple, Brain, Building2, HandHeart, HeartPulse, Newspaper, Stethoscope, Wallet, FileText } from "lucide-react";
import { Hero, PersonalCta, Prose } from "./sections";
import { GetCareButton } from "./ui";
import { CareScene, RolePortrait } from "./art";
import type { Article } from "@/lib/articles";

const look: Record<string, { I: React.ElementType; bg: string; blob: string; text: string }> = {
  "Acute Conditions": { I: HeartPulse, bg: "#ffd9d2", blob: "#ff8b70", text: "#b0452b" }, "Chronic Conditions": { I: Brain, bg: "#cfeff2", blob: "#32bdc7", text: "#14808a" },
  "Procedures & Treatments": { I: Stethoscope, bg: "#d6f5e2", blob: "#4fcf80", text: "#1f7a45" }, Symptoms: { I: Activity, bg: "#dcdffd", blob: "#7b8cf8", text: "#4a58c4" },
  "Caregiving Support": { I: HandHeart, bg: "#fdebc6", blob: "#f8b63c", text: "#8f5f00" }, "Costs & Financing": { I: Wallet, bg: "#d6f5e2", blob: "#4fcf80", text: "#1f7a45" },
  "Health Facilities": { I: Building2, bg: "#dcdffd", blob: "#7b8cf8", text: "#4a58c4" }, Lifestyle: { I: Apple, bg: "#ffd9d2", blob: "#ff8b70", text: "#b0452b" }, Pressroom: { I: Newspaper, bg: "#cfeff2", blob: "#32bdc7", text: "#14808a" },
};
const people = ["nurse", "elder", "caregiver", "therapist", "doctor"];
export function Cover({ a, n = 0, big }: { a: Article; n?: number; big?: boolean }) {
  const l = look[a.cat];
  return <div className={`relative overflow-hidden ${big ? "h-[220px] rounded-2xl sm:h-[360px]" : "h-[190px]"}`} style={{ background: l.bg }}><span className="absolute -right-10 -bottom-24 size-72 rounded-full opacity-40" style={{ background: l.blob }} /><l.I aria-hidden strokeWidth={1.2} className={`absolute top-1/2 left-[12%] -translate-y-1/2 ${big ? "size-28 sm:size-44" : "size-24"}`} style={{ color: l.blob }} /><RolePortrait role={people[n % 5]} className={`absolute right-4 bottom-0 ${big ? "h-[95%]" : "h-[92%]"}`} /></div>;
}
const PER = 9;
export async function ArticleIndex({ base, title, text, cats, all, search }: { base: string; title: string; text: string; cats: string[]; all: Article[]; search: Promise<{ category?: string; page?: string }> }) {
  const q = await search;
  const cat = cats.includes(q.category ?? "") ? q.category : undefined;
  const list = cat ? all.filter((a) => a.cat === cat) : all;
  const pages = Math.ceil(list.length / PER), page = Math.min(Math.max(1, Number(q.page) || 1), pages);
  const href = (c?: string, p = 1) => { const u = new URLSearchParams(); if (c) u.set("category", c); if (p > 1) u.set("page", String(p)); const s = u.toString(); return `/${base}${s ? `?${s}` : ""}`; };
  return <><Hero title={title} text={text} art={<CareScene className="h-[250px] lg:h-[340px]" />} />
    <div className="wrap pb-16"><nav aria-label="Categories" className="flex flex-wrap justify-center gap-x-9 gap-y-3">{cats.map((c) => { const I = look[c].I; return <Link key={c} scroll={false} href={href(c === cat ? undefined : c)} aria-current={c === cat ? "true" : undefined} className={`flex items-center gap-2 border-b-2 pb-1 ${c === cat ? "border-brand font-semibold text-link" : "border-transparent text-soft hover:text-link"}`}><I size={20} strokeWidth={1.5} aria-hidden />{c}</Link>; })}</nav>
      <div className="mt-9 grid gap-9 sm:grid-cols-2 lg:grid-cols-3">{list.slice((page - 1) * PER, page * PER).map((a) => <article key={a.slug} className="relative overflow-hidden rounded-xl bg-white shadow-lite transition hover:-translate-y-1"><Cover a={a} n={all.indexOf(a)} /><div className="p-5 pt-8 pb-9"><p className="text-xs font-bold uppercase" style={{ color: look[a.cat].text }}>{a.cat}</p><h2 className="mt-2 text-[21px] leading-[30px] font-bold"><Link href={`/${base}/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h2><p className="mt-2 text-sm leading-6 text-soft">{a.excerpt}</p></div></article>)}</div>
      {pages > 1 && <nav aria-label="Pages" className="mt-10 flex justify-center gap-6">{Array.from({ length: pages }, (_, i) => <Link key={i} href={href(cat, i + 1)} aria-current={page === i + 1 ? "page" : undefined} className={page === i + 1 ? "border-b-2 border-brand text-link" : "text-soft"}>{i + 1}</Link>)}{page < pages && <Link href={href(cat, page + 1)} className="text-soft">Next</Link>}</nav>}
    </div><PersonalCta /></>;
}
export function ArticlePage({ base, all, slug }: { base: string; all: Article[]; slug: string }) {
  const a = all.find((x) => x.slug === slug);
  if (!a) notFound();
  const l = look[a.cat], id = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const more = all.filter((x) => x.cat === a.cat && x !== a).slice(0, 3);
  return <div className="bg-white pt-14 pb-16"><div className="mx-auto max-w-[1040px] px-5">
    <div className="relative mr-3 mb-3 sm:mr-5 sm:mb-5"><span className="absolute top-3 -right-3 -bottom-3 left-3 rounded-2xl bg-chip sm:top-5 sm:-right-5 sm:-bottom-5 sm:left-5" /><Cover a={a} n={all.indexOf(a)} big /></div>
    <p className="mt-12 flex items-center justify-center gap-3 text-sm font-bold uppercase" style={{ color: l.text }}><span className="h-1 w-12" style={{ background: l.blob }} />{a.cat}<span className="h-1 w-12" style={{ background: l.blob }} /></p>
    <h1 className="mt-3 text-center text-[30px] leading-tight font-bold sm:text-[34px]">{a.title}</h1><p className="mt-4 text-center text-soft">by the {base === "health" ? "health" : "care"} editorial team</p>
    <div className="mt-12 grid gap-10 lg:grid-cols-[300px_1fr]"><aside className="space-y-4 self-start lg:sticky lg:top-36"><div className="rounded-xl bg-mint p-5 text-center"><p className="mb-4 text-lg leading-7 font-bold text-navy">Make Home Care Personal To Your Loved One</p><GetCareButton className="btn w-full !py-3" /></div>
      <nav aria-label="Contents" className="rounded-xl bg-mist p-6 shadow-card"><p className="mb-3 flex items-center gap-2 font-bold text-soft uppercase"><FileText size={22} />Contents</p><ol className="divide-y divide-neutral-300">{a.sections.map((s, i) => <li key={s.h}><a href={`#${id(s.h)}`} className="flex gap-3 py-3 font-semibold text-link"><span>{i + 1}.</span>{s.h}</a></li>)}</ol></nav></aside>
      <Prose className="text-[17px]"><p>{a.excerpt}</p>{a.sections.map((s) => <section key={s.h}><h2 id={id(s.h)} className="!mt-8 !text-[22px]">{s.h}</h2>{s.p && <p>{s.p}</p>}{s.list && <ul>{s.list.map((x) => <li key={x}>{x}</li>)}</ul>}</section>)}<p className="mt-8 rounded-lg bg-mist p-4 text-sm leading-6">This article is general information and does not replace advice from a doctor. In an emergency, contact your local emergency service.</p></Prose></div>
    {more.length > 0 && <div className="mt-12"><h2 className="text-2xl font-bold">Related reading</h2><div className="mt-5 flex flex-wrap gap-3">{more.map((m) => <Link key={m.slug} href={`/${base}/${m.slug}`} className="chip">{m.title}</Link>)}</div></div>}
  </div></div>;
}

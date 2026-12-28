import Link from "next/link";
import { Activity, Bandage, BookOpen, Brain, BrainCircuit, CalendarHeart, ChevronDown, ClipboardCheck, ClipboardList, Coffee, Droplet, FolderHeart, Hand, HandHeart, HeartPulse, HeartPlus, House, MapPin, MessageSquareText, PersonStanding, ReceiptText, Ribbon, Star, Timer, Users, UserRoundCheck, WashingMachine } from "lucide-react";
import { CareScene, StepArt, TeamScene, Wave } from "./art";
import { GetCareButton, StoreBadges } from "./ui";
import { PhoneFrame } from "./interactive";
import { site } from "@/lib/site";
import { getService } from "@/lib/services";

export function Hero({ title, text, children, art, tone = "teal", fill = "#f6f6f8", center, flush }: { title: string; text?: string; children?: React.ReactNode; art?: React.ReactNode; tone?: "teal" | "mint"; fill?: string; center?: boolean; flush?: boolean }) {
  const t = tone === "teal";
  const mid = center || !art;
  return (<>
    <section className={`relative overflow-hidden ${t ? "bg-brand" : "bg-mint"}`}>
      <div className={`wrap relative ${mid ? "pt-12 pb-[120px] text-center lg:pb-[170px]" : "grid items-end gap-6 pt-10 max-lg:text-center lg:min-h-[430px] lg:grid-cols-[1fr_1.15fr]"}`}>
        <div className={mid ? "mx-auto max-w-[900px]" : "z-10 lg:self-center lg:pb-24"}>
          <h1 className={`text-[32px] leading-tight font-bold sm:text-[40px] ${t ? "!text-white" : ""}`}>{title}</h1>
          {text && <p className={`mx-auto mt-3 max-w-[640px] text-[17px] leading-7 ${mid ? "" : "lg:mx-0 lg:max-w-[480px]"} ${t ? "text-white" : "text-navy"}`}>{text}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {!mid && <div className="flex justify-center max-lg:pb-6 lg:justify-end">{art}</div>}
      </div>
      <Wave fill={fill} />
    </section>
    {/* Overlaps the hero by 4px to hide a hairline at fractional screen scaling. */}
    <div className={`relative -mt-1 ${flush ? "h-1" : "h-9 lg:h-13"}`} style={{ background: fill }} /></>
  );
}
const usps = [[Users, "Carefully selected Care Professionals", "#7b8cf8"], [HeartPlus, "Day and night care options", "#ff8b70"], [Star, "A report after every visit", "#f8b63c"], [MapPin, "Care at home or in hospital", "#4fd07f"]] as const;
export const UspStrip = () => <div className="wrap grid gap-6 pt-4 pb-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-14">{usps.map(([I, t, c]) => <div key={t} className="flex items-center gap-5 text-sm leading-5 text-navy"><span className="grid h-[50px] w-[60px] shrink-0 place-items-center rounded-tl-lg rounded-tr-[26px] rounded-br-lg rounded-bl-[26px] bg-white shadow-card" style={{ color: c }}><I size={26} fill={c} stroke={c === "#ff8b70" || c === "#4fd07f" ? "#fff" : c} aria-hidden /></span>{t}</div>)}</div>;

export function HowItWorks() {
  const steps = [`Tell ${site.name} what you need`, "Set up a care plan and get matched to a Care Pro", "Receive care from our Care Pros", "Book, manage and pay for visits all in one place"];
  return (
    <section className="bg-mint pt-12 pb-10"><div className="wrap text-center"><h2 className="h2">How {site.name} works</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map((s, i) => <li key={s} className="flex flex-col items-center"><StepArt n={(i + 1) as 1} className="h-[180px]" /><p className="mt-5 max-w-[250px] text-lg leading-7 font-bold text-black">{s}</p>{i === 0 && <div className="mt-2"><StoreBadges small center /></div>}</li>)}</ol>
      <Link href="/about/app" className="btn mt-10">Explore {site.name} App</Link></div></section>
  );
}
const why = [
  [Timer, "No Long Commitment", "Book flexible visits when you need them, with no ongoing contract.", "#f0a030"], [ReceiptText, "Transparent Pricing", "See what a visit will cost before you confirm it.", "#28b0bd"], [UserRoundCheck, "Dedicated Care Professionals", "Receive care from people chosen for their skill, experience and manner.", "#5f7cf0"],
  [FolderHeart, "Personalised Care Plans", "Work with a Care Advisor on a plan built around your needs and choices.", "#4fcf80"], [CalendarHeart, "Long-Term Care Packages", "Make your budget go further with packages that lower the hourly rate.", "#eebc3c"], [ClipboardCheck, "Care Reporting", "Read a report after each visit, so you always know how your loved one is doing.", "#ee6075"],
] as const;
export const IconGrid = ({ items }: { items: readonly (readonly [React.ElementType, string, string, string?])[] }) => <div className="grid gap-x-14 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{items.map(([I, t, d, c = "#18a3ae"]) => <div key={t}><span className="grid size-14 place-items-center rounded-full" style={{ background: `${c}22`, color: c }}><I size={32} strokeWidth={1.5} aria-hidden /></span><h3 className="mt-4 font-bold">{t}</h3><p className="mt-4 leading-6 text-soft">{d}</p></div>)}</div>;
export const WhyFamilies = () => <section className="rounded-b-[60px] bg-white pt-14 pb-20 lg:rounded-b-[100px]"><div className="wrap"><h2 className="h2 text-center">Why Families Prefer {site.name}</h2><div className="mt-12"><IconGrid items={why} /></div><div className="mt-12 text-center"><GetCareButton /></div></div></section>;

const cond = [[Brain, "Dementia", "dementia-care"], [Droplet, "Diabetes", "diabetes-care"], [Activity, "Hypertension", "hypertension-care"], [BrainCircuit, "Stroke", "stroke-rehabilitation"], [Ribbon, "Cancer", "cancer-care"], [Hand, "Parkinson's", "parkinsons-disease-care"]] as const;
const need = [[HandHeart, "Respite Care for Caregiver", "respite-care"], [House, "Stay-in Care", "home-care"], [WashingMachine, "Relief for Home Helper", "part-time-caregiver"], [Coffee, "Companionship", "elderly-care"], [Bandage, "Post-Hospital Discharge", "post-surgery-care"]] as const;
export function CareNeeds() {
  const Row = ({ I, t, items }: { I: React.ElementType; t: string; items: readonly (readonly [React.ElementType, string, string])[] }) => (
    <div className="mt-14"><h3 className="flex items-center gap-5 text-xl font-bold !text-link"><I size={46} className="fill-brand stroke-white" strokeWidth={1.3} aria-hidden />{t}</h3>
      <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">{items.map(([X, n, s]) => <Link key={n} href={`/services/${s}`} className="card flex min-h-[150px] flex-col items-center gap-4 px-3 pt-5 pb-4 text-center text-navy transition hover:-translate-y-1 hover:text-link"><X size={44} strokeWidth={1.3} aria-hidden />{n}</Link>)}</div></div>);
  return <section className="py-[60px]"><div className="wrap"><h2 className="h2 text-center">Only the best care for you and your loved ones</h2><p className="mt-3 text-center text-[17px] text-navy">Get a personalised care plan. Here&apos;s what we can help with.</p><Row I={HeartPulse} t="Medical Conditions" items={cond} /><Row I={MessageSquareText} t="Reasons of Engagement" items={need} /></div></section>;
}
const Tag = ({ a, b, className }: { a: string; b: string; className: string }) => <div className={`absolute rounded-2xl bg-white px-3.5 py-3 text-center text-sm text-soft shadow-card ${className}`}><b className="block text-2xl leading-7 text-navy">{a}</b>{b}</div>;
export function Screening() {
  return (
    <section className="relative mt-24 bg-brand"><div className="wrap relative flex flex-col items-center justify-between lg:flex-row">
      <div className="relative -mt-32 w-full max-w-[560px] lg:ml-24"><TeamScene className="h-auto w-full" /><Tag a="100%" b="screened" className="top-[46%] left-0 sm:-left-6" /><Tag a="6 step" b="process" className="right-0 bottom-[14%] sm:-right-6" /></div>
      <h2 className="h2 max-w-[380px] py-6 text-center !text-white lg:text-right">Care Professionals You Can Rely On</h2></div>
      <div className="mx-auto max-w-[1100px] rounded-t-[50px] bg-deep px-5 pt-9 pb-12 text-center text-white"><p className="text-lg">Care Professionals are <b>thoroughly screened</b> to ensure care quality</p>
        <ol className="mt-8 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">{["Application", "Interview", "Screening", "Training", "Onboarding", "Reviews and Audits"].map((s, i) => <li key={s} className="relative font-semibold"><span className="mx-auto mb-4 grid size-[46px] place-items-center rounded-full border-2 border-white text-2xl font-bold">{i + 1}</span>{i < 5 && <span className="absolute top-[23px] left-[calc(50%+40px)] hidden w-[calc(100%-80px)] border-t border-dashed border-white lg:block" />}{s}</li>)}</ol></div></section>
  );
}
export function AppPhones() {
  const Card = ({ t, tags }: { t: string; tags: string[] }) => <div className="rounded-lg bg-white p-3 shadow-lite"><b className="text-[12px] text-navy">{t}</b><div className="mt-2 flex flex-wrap gap-1">{tags.map((x) => <span key={x} className="rounded bg-mist px-1.5 py-1 text-[9px] text-navy">{x}</span>)}</div></div>;
  return (
    <div className="flex items-end justify-center" aria-hidden>
      <PhoneFrame className="h-[460px] shrink-0 rounded-b-none border-b-0" eyebrow="Let's make an" title="Appointment"><div className="h-full space-y-3 bg-brand p-3"><div className="space-y-3 rounded-lg bg-mist p-3"><p className="flex items-center gap-2 text-[13px] font-medium text-navy"><HandHeart size={20} className="text-deep" />Which service do you need?</p><Card t="Home Personal Care & Nursing" tags={["Companionship", "Respite Care", "Meals", "Staying Active", "Tube Care"]} /><Card t="Home Therapy" tags={["Physiotherapy", "Speech Therapy", "Occupational"]} /><Card t="Specialised Care" tags={["Stroke", "Dementia"]} /></div></div></PhoneFrame>
      <PhoneFrame className="hidden h-[310px] shrink-0 rounded-b-none border-b-0 sm:block" eyebrow="Let's make an" title="Appointment"><div className="h-full bg-brand p-3"><div className="rounded-lg bg-mist p-3"><p className="text-[13px] font-medium text-navy">Who is this appointment for?</p><div className="mt-3 flex gap-2 text-center text-[11px]"><span className="flex-1 rounded-lg bg-white py-5 text-navy shadow-lite">Myself</span><span className="flex-1 rounded-lg bg-brand py-5 text-white">Add recipient</span></div><p className="mt-4 text-[11px] font-bold text-navy">In-Person Care Assessment</p></div></div></PhoneFrame>
    </div>
  );
}
export const AppPromo = () => (
  <section className="overflow-hidden rounded-b-[60px] bg-deep lg:rounded-b-[100px]"><div className="mx-auto grid max-w-[1100px] items-center gap-10 px-5 pt-12 text-white lg:grid-cols-[1fr_1.2fr]">
    <div className="pb-6"><p className="text-lg font-black uppercase">Our App</p><h2 className="mt-3 text-[32px] font-medium !text-white">Caring just got easier</h2><p className="mt-7 mb-7 leading-6">Arrange and follow care for yourself or your loved ones from wherever you are. Therapy, nursing and personal care will be only a few taps away with the {site.name} app.</p><StoreBadges /></div><AppPhones /></div></section>
);
export const PersonalCta = () => (
  <section className="relative overflow-hidden bg-[#e9f2f3]"><div className="absolute -top-[340px] -left-[260px] hidden size-[870px] rounded-full bg-brand lg:block" /><div className="wrap relative grid items-center gap-6 pt-8 lg:min-h-[340px] lg:grid-cols-[1fr_1.35fr]">
    <CareScene blobs={false} className="mx-auto h-[290px] self-end" /><div className="pb-10 max-lg:text-center"><h2 className="text-[28px] leading-[1.2] font-bold sm:text-[32px]">Make Home Care Personal To Your Loved One</h2><p className="mt-3 mb-7 text-navy">Start with a free consultation and find out how {site.name} can support your family at home.</p><GetCareButton /></div></div></section>
);
const top = [
  [HandHeart, "Home Care & Nursing", ["home-care", "elderly-care", "respite-care", "caregivers", "part-time-caregiver", "private-nurse", "medical-escort"]], [PersonStanding, "Home Therapy", ["home-therapy", "physiotherapy", "speech-therapy", "occupational-therapy"]],
  [ClipboardList, "Specialised Care", ["palliative-care", "end-of-life-care", "dementia-care", "stroke-rehabilitation", "parkinsons-disease-care", "cancer-care", "post-surgery-care"]],
] as const;
export function TopCategories() {
  const cols: { I: React.ElementType; t: string; ls: [string, string][] }[] = [...top.map(([I, t, sl]) => ({ I, t, ls: sl.map((s) => [getService(s)!.name, `/services/${s}`] as [string, string]) })), { I: BookOpen, t: "Resources", ls: [["Care Support Groups", "/resources/support-groups"], ["Caregiver Stress", "/resources/caregiver-stress"], ["Active Ageing", "/resources/active-ageing"], ["Activities for Elderly", "/resources/activities-for-elderly"], ["Fall Prevention", "/resources/fall-prevention"], ["Financial Assistance", "/resources/financial-assistance"]] }];
  return <section className="pt-12 pb-10"><h2 className="px-5 text-center text-[22px] font-medium">Some of our top categories in {site.city}</h2><div className="mx-auto mt-8 grid max-w-[1000px] gap-8 px-5 sm:grid-cols-2 lg:grid-cols-4">{cols.map(({ I, t, ls }) => <div key={t}><span className="grid size-[50px] place-items-center rounded bg-white text-brand"><I size={30} strokeWidth={1.4} aria-hidden /></span><h3 className="mt-6 mb-3 text-[15px] font-bold">{t}</h3><ul className="space-y-1.5 text-[15px]">{ls.map(([n, h]) => <li key={h} className="flex items-baseline gap-3.5"><span className="size-1.5 shrink-0 -translate-y-0.5 bg-neutral-400" /><Link href={h} className="hover:text-link">{n}</Link></li>)}</ul></div>)}</div></section>;
}
export const JumpCards = ({ items }: { items: (readonly [React.ElementType, string, string])[] }) => <><nav aria-label="On this page" className="mt-8 flex flex-wrap justify-center gap-5">{items.map(([I, t, h]) => <a key={h} href={h} className="flex h-[125px] w-[145px] flex-col items-center justify-center gap-2 rounded-lg bg-white px-3 text-center text-[15px] leading-5 text-navy shadow-lite hover:text-link"><I size={36} strokeWidth={1.3} aria-hidden />{t}</a>)}</nav><div className="mt-8 text-center"><span className="inline-grid size-10 place-items-center rounded-full bg-wave text-deep"><ChevronDown aria-hidden /></span></div></>;
export const Prose = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`leading-7 text-navy [&_h2]:mt-12 [&_h2]:mb-5 [&_h2]:text-[28px] [&_h2]:leading-tight [&_h2]:font-bold [&_h2:first-child]:mt-0 [&_p]:mb-5 [&_ul]:mb-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-8 ${className}`}>{children}</div>;

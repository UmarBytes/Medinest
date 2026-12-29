import { notFound } from "next/navigation";
import { CalendarClock, Hourglass, UsersRound } from "lucide-react";
import { ApplyForm } from "@/components/apply";
import { Hero, Prose } from "@/components/sections";
import { NurseScene, TherapyScene, CareScene } from "@/components/art";
import { roles, type Role } from "@/lib/content";
import { site } from "@/lib/site";
type P = { params: Promise<{ role: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(roles).map((role) => ({ role }));
export async function generateMetadata({ params }: P) { return { title: `${roles[(await params).role as Role]?.name} Jobs` }; }
export default async function RolePage({ params }: P) {
  const k = (await params).role as Role, r = roles[k];
  if (!r) notFound();
  const Art = k === "therapist" ? TherapyScene : k === "caregiver" ? CareScene : NurseScene, n = r.name.toLowerCase();
  return <><Hero tone="mint" fill="#fff" title={r.title} text={r.lead} art={<Art className="h-[260px] lg:h-[370px]" />}><a href="#apply" className="btn">Join Us Now</a></Hero><div className="bg-white pb-20"><div className="wrap"><Prose><h2>Welcome!</h2><p>We believe care should be personal, thoughtful and complete. Our nurses, caregivers, therapists and doctors work as one team for the families we serve.</p><h2>{r.name} Opportunities at {site.name}</h2><p>You will be a good fit if you have:</p><ul>{r.needs.map((x) => <li key={x}>{x}</li>)}</ul><h2>What You Will Do</h2><ul>{r.duties.map((x) => <li key={x}>{x}</li>)}</ul></Prose>
    <div className="mt-16 grid gap-10 text-center sm:grid-cols-3">{[[Hourglass, "Freelance", "Choose the visits that fit your schedule."], [CalendarClock, "Short-Term Contract", "A fixed roster for up to six months."], [UsersRound, "Full-Time", "A long-term role with employee benefits."]].map(([I, t, d]) => { const X = I as React.ElementType; return <div key={t as string}><X size={52} strokeWidth={1.4} className="mx-auto text-brand" /><h3 className="mt-5 font-bold">{t as string}<br />{r.name}</h3><p className="mx-auto mt-3 max-w-64 text-soft">{d as string}</p><a href="#apply" aria-label={`Apply as a ${t} ${n}`} className="mt-4 inline-block font-semibold text-link underline">Apply</a></div>; })}</div>
    <section id="apply" className="mx-auto mt-20 max-w-[820px] scroll-mt-8"><h2 className="h2 text-center">Apply as a {r.name}</h2><p className="mt-3 mb-8 text-center text-navy">Send your details and CV, and our team will contact you.</p><ApplyForm role={k} name={r.name} /></section></div></div></>;
}

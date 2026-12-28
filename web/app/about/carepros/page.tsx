import Link from "next/link";
import { Award, ClipboardPlus, FileSearch, HeartPulse, IdCard, MessagesSquare, Play } from "lucide-react";
import { Hero, HowItWorks, IconGrid, PersonalCta } from "@/components/sections";
import { PairScene, RolePortrait } from "@/components/art";
import { GetCareButton } from "@/components/ui";
export const metadata = { title: "Our Care Pros" };
const checks = [[FileSearch, "Background Check", "Identity, police verification and references are reviewed before anyone joins."], [Award, "Training & Certification", "Care Pros complete caregiver training, including safe manual transfers."], [ClipboardPlus, "Health Screening", "Health checks are completed before a Care Pro is approved for visits."], [HeartPulse, "CPR Certification", "Care Pros are asked for current CPR certification."], [MessagesSquare, "Interviews", "We look at personality, competence and how people respond to real situations."], [IdCard, "Onboarding & Profile", "Each Care Pro attends onboarding, and families can read their profile."]] as const;
export default function CarePros() {
  return <><Hero tone="mint" fill="#fff" title="Our Care Pros truly care" text="Selected for skill and kindness, our Care Pros know the local language and culture and understand what older adults need." art={<PairScene className="h-[260px] lg:h-[350px]" />}><GetCareButton /></Hero>
    <div className="bg-white pb-20"><div className="wrap"><h2 className="text-[28px] font-bold">Care Pros you can trust</h2><p className="mt-5 mb-10 text-navy">Your wellbeing and safety come first.</p><IconGrid items={checks} />
      <div className="mt-20 grid gap-8 text-center sm:grid-cols-3">{[["caregiver", "Caregiver"], ["nurse", "Registered Nurse"], ["therapist", "Physiotherapist"]].map(([r, t]) => <div key={r}><RolePortrait role={r} className="mx-auto h-52" /><p className="mt-4 font-bold text-navy uppercase">Care Pro</p><p className="mt-1">{t}</p></div>)}</div>
      <div className="mt-20 grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]"><div><h2 className="text-[28px] font-bold">Hear from Our Care Pros</h2><p className="mt-5 leading-7 text-navy">Letting someone care for your family takes trust. In this video, our Care Pros will share why they chose this work.</p><Link href="/jobs" className="mt-5 inline-block font-semibold text-link">Join our Care Pros</Link></div><div className="relative grid h-64 place-items-center overflow-hidden rounded-lg bg-wave"><PairScene className="absolute bottom-0 h-[230px]" /><span className="relative flex items-center gap-2 rounded bg-navy/85 px-4 py-3 text-white"><Play className="fill-white" />Video coming soon</span></div></div>
    </div></div><HowItWorks /><PersonalCta /></>;
}

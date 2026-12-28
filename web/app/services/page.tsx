import Link from "next/link";
import { Accessibility, ArrowRight, HeartHandshake, PersonStanding, Syringe } from "lucide-react";
import { Hero, JumpCards, PersonalCta } from "@/components/sections";
import { CareScene, NurseScene, TeamScene, TherapyScene } from "@/components/art";
import { byGroup, groups, type Group } from "@/lib/services";
import { site } from "@/lib/site";
export const metadata = { title: "Our Services" };
const meta: [Group, React.ElementType, React.ElementType][] = [["home-care", Accessibility, CareScene], ["home-nursing", Syringe, NurseScene], ["home-therapy", PersonStanding, TherapyScene], ["specialised-care", HeartHandshake, NurseScene]];
export default function Services() {
  return <><Hero title="Find the Right Care at Home" art={<TeamScene className="h-[260px] lg:h-[350px]" />} /><div className="wrap pb-16"><h2 className="h2 text-center">Holistic Healthcare For {site.city}</h2><JumpCards items={meta.map(([g, I]) => [I, groups[g].name, `#${g}`] as const)} />
    <div className="mt-10 space-y-7">{meta.map(([g, I, Art]) => <section key={g} id={g} className="card flex flex-col gap-6 p-5 md:flex-row"><div className="h-52 shrink-0 overflow-hidden rounded-xl bg-chip md:h-auto md:min-h-[290px] md:w-[250px]"><Art blobs={false} className="mx-auto h-full max-h-[310px] w-full object-cover" /></div>
      <div className="flex-1 py-3 md:pr-5"><div className="flex flex-wrap items-center gap-5"><span className="grid size-11 place-items-center rounded-full text-white" style={{ background: groups[g].tint }}><I size={24} aria-hidden /></span><h3 className="text-2xl font-bold">{groups[g].name}</h3>{g !== "specialised-care" && <Link href={`/services/${g}`} aria-label={`Learn more about ${groups[g].name}`} className="ml-auto flex items-center gap-2.5 text-link">Learn more<span className="grid size-8 place-items-center rounded-full bg-brand text-white"><ArrowRight size={18} /></span></Link>}</div>
        <p className="mt-6 mb-7 leading-6 text-navy">{groups[g].text}</p><div className="flex flex-wrap gap-3.5">{byGroup(g).filter((s) => s.slug !== g).map((s) => <Link key={s.slug} href={`/services/${s.slug}`} className="chip">{s.name}</Link>)}{(g === "home-care" || g === "home-therapy") && <Link href="/subsidised-care" className="chip">Subsidised {groups[g].name}</Link>}</div></div></section>)}</div></div><PersonalCta /></>;
}

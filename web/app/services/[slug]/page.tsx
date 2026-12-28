import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircleQuestionMark } from "lucide-react";
import { Hero, HowItWorks, PersonalCta, Prose } from "@/components/sections";
import { Faqs, Partners, ReviewsCarousel } from "@/components/interactive";
import { TeamScene } from "@/components/art";
import { GetCareButton } from "@/components/ui";
import { byGroup, cityLine, getService, services } from "@/lib/services";
import { generalFaqs } from "@/lib/content";
import { rates } from "@/lib/rates";
import { money, site } from "@/lib/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: P) { const s = getService((await params).slug); return { title: s?.name, description: s?.lead }; }
export default async function ServicePage({ params }: P) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const th = s.group === "home-therapy", nu = s.group === "home-nursing";
  const price = th ? { t: "Home Therapy", n: rates.therapy[0].single, u: "/session*", by: "By qualified therapists" } : nu ? { t: "Nursing Care", n: rates.hourly[1].long[0], u: "/hour*", by: "By qualified nurses" } : { t: "Personal Care", n: rates.hourly[0].long[0], u: "/hour*", by: "By trained caregivers" };
  const interest = s.slug === "speech-therapy" ? "Speech Therapy" : s.slug === "occupational-therapy" ? "Occupational Therapy" : th ? "Physiotherapy" : nu ? "Nursing" : "Personal Care";
  return <><Hero tone="mint" fill="#fff" title={`${s.name} ${/home/i.test(s.name) ? `in ${site.city}` : cityLine}`} text={s.lead}><GetCareButton interest={interest} /></Hero>
    <div className="bg-white pb-20"><Prose className="mx-auto max-w-[860px] px-5"><h2>An Introduction to {s.name}</h2><p>{s.intro}</p><p>{site.name} can help with:</p><ul>{s.helps.map((h) => <li key={h}>{h}</li>)}</ul><h2>Why It Matters</h2><p>{s.why}</p><h2>What to Expect</h2><p>We begin with your situation: the care recipient&apos;s health, routine and home. A suitable Care Professional is then matched to the visit, follows the agreed plan and leaves a summary for the family.</p>{nu && <p>Nursing procedures follow the treating doctor&apos;s instructions. Please have prescriptions and recent medical records ready.</p>}</Prose></div>
    <section className="py-16"><div className="wrap grid items-center gap-10 lg:grid-cols-[1.6fr_1fr]"><div><h2 className="text-[30px] leading-tight font-bold">Need support with {s.name}? {site.name} can help.</h2><p className="mt-6 mb-8 max-w-[700px] leading-7">Speak to a Care Advisor about the right mix of support. Packages can lower the cost if you need several visits.</p><GetCareButton interest={interest} /></div>
      <div className="card mx-auto w-full max-w-[310px] p-9 text-navy"><h3 className="border-b border-neutral-300 pb-4 text-xl font-bold">{price.t}</h3><p className="mt-5">From</p><p className="text-[40px] leading-tight font-bold">{money(price.n)}<span className="text-base">{price.u}</span></p><p className="mt-4">{price.by}</p><Link href="/pricing" className="mt-4 inline-block text-sm text-link underline">*Sample rate. See all pricing</Link></div></div></section>
    <HowItWorks /><section className="bg-brand pt-10 pb-8"><div className="wrap"><div className="flex flex-col items-center justify-around gap-6 lg:flex-row"><TeamScene className="h-[270px]" /><p className="max-w-[420px] pb-6 text-center text-[28px] leading-10 font-bold text-white">Skilled hands, familiar faces and a clear report after every visit.</p></div><Partners /></div></section>
    <section className="mx-auto max-w-[1080px] px-5 py-14"><div className="mb-10 flex items-center justify-between"><h2 className="h2 max-w-[440px]">Top questions about {s.name}</h2><span className="hidden size-40 place-items-center rounded-full bg-mint text-brand sm:grid"><MessageCircleQuestionMark size={90} strokeWidth={1.4} aria-hidden /></span></div><Faqs items={generalFaqs(s.name)} /></section>
    <div className="wrap"><section className="rounded-[36px] bg-[#e2f2f4] px-6 py-12 text-center"><h2 className="text-[28px] font-bold">More services like {s.name}</h2><div className="mx-auto mt-8 flex max-w-[1000px] flex-wrap justify-center gap-3">{byGroup(s.group).filter((x) => x !== s).map((x) => <Link key={x.slug} href={`/services/${x.slug}`} className="chip !bg-white shadow-lite hover:!bg-brand">{x.name}</Link>)}</div></section></div><ReviewsCarousel /><PersonalCta /></>;
}

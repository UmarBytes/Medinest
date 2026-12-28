import { Clock, IdCard, Smartphone } from "lucide-react";
import { AppPhones, PersonalCta } from "@/components/sections";
import { AppSteps, ReviewsCarousel } from "@/components/interactive";
import { StoreBadges } from "@/components/ui";
import { site } from "@/lib/site";
export const metadata = { title: { absolute: `${site.name} App` } };
export default function AppPage() {
  return <><section className="overflow-hidden bg-mint"><div className="wrap grid items-end gap-8 pt-10 lg:grid-cols-2"><div className="self-center pb-8"><h1 className="text-[34px] font-bold sm:text-[40px]">Home Care On Demand</h1><p className="mt-4 max-w-[500px] text-[17px] leading-7">Request and manage care from anywhere. Whether you need personal care, nursing or therapy, the {site.name} app will keep it all together.</p><p className="mt-6 mb-3 font-bold text-navy">Coming soon</p><StoreBadges /></div><AppPhones /></div></section>
    <div className="bg-white py-16"><div className="wrap"><h2 className="h2 text-center">Why use the app?</h2><div className="mt-10 grid gap-8 text-center sm:grid-cols-3">{[[Clock, "Request care in minutes"], [IdCard, "See your carer's experience and qualifications"], [Smartphone, "Book, manage and pay for visits all in one place"]].map(([I, t]) => { const X = I as React.ElementType; return <div key={t as string}><span className="mx-auto grid size-28 place-items-center rounded-full bg-mint text-deep"><X size={54} strokeWidth={1.3} /></span><p className="mx-auto mt-5 max-w-64 text-lg font-bold text-navy">{t as string}</p></div>; })}</div><h2 className="h2 mt-20 text-center">How does it work?</h2><AppSteps /></div></div><ReviewsCarousel /><PersonalCta /></>;
}

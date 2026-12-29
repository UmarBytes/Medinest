import Link from "next/link";
import { ChevronRight, Handshake, HeartHandshake, Mail } from "lucide-react";
import { Hero } from "@/components/sections";
import { GetCareButton } from "@/components/ui";
import { site, telHref } from "@/lib/site";
export const metadata = { title: "Contact Us" };
const c = "flex flex-col items-center rounded-lg bg-white px-6 py-8 text-center shadow-lite", l = "mt-4 inline-flex items-center gap-2 font-medium text-link hover:underline";
export default function Contact() {
  return <><Hero tone="mint" fill="#fff" title="Get in touch" text="Have some questions? Here's how you can reach us." /><div className="bg-white pb-14"><div className="mx-auto grid max-w-[920px] gap-6 px-5 sm:grid-cols-3">
    <div className={c}><HeartHandshake size={64} strokeWidth={1.2} className="text-deep" /><h2 className="mt-4 text-xl font-semibold">New customers</h2><p className="mt-4">Looking for care? Speak to a Care Advisor, or call:</p><ul className="mt-2 space-y-1">{site.phones.map((p) => <li key={p}><a className="whitespace-nowrap text-link underline" href={telHref(p)}>{p}</a></li>)}</ul><GetCareButton className={l}>Get Care <ChevronRight size={18} /></GetCareButton></div>
    <div className={c}><Handshake size={64} strokeWidth={1.2} className="text-[#7a4fc9]" /><h2 className="mt-4 text-xl font-semibold">Existing customers</h2><p className="mt-4">Need a hand? Our Help Centre has quick answers.</p><Link href="/help" className={l}>Help Centre <ChevronRight size={18} /></Link></div>
    <div className={c}><Mail size={64} strokeWidth={1.2} className="text-[#d98f10]" /><h2 className="mt-4 text-xl font-semibold">Others</h2><p className="mt-4">For general and media enquiries, write to</p><a href={`mailto:${site.email}`} className="mt-1 text-link underline">{site.email}</a></div></div></div></>;
}

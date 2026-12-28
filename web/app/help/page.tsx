import { Hero, PersonalCta } from "@/components/sections";
import { Faqs } from "@/components/interactive";
import { generalFaqs } from "@/lib/content";
export const metadata = { title: "Help Centre" };
export default function Help() { return <><Hero tone="mint" title="Help Centre" text="Quick answers about booking, visits and payments." /><div className="mx-auto max-w-[1080px] px-5 pb-20"><Faqs items={generalFaqs("home care")} /></div><PersonalCta /></>; }

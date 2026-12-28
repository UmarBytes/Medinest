import { notFound } from "next/navigation";
import { Hero, Prose } from "@/components/sections";
import { courses } from "@/lib/content";
import { site } from "@/lib/site";
type P = { params: Promise<{ course: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug }));
const find = async (p: P["params"]) => { const { course } = await p; return courses.find((c) => c.slug === course); };
export async function generateMetadata({ params }: P) { return { title: (await find(params))?.name }; }
export default async function Course({ params }: P) {
  const c = await find(params);
  if (!c) notFound();
  return <><Hero tone="mint" fill="#fff" title={c.name} text={c.line}><a className="btn" href={`mailto:${site.email}?subject=${encodeURIComponent(`Waitlist: ${c.name}`)}`}>Join Waitlist</a></Hero><div className="bg-white pb-20"><div className="mx-auto max-w-[860px] px-5"><dl className="mb-12 grid gap-4 sm:grid-cols-3">{[["Delivery", c.mode], ["Duration", c.time], ["Who can join", c.who]].map(([k, v]) => <div key={k} className="rounded-xl bg-chip p-5"><dt className="text-sm">{k}</dt><dd className="mt-1 font-bold text-navy">{v}</dd></div>)}</dl><Prose><h2>What you will learn</h2><ul>{c.learn.map((l) => <li key={l}>{l}</li>)}</ul><h2>Schedule and certification</h2><p>Dates, fees and certification details will be shared with people on the waitlist once they are confirmed.</p></Prose></div></div></>;
}

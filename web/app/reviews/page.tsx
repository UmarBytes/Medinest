import { Hero } from "@/components/sections";
import { Stars } from "@/components/ui";
import { reviews } from "@/lib/content";
export const metadata = { title: "Reviews" };
export default function Reviews() {
  return <><Hero title="Our Reviews" text="What families and seniors say about their care." /><div className="wrap pb-20"><p className="mx-auto mb-10 max-w-xl rounded-lg bg-white p-3 text-center text-sm">These are sample reviews that show the layout. Replace them with real customer reviews before launch.</p><div className="grid gap-x-12 gap-y-14 text-center sm:grid-cols-2 lg:grid-cols-3">{reviews.map((r) => <figure key={r.by}><Stars /><blockquote className="mt-3 text-[17px] leading-7 text-navy">{r.text}</blockquote><figcaption className="mt-4 text-soft">{r.by}, sample review</figcaption></figure>)}</div></div></>;
}

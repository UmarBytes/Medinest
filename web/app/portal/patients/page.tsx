import Link from "next/link";
import { Empty } from "@/components/records";
import { roleName, when, type PatientRow } from "@/lib/records";
import { requireUser, rows } from "@/lib/session";
const PER = 30;
export default async function Patients({ searchParams }: { searchParams: Promise<{ q?: string | string[]; page?: string }> }) {
  await requireUser("admin");
  const s = await searchParams, q = String(s.q ?? "").replace(/[^\p{L}\p{M}\p{N} .+-]/gu, "").trim().slice(0, 60), page = Math.min(10000, Math.max(1, Math.floor(Number(s.page)) || 1));
  const like = encodeURIComponent(`*${q}*`);
  const found = await rows<PatientRow>(`patient_list?${q ? `or=(name.ilike.${like},phone.ilike.${like},last_reason.ilike.${like},last_staff_name.ilike.${like})&` : ""}order=created_at.desc,id.asc&limit=${PER + 1}&offset=${(page - 1) * PER}`);
  const href = (p: number) => `/portal/patients?${new URLSearchParams({ ...(q && { q }), page: String(p) })}`, more = "font-semibold text-link underline";
  return <><div className="flex flex-wrap items-center justify-between gap-4"><h1 className="text-3xl font-bold">Patients</h1><Link href="/portal/patients/new" className="btn !px-7 !py-3">Add patient</Link></div>
    <form className="mt-6 flex flex-wrap items-end gap-3"><label className="min-w-0 flex-1 font-semibold">Search by name, phone, last illness or last staff member<input name="q" type="search" defaultValue={q} className="field" /></label><button className="rounded-full border border-link px-6 py-2.5 font-semibold text-link hover:bg-chip">Search</button></form>
    <div className="mt-6">{found.length ? <ul className="space-y-3">{found.slice(0, PER).map((p) => <li key={p.id} className="relative grid gap-2 rounded-xl bg-white p-5 shadow-lite hover:bg-chip sm:grid-cols-[1fr_1.6fr]"><div className="min-w-0"><Link href={`/portal/patients/${p.id}`} className="text-lg font-bold break-words text-link after:absolute after:inset-0">{p.name}</Link><p className="text-sm">{p.phone}{!p.has_login && ", no login yet"}</p></div>
      <div className="min-w-0 break-words">{p.last_at ? <><p className="text-sm text-soft">Last visit: {when(p.last_at)}</p><p><b className="text-navy">{p.last_reason}</b>, {p.last_service}</p><p className="text-sm">Seen by {p.last_staff_name} ({roleName(p.last_staff_role!)})</p></> : <p className="text-soft">No completed visits yet</p>}</div></li>)}</ul> : <Empty>{q ? "No patients match this search." : page > 1 ? "No more patients." : "No patients yet. Add the first one."}</Empty>}</div>
    <div className="mt-6 flex gap-6">{page > 1 && <Link href={href(page - 1)} className={more}>Previous</Link>}{found.length > PER && <Link href={href(page + 1)} className={more}>Next</Link>}</div></>;
}

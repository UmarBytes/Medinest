import Link from "next/link";
import { ActionForm } from "./action-form";
import { finishVisit, resetPassword, setActive, setVisitStatus } from "@/lib/actions";
import { bloodGroups, day, roleName, when, type Patient, type Profile, type Visit } from "@/lib/records";

export const lab = "block font-semibold text-ink";
export function Panel({ title, children, side }: { title: string; children: React.ReactNode; side?: React.ReactNode }) {
  return <section className="mt-6 rounded-2xl bg-white p-5 shadow-lite sm:p-7"><div className="mb-4 flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold">{title}</h2>{side}</div>{children}</section>;
}
export const Empty = ({ children }: { children: React.ReactNode }) => <p className="text-soft">{children}</p>;
const Long = ({ label, children }: { label: string; children: string }) => children ? <div className="mt-3"><p className="text-sm font-bold text-navy">{label}</p><p className="break-words whitespace-pre-wrap">{children}</p></div> : null;

const status = { scheduled: ["Scheduled", "bg-[#fdebc6] text-[#7a5000]"], done: ["Completed", "bg-[#d6f5e2] text-[#1b6b3c]"], cancelled: ["Cancelled", "bg-neutral-200 text-neutral-700"] } as const;

/** One visit: when, who, what for, and what was found. */
export function VisitCard({ v, viewer, userId, showPatient }: { v: Visit; viewer: "admin" | "staff" | "patient"; userId?: string; showPatient?: boolean }) {
  const [text, tone] = status[v.status];
  return (
    <li className="rounded-xl border border-neutral-200 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold text-navy">{when(v.visit_at)}</p><span className={`rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>{text}</span></div>
      {showPatient && <p className="mt-2"><Link href={`/portal/patients/${v.patient_id}`} className="text-lg font-bold text-link underline">{v.patient_name}</Link>{viewer === "staff" && <span className="block text-sm text-soft">{[v.patient_phone, v.patient_address].filter(Boolean).join(", ")}</span>}</p>}
      <p className="mt-2 break-words"><b className="text-navy">{v.reason}</b><span className="block text-sm">{v.service} with {v.staff_name} ({roleName(v.staff_role)})</span></p>
      <Long label="Findings">{v.findings}</Long><Long label="Advice">{v.advice}</Long>
      {viewer === "staff" && v.staff_id === userId && v.status === "scheduled" && <details className="mt-4"><summary className="font-semibold text-link underline">Complete this visit</summary><div className="mt-3">
        <ActionForm action={finishVisit} submit="Save visit record" confirm="Save this visit record? Only an admin can reopen it.">
          <input type="hidden" name="visit" value={v.id} />
          <label className={`${lab} sm:col-span-2`}>What you found and did<textarea required name="findings" rows={4} maxLength={5000} defaultValue={v.findings} className="field" /></label>
          <label className={`${lab} sm:col-span-2`}>Advice for the patient (optional)<textarea name="advice" rows={3} maxLength={5000} defaultValue={v.advice} className="field" /></label>
          <p className="text-sm sm:col-span-2">The patient can read both of these.</p>
        </ActionForm></div></details>}
      {viewer === "admin" && <div className="mt-4"><ActionForm small className="" action={setVisitStatus} submit={v.status === "scheduled" ? "Cancel visit" : "Reopen visit"} confirm={v.status === "scheduled" ? "Cancel this visit?" : "Reopen this visit so the staff member can change the record?"}><input type="hidden" name="visit" value={v.id} /><input type="hidden" name="status" value={v.status === "scheduled" ? "cancelled" : "scheduled"} /></ActionForm></div>}
    </li>
  );
}
export function Visits({ list, empty, ...rest }: { list: Visit[]; empty: string } & Omit<Parameters<typeof VisitCard>[0], "v">) {
  return list.length ? <ul className="space-y-4">{list.map((v) => <VisitCard key={v.id} v={v} {...rest} />)}</ul> : <Empty>{empty}</Empty>;
}
export function PatientFacts({ p }: { p: Patient }) {
  const facts = [["Phone", p.phone], ["Date of birth", p.birth_date ? day(p.birth_date) : ""], ["Gender", p.gender && p.gender[0].toUpperCase() + p.gender.slice(1)], ["Blood group", p.blood_group], ["Address", p.address], ["Emergency contact", p.emergency_contact]];
  const history = [["Medical conditions", p.conditions], ["Allergies", p.allergies], ["Current medicines", p.medicines]];
  return <><dl className="grid gap-4 sm:grid-cols-3">{facts.map(([k, v]) => <div key={k}><dt className="text-sm text-soft">{k}</dt><dd className="font-semibold break-words text-navy">{v || "Not recorded"}</dd></div>)}</dl>
    <dl className="mt-5 grid gap-4 border-t border-neutral-200 pt-5 sm:grid-cols-3">{history.map(([k, v]) => <div key={k}><dt className={`text-sm ${k === "Allergies" && v ? "font-bold text-red-700" : "text-soft"}`}>{k}</dt><dd className="break-words whitespace-pre-wrap text-navy">{v || "Not recorded"}</dd></div>)}</dl></>;
}
export function PatientFields({ p }: { p?: Patient }) {
  return <>
    {p && <input type="hidden" name="id" value={p.id} />}
    <label className={lab}>Full name<input required name="name" maxLength={100} defaultValue={p?.name} className="field" /></label>
    <label className={lab}>Phone<input required name="phone" type="tel" maxLength={30} defaultValue={p?.phone} className="field" /></label>
    <label className={lab}>Date of birth<input name="birth_date" type="date" defaultValue={p?.birth_date ?? ""} className="field" /></label>
    <div className="grid grid-cols-2 gap-4"><label className={lab}>Gender<select name="gender" defaultValue={p?.gender} className="field"><option value="">Not recorded</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option></select></label>
      <label className={lab}>Blood group<select name="blood_group" defaultValue={p?.blood_group} className="field"><option value="">Not known</option>{bloodGroups.map((b) => <option key={b}>{b}</option>)}</select></label></div>
    <label className={lab}>Address<input name="address" maxLength={300} defaultValue={p?.address} className="field" /></label>
    <label className={lab}>Emergency contact (name and phone)<input name="emergency_contact" maxLength={200} defaultValue={p?.emergency_contact} className="field" /></label>
    <label className={`${lab} sm:col-span-2`}>Medical conditions and history<textarea name="conditions" rows={3} maxLength={3000} defaultValue={p?.conditions} className="field" /></label>
    <label className={lab}>Allergies<textarea name="allergies" rows={2} maxLength={1000} defaultValue={p?.allergies} className="field" /></label>
    <label className={lab}>Current medicines<textarea name="medicines" rows={2} maxLength={2000} defaultValue={p?.medicines} className="field" /></label>
  </>;
}
export function LoginButtons({ p }: { p: Profile }) {
  return <div className="flex flex-wrap gap-3"><ActionForm small className="" action={resetPassword} submit="New password" confirm={`Create a new password for ${p.name}?`}><input type="hidden" name="profile" value={p.id} /></ActionForm><ActionForm small className="" action={setActive} submit={p.active ? "Turn off login" : "Turn on login"} confirm={p.active ? `Turn off the login of ${p.name}?` : undefined}><input type="hidden" name="profile" value={p.id} /><input type="hidden" name="active" value={p.active ? "no" : "yes"} /></ActionForm></div>;
}

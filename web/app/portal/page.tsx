import Link from "next/link";
import { Empty, Panel, PatientFacts, Visits } from "@/components/records";
import { roleName, today, when, type Patient, type PatientRow, type Profile, type Visit } from "@/lib/records";
import { count, requireUser, rows } from "@/lib/session";

export default async function Home() {
  const user = await requireUser();
  return user.role === "admin" ? <Admin /> : user.role === "patient" ? <PatientHome user={user} /> : <Staff user={user} />;
}
async function Admin() {
  const start = `${today()}T00:00:00%2B05:00`;
  const [patients, staff, open, done, next, last] = await Promise.all([
    count("patients?"), count("profiles?role=in.(nurse,caregiver,therapist,doctor)&active=is.true"), count("visits?status=eq.scheduled"), count("visits?status=eq.done"),
    rows<Visit>(`visit_list?status=eq.scheduled&order=visit_at.asc&limit=20`), rows<Visit>(`visit_list?status=eq.done&visit_at=lte.${start.replace("T00:00:00", "T23:59:59")}&order=visit_at.desc&limit=10`),
  ]);
  return <><h1 className="text-3xl font-bold">Overview</h1>
    <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">{[["Patients", patients], ["Active staff", staff], ["Visits to do", open], ["Visits completed", done]].map(([k, v]) => <div key={k} className="rounded-2xl bg-white p-5 shadow-lite"><dt className="text-sm text-soft">{k}</dt><dd className="mt-1 text-3xl font-bold text-navy">{v}</dd></div>)}</dl>
    <Panel title="Visits to do" side={<Link href="/portal/patients" className="font-semibold text-link underline">Choose a patient to add a visit</Link>}><Visits list={next} viewer="admin" showPatient empty="No visits are scheduled." />{open > next.length && <p className="mt-4 text-soft">Showing the first {next.length} of {open}.</p>}</Panel>
    <Panel title="Latest completed visits"><Visits list={last} viewer="admin" showPatient empty="No visits have been completed yet." /></Panel></>;
}
async function Staff({ user }: { user: Profile }) {
  const [open, done, patients] = await Promise.all([
    rows<Visit>(`visit_list?staff_id=eq.${user.id}&status=eq.scheduled&order=visit_at.asc`), rows<Visit>(`visit_list?staff_id=eq.${user.id}&status=eq.done&order=visit_at.desc&limit=20`), rows<PatientRow>("patient_list?order=name.asc"),
  ]);
  return <><h1 className="text-3xl font-bold">{roleName(user.role)} panel</h1>
    <Panel title="My visits to do"><Visits list={open} viewer="staff" userId={user.id} showPatient empty="You have no scheduled visits." /></Panel>
    <Panel title="My patients">{patients.length ? <ul className="flex flex-wrap gap-3">{patients.map((p) => <li key={p.id}><Link href={`/portal/patients/${p.id}`} className="chip">{p.name}</Link></li>)}</ul> : <Empty>Patients appear here once you have a visit with them.</Empty>}</Panel>
    <Panel title="My latest completed visits"><Visits list={done} viewer="staff" userId={user.id} showPatient empty="You have not completed a visit yet." /></Panel></>;
}
async function PatientHome({ user }: { user: Profile }) {
  const [p] = await rows<Patient>(`patients?login_id=eq.${user.id}`);
  if (!p) return <Empty>Your record is not ready yet. Please contact us.</Empty>;
  const visits = await rows<Visit>(`visit_list?patient_id=eq.${p.id}&order=visit_at.desc`), last = visits.find((v) => v.status === "done");
  return <><h1 className="text-3xl font-bold">My care record</h1>
    <section className="mt-6 rounded-2xl bg-mint p-5 sm:p-7"><h2 className="text-xl font-bold">My last visit</h2>{last ? <dl className="mt-4 grid gap-4 sm:grid-cols-3">{[["Seen by", `${last.staff_name} (${roleName(last.staff_role)})`], ["For", `${last.reason}, ${last.service}`], ["When", when(last.visit_at)]].map(([k, v]) => <div key={k}><dt className="text-sm">{k}</dt><dd className="font-bold break-words text-navy">{v}</dd></div>)}</dl> : <p className="mt-2">You have no completed visits yet.</p>}</section>
    <Panel title="Coming up"><Visits list={visits.filter((v) => v.status === "scheduled").reverse()} viewer="patient" empty="No visits are scheduled." /></Panel>
    <Panel title="Visit history"><Visits list={visits.filter((v) => v.status !== "scheduled")} viewer="patient" empty="Your completed visits will appear here." /></Panel>
    <Panel title="My details and medical history"><PatientFacts p={p} /><p className="mt-5 text-sm">Something wrong? <Link href="/contact-us" className="text-link underline">Contact us</Link> and we will correct it.</p></Panel></>;
}

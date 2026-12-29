import { notFound } from "next/navigation";
import { ActionForm } from "@/components/action-form";
import { Empty, lab, LoginButtons, Panel, PatientFacts, PatientFields, Visits } from "@/components/records";
import { createPatientLogin, createVisit, savePatient } from "@/lib/actions";
import { roleName, type Patient, type Profile, type Visit } from "@/lib/records";
import { services } from "@/lib/services";
import { requireUser, rows } from "@/lib/session";

export default async function PatientPage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser("admin", "nurse", "caregiver", "therapist", "doctor"), { id } = await params;
  if (!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) notFound();
  const [[p], visits] = await Promise.all([rows<Patient>(`patients?id=eq.${id}`), rows<Visit>(`visit_list?patient_id=eq.${id}&order=visit_at.desc`)]);
  if (!p) notFound();
  const viewer = user.role === "admin" ? "admin" : "staff", open = visits.filter((v) => v.status === "scheduled").reverse(), past = visits.filter((v) => v.status !== "scheduled");
  return <><h1 className="text-3xl font-bold break-words">{p.name}</h1>
    <Panel title="Details and medical history"><PatientFacts p={p} />{viewer === "admin" && <details className="mt-5"><summary className="font-semibold text-link underline">Edit details</summary><div className="mt-4"><ActionForm action={savePatient} submit="Save changes"><PatientFields p={p} /></ActionForm></div></details>}</Panel>
    {viewer === "admin" && <AddVisit patient={p.id} />}
    <Panel title="Coming up"><Visits list={open} viewer={viewer} userId={user.id} empty="No visits are scheduled." /></Panel>
    <Panel title="Visit history"><Visits list={past} viewer={viewer} userId={user.id} empty="No completed visits yet." /></Panel>
    {viewer === "admin" && <PatientLogin p={p} />}</>;
}
async function AddVisit({ patient }: { patient: string }) {
  const staff = await rows<Profile>("profiles?role=in.(nurse,caregiver,therapist,doctor)&active=is.true&order=name.asc");
  return <Panel title="Add visit">{staff.length ? <ActionForm clear action={createVisit} submit="Add visit"><input type="hidden" name="patient" value={patient} />
    <label className={lab}>Staff member<select required name="staff" defaultValue="" className="field"><option value="" disabled>Choose</option>{staff.map((s) => <option key={s.id} value={s.id}>{s.name} ({roleName(s.role)})</option>)}</select></label>
    <label className={lab}>Date and time<input required name="visit_at" type="datetime-local" className="field" /></label>
    <label className={lab}>Service<select required name="service" defaultValue="" className="field"><option value="" disabled>Choose</option><option>Doctor consultation</option>{[...new Set(services.map((s) => s.name))].map((s) => <option key={s}>{s}</option>)}</select></label>
    <label className={lab}>Illness or reason<input required name="reason" maxLength={300} className="field" /></label></ActionForm> : <Empty>Add a staff member first, on the Staff page.</Empty>}</Panel>;
}
async function PatientLogin({ p }: { p: Patient }) {
  const login = p.login_id ? (await rows<Profile>(`profiles?id=eq.${p.login_id}`))[0] : null;
  return <Panel title="Patient's own login">{login ? <><p className="mb-4 break-words">{login.email}{!login.active && <b className="text-red-700"> (turned off)</b>}</p><LoginButtons p={login} /></> : <><p className="mb-4">Lets the patient see this record online. They cannot change it.</p><ActionForm action={createPatientLogin} submit="Create login"><input type="hidden" name="patient" value={p.id} /><label className={`${lab} sm:col-span-2`}>Patient&apos;s email<input required name="email" type="email" className="field" /></label></ActionForm></>}</Panel>;
}

import { ActionForm } from "@/components/action-form";
import { Empty, lab, LoginButtons, Panel } from "@/components/records";
import { createStaff } from "@/lib/actions";
import { roleName, staffRoles, type Profile } from "@/lib/records";
import { requireUser, rows } from "@/lib/session";
export default async function Staff() {
  await requireUser("admin");
  const staff = await rows<Profile>("profiles?role=in.(nurse,caregiver,therapist,doctor)&order=active.desc,name.asc");
  return <><h1 className="text-3xl font-bold">Staff</h1>
    <Panel title="Add staff member"><ActionForm clear action={createStaff} submit="Create login">
      <label className={lab}>Full name<input required name="name" maxLength={100} className="field" /></label>
      <label className={lab}>Role<select required name="role" defaultValue="" className="field"><option value="" disabled>Choose</option>{Object.entries(staffRoles).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label className={lab}>Email<input required name="email" type="email" className="field" /></label>
      <label className={lab}>Phone<input required name="phone" type="tel" maxLength={30} className="field" /></label></ActionForm></Panel>
    <Panel title="All staff">{staff.length ? <ul className="space-y-4">{staff.map((s) => <li key={s.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-200 p-4"><div className="min-w-0"><p className="font-bold break-words text-navy">{s.name} <span className="font-normal">({roleName(s.role)})</span>{!s.active && <span className="text-red-700"> Login off</span>}</p><p className="text-sm break-all">{s.email}</p><p className="text-sm">{s.phone}</p></div><LoginButtons p={s} /></li>)}</ul> : <Empty>No staff yet.</Empty>}</Panel></>;
}

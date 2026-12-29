import { ActionForm } from "@/components/action-form";
import { Panel, PatientFields } from "@/components/records";
import { savePatient } from "@/lib/actions";
import { requireUser } from "@/lib/session";
export default async function NewPatient() {
  await requireUser("admin");
  return <><h1 className="text-3xl font-bold">Add patient</h1><Panel title="Patient details"><ActionForm action={savePatient} submit="Save patient"><PatientFields /></ActionForm></Panel></>;
}

/** Shared by the portal's pages and forms. */
export const staffRoles = { nurse: "Nurse", caregiver: "Caregiver", therapist: "Therapist", doctor: "Doctor" } as const;
export type StaffRole = keyof typeof staffRoles;
export type Role = StaffRole | "admin" | "patient";
export const roleName = (r: string) => staffRoles[r as StaffRole] ?? (r === "admin" ? "Admin" : "Patient");

export type Profile = { id: string; role: Role; name: string; email: string; phone: string; active: boolean; must_change_password: boolean };
export type Patient = {
  id: string; login_id: string | null; name: string; phone: string; birth_date: string | null; gender: string; address: string;
  emergency_contact: string; blood_group: string; conditions: string; allergies: string; medicines: string;
};
export type PatientRow = {
  id: string; name: string; phone: string; has_login: boolean;
  last_at: string | null; last_reason: string | null; last_service: string | null; last_staff_name: string | null; last_staff_role: string | null;
};
export type Visit = {
  id: string; patient_id: string; staff_id: string; staff_name: string; staff_role: string; service: string; reason: string;
  visit_at: string; status: "scheduled" | "done" | "cancelled"; findings: string; advice: string;
  patient_name: string; patient_phone: string; patient_address: string;
};
/** What a form gets back. "login" is shown once, for the admin to pass on. */
export type Result = { error?: string; ok?: string; login?: { email: string; password: string } };

export const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const zone = "Asia/Karachi";
export const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { timeZone: zone, day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });
export const day = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: zone });

/** Browser side of the website forms. The server side is in app/api and lib/server.ts. */
export type Enquiry = {
  requestKey: string;
  firstName: string; lastName: string; email: string; phone: string;
  reason: string; interests: string[]; callback: string[]; sourcePage: string;
};
export type PartnerRequest = { requestKey: string; name: string; organisation: string; email: string; phone: string };

async function post(path: string, body: unknown) {
  const r = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`Request failed: ${r.status}`);
}
export const submitEnquiry = (e: Enquiry) => post("/api/enquiries", e);
export const submitPartnerRequest = (p: PartnerRequest) => post("/api/partner-requests", p);

/** Throws an Error whose message can be shown to the applicant. */
export async function submitApplication(form: FormData) {
  const again = "Your application could not be sent. Your answers are still here, so please try again.";
  const r = await fetch("/api/applications", { method: "POST", body: form }).catch(() => { throw new Error(again); });
  if (r.ok) return;
  const reason = r.status === 400 || r.status === 413 ? (await r.json().catch(() => null))?.error : "";
  throw new Error(reason || again);
}

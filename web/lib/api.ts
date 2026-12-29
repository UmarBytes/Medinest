/** Browser side of the two website forms. The server side is in app/api and lib/server.ts. */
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

/**
 * UI-only stand-ins for the TRD endpoints (POST /api/v1/enquiries, /partner-requests).
 * Nothing leaves the browser yet. Replace the bodies with fetch() when the backend exists.
 */
export type Enquiry = {
  requestKey: string;
  firstName: string; lastName: string; email: string; phone: string;
  reason: string; interests: string[]; callback: string[]; sourcePage: string;
};
export type PartnerRequest = { name: string; organisation: string; email: string; phone: string };

const wait = () => new Promise((r) => setTimeout(r, 700));
export async function submitEnquiry(_: Enquiry) { await wait(); }
export async function submitPartnerRequest(_: PartnerRequest) { await wait(); }

import { email, handleForm, phone, text } from "@/lib/server";

export const POST = (req: Request) => handleForm(req, "partner_requests", "New partner request", (b) => ({
  request_key: text(b.requestKey, 60), name: text(b.name, 100), organisation: text(b.organisation, 150),
  email: email(b.email), phone: phone(b.phone),
}));

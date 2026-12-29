import { email, handleForm, list, phone, text } from "@/lib/server";

export const POST = (req: Request) => handleForm(req, "enquiries", "New care enquiry", (b) => ({
  request_key: text(b.requestKey, 60), first_name: text(b.firstName, 100), last_name: text(b.lastName, 100, false),
  email: email(b.email), phone: phone(b.phone), reason: text(b.reason, 100),
  interests: list(b.interests), callback_times: list(b.callback), source_page: text(b.sourcePage, 200, false),
}));

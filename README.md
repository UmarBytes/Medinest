# MediNest

Older people and women in Lahore often struggle to get trusted, qualified care at home, especially when illness, surgery or childbirth makes visiting a clinic difficult.

MediNest is a website for arranging home care, nursing and therapy. The enquiry, partner and job application forms save to Supabase and email the team through Resend. CVs and documents are stored privately in Cloudinary. Admins, care staff and patients log in to see patient records. Payments are not built yet.

## Pages

- **Home:** services, how it works, care needs, screening steps, app preview and reviews
- **Services:** a directory and 40 service pages across home care, nursing, therapy and specialised care
- **Pricing:** hourly rates, prepaid packages, therapy rates, and change and cancellation charges
- **Careers:** nurse, caregiver, therapist and doctor roles
- **Academy:** four caregiver training courses
- **Health and Resources:** 33 articles with category filters
- **About, Care Pros, App, Reviews, Partners, Contact, Help and Policies**

The "Get Care Now" enquiry form opens from any page. Layouts adapt to mobile, tablet and desktop.

## Patient records

| Login | Can see | Can change |
| --- | --- | --- |
| Admin | All patients, visits and staff | Patients, visits, staff and logins |
| Nurse, caregiver, therapist, doctor | Patients they have a visit with, and those patients' full history | Findings and advice for their own scheduled visits |
| Patient | Their own details, last visit and history | Only their password |

The database enforces these rules (`web/supabase/records.sql`). Only an admin can create logins. Patients and care staff can also use Google with the email the admin added; admins use a password. The Google button appears once Google is switched on in Supabase (Authentication > Sign In / Providers) and `<site address>/auth/callback` is in its redirect URLs. Records cannot be deleted through the website.

## Tech stack

Next.js (App Router), React, TypeScript and Tailwind CSS.

## Getting started

You need Node.js 20.9 or later.

```bash
git clone https://github.com/UmarBytes/Medinest.git
cd Medinest/web
npm install
npm run dev
```

Open http://localhost:3000. For the forms to work, copy `.env.example` to `.env.local`, fill in the keys, and run `supabase/schema.sql`, `supabase/records.sql` and `supabase/limits.sql`, in that order, once in the Supabase SQL Editor. Make the first admin login with `npm run create-admin`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | Check the TypeScript types |

## Project structure

```text
web/
  app/          Pages and global styles
  components/   Header, footer, forms, page sections and illustrations
  lib/          Site details, services, prices, articles and API placeholders
```

See [web/README.md](web/README.md) for which file to edit for each kind of change.

## Before launch

- [ ] Verify a domain in Resend and set `EMAIL_FROM` to an address on it
- [ ] Replace the placeholder email and address
- [ ] Confirm the prices, which are samples
- [ ] Remove `X-Robots-Tag` in `web/next.config.ts`, which hides the site from search engines
- [ ] Replace the sample reviews and the partner and award logo placeholders
- [ ] Write and approve the policies
- [ ] Have the health content reviewed by a clinician

# MediNest web

Next.js + TypeScript + Tailwind CSS.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

| What to change | File |
| --- | --- |
| Name, phone, email, address, city, currency | `lib/site.ts` |
| Colours, font, button styles | `app/globals.css` |
| Prices (sample values) | `lib/rates.ts` |
| Services | `lib/services.ts` |
| Health and resource articles | `lib/articles.ts` |
| Roles, courses, reviews (samples), FAQs | `lib/content.ts` |
| Illustrations | `components/art.tsx` |
| Website forms: saving and email | `app/api`, `lib/server.ts` |
| Job application files: allowed types and size | `lib/uploads.ts`, `lib/cloudinary.ts` |
| Database tables | `supabase/schema.sql` |
| Patient records: tables and who can see what | `supabase/records.sql` |
| Limits on forms and password tries | `lib/limits.ts`, `supabase/limits.sql` |
| Google login (patients and staff) | `lib/google.ts`, `app/auth` |
| Login and panels | `app/login`, `app/portal`, `lib/actions.ts`, `lib/session.ts`, `proxy.ts` |
| Keys (copy `.env.example` to `.env.local`) | `.env.local` |

Before launch: replace the placeholder email, address, partner and award logos, sample reviews,
sample rates and draft policies, and have the health content checked by a clinician.

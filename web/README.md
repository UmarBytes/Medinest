# MediNest web (UI only)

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
| Backend calls | `lib/api.ts` |

Before launch: replace the placeholder phone, email, address, partner and award logos, sample reviews,
sample rates and draft policies, and have the health content checked by a clinician.

# MediNest

Older people and women in Lahore often struggle to get trusted, qualified care at home, especially when illness, surgery or childbirth makes visiting a clinic difficult.

MediNest is a website for arranging home care, nursing and therapy. This repository contains the **front end only**: no backend, login or payments are connected yet.

## Pages

- **Home:** services, how it works, care needs, screening steps, app preview and reviews
- **Services:** a directory and 40 service pages across home care, nursing, therapy and specialised care
- **Pricing:** hourly rates, prepaid packages, therapy rates, and change and cancellation charges
- **Careers:** nurse, caregiver, therapist and doctor roles
- **Academy:** four caregiver training courses
- **Health and Resources:** 33 articles with category filters
- **About, Care Pros, App, Reviews, Partners, Contact, Help and Policies**

The "Get Care Now" enquiry form opens from any page and checks its fields, but does not send or store anything yet. Layouts adapt to mobile, tablet and desktop.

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

Open http://localhost:3000.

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

- [ ] Connect the backend in `web/lib/api.ts`
- [ ] Replace the placeholder phone, email and address
- [ ] Confirm the prices, which are samples
- [ ] Replace the sample reviews and the partner and award logo placeholders
- [ ] Write and approve the policies
- [ ] Have the health content reviewed by a clinician

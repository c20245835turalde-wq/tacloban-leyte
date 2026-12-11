# Leyte — Between Land & Sea

A multi-page cultural heritage and visitor guide to Tacloban and Leyte, Philippines. The site introduces local history, natural places, Waray cultural traditions, annual festivals, and practical visitor information.

## Routes

- `/` — destination overview and featured highlights
- `/landmarks` — heritage sites and natural attractions
- `/festivals` — annual celebrations and visitor etiquette
- `/visit` — practical travel information and visitor inquiry form

## Run locally

Requires Node.js `>=22.23.4`.

```sh
npm install
npm run dev
```

Create a production build:

```sh
npm run build
```

## Technology

- Astro with file-based routes and reusable `.astro` components
- Tailwind CSS v4 via the Vite plugin, with a custom editorial design system
- Resend contact form handled by an on-demand Astro API route on Vercel
- Persistent light/dark theme preference using `localStorage`

## Resend contact form setup

The contact API key is server-only and must never be added to client code or committed.

1. Copy `.env.example` to `.env` and set `RESEND_API_KEY` plus `CONTACT_TO_EMAIL` using your own values.
2. Restart `npm run dev` after changing `.env`. Without credentials, form submissions go to `/error`.
3. In Vercel project settings, add both variables to the Preview and Production environments, then redeploy.
4. Resend's `onboarding@resend.dev` test sender can only deliver to the email address registered to your Resend account.
5. Test a real delivery on the feature branch before merging it into `main`.

The form validates input on the server and includes a hidden honeypot. Its success and failure routes are `/thanks` and `/error`.
Use `npm run dev` to test locally; the Vercel adapter does not support Astro's `npm run preview` workflow.

## Design palette

Cloud White surfaces and Iron Slate typography are paired with Cobalt and Terracotta accents.

## Notes

Photos for the Santo Niño Shrine Museum, San Juanico Bridge, Leyte Provincial Capitol, and M/V Eva Jocelyn Memorial were provided by the site owner. Other landmark photos are representative and may not depict the named sites. The first two festival photos are sourced from Wikimedia Commons under CC BY-SA 4.0 and credited on their cards. The Buyogan and Balyu-an cards use user-provided illustrative photos, not photos verified to depict those specific events. Festival dates, office hours, transport schedules, and attraction access may change. Confirm current details with the relevant local tourism office or operator before travelling. The visitor form is a static guide form and does not transmit or store submissions; connect a trusted form endpoint before collecting visitor data.

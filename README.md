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

Create and preview a production build:

```sh
npm run build
npm run preview
```

## Visitor messages

The visitor form sends submissions through the Vercel server endpoint to Resend. Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` as production environment variables in Vercel. For unrestricted sending, `CONTACT_FROM_EMAIL` must use a domain verified with Resend. Resend's `onboarding@resend.dev` test sender can only deliver to the Resend account owner's email. `CONTACT_TO_EMAIL` receives submissions, while the visitor's address is set as the reply-to address. The form does not store submissions.

## Technology

- Astro with file-based routes and reusable `.astro` components
- Tailwind CSS v4 via the Vite plugin, with a custom editorial design system
- Persistent light/dark theme preference using `localStorage`

## Design palette

Cloud White surfaces and Iron Slate typography are paired with Cobalt and Terracotta accents.

## Notes

Photos for the Santo Niño Shrine Museum, San Juanico Bridge, Leyte Provincial Capitol, and M/V Eva Jocelyn Memorial were provided by the site owner. Other landmark photos are representative and may not depict the named sites. The first two festival photos are sourced from Wikimedia Commons under CC BY-SA 4.0 and credited on their cards. The Buyogan and Balyu-an cards use user-provided illustrative photos, not photos verified to depict those specific events. Festival dates, office hours, transport schedules, and attraction access may change. Confirm current details with the relevant local tourism office or operator before travelling.

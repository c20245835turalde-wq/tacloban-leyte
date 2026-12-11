# Leyte — Between Land & Sea

A multi-page cultural heritage and visitor guide to Tacloban and Leyte, Philippines. The site introduces local history, natural places, Waray cultural traditions, annual festivals, and practical visitor information.

## Routes

- `/` — destination overview and featured highlights
- `/landmarks` — heritage sites and natural attractions
- `/festivals` — annual celebrations and visitor etiquette
- `/visit` — practical travel information and visitor inquiry form

## Project links

- Source repository: https://github.com/c20245835turalde-wq/tacloban-leyte
- Live site: https://tacloban-leyte.vercel.app/

## Final verification

- All four routes return HTTP 200 on the live site.
- Light/dark mode preference persists after reload and route navigation.
- Reduced-motion mode keeps content visible without running GSAP entrance animations.
- Mobile layout and navigation were checked at a 390 px viewport with no horizontal overflow.
- `npm run build` completes successfully.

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

## Technology

- Astro with file-based routes and reusable `.astro` components
- Tailwind CSS v4 via the Vite plugin, with a custom editorial design system
- GSAP timelines and ScrollTrigger reveals, with a reduced-motion preference guard
- Persistent light/dark theme preference using `localStorage`

## Design palette

Cloud White surfaces and Iron Slate typography are paired with Cobalt and Terracotta accents.

## Notes

Landmark photos are representative images and are not verified photographs of the named sites. The first two festival photos are sourced from Wikimedia Commons under CC BY-SA 4.0 and credited on their cards. The Buyogan and Balyu-an cards use user-provided illustrative photos, not photos verified to depict those specific events. Festival dates, office hours, transport schedules, and attraction access may change. Confirm current details with the relevant local tourism office or operator before travelling. The visitor form is a static guide form and does not transmit or store submissions; connect a trusted form endpoint before collecting visitor data.

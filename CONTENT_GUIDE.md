# Updating Portfolio Content

Almost all visible content lives in `src/portfolioData.js`.

- `person` — name, headline, intro, photo, CV path, location.
- `hero.typingStrings` — roles that rotate under your name; `hero.stats` — the numbers strip.
- `hero.bootLines` / `hero.bootCommand` — the boot-sequence terminal in the hero.
- `hero.scopeText` — text encoded as UART frames on the oscilloscope.
- `techStack` — shown as the `lsmod` module list in About.
- `skills`, `projects`, `achievements`, `certifications` — copy an existing object to add one.
  A project with no `image` gets a generated schematic banner; `award` adds a trophy badge.
- `otherProjects` — smaller builds shown as compact cards under the main projects.
- `experience` — one entry per company; add several `roles` to show promotions at the same company.
  Mark the current role with `current: true`. A role can have a `summary`, plus either `points`
  (a flat list) or `groups` (labelled sub-lists). `logo` is optional; initials are shown without it.
- The site uses the name "Mahmudul" only. Don't add a nickname.
- `icon` fields use names from `src/components/icons.jsx` (e.g. `"firmware"`, `"camera"`, `"trophy"`).
- Put images and the CV in `public/` and reference them as `/file-name.png`.

## Project structure

- `src/components/` — `Navbar`, `Hero`, `Hardware` (PCB/scope/terminal visuals), `Sections` (About/Skills/Projects/Experience/Achievements), `Contact`, shared `ui` and `icons`.
- `src/index.css` — Tailwind CSS v4 theme tokens (colors for light and dark mode, fonts, animations).

## Run locally

```
npm install
npm run dev       # http://localhost:5173
npm run build     # production build into dist/
```

## Deploy

```
npm install -g vercel
vercel login
vercel --prod
```

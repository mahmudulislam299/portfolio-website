# Updating Portfolio Content

Almost all visible content lives in `src/portfolioData.js`.

- `person` — name, headline, intro, photo, CV path, location.
- `hero.typingStrings` — titles that rotate under your name; `hero.stats` — the numbers strip.
- `techStack` — the scrolling tech marquee.
- `skills`, `projects`, `achievements`, `certifications` — copy an existing object to add one.
- `experience` — one entry per company; add several `roles` to show promotions at the same company.
  Mark the current role with `current: true`.
- `icon` fields use names from `src/components/icons.jsx` (e.g. `"firmware"`, `"camera"`, `"trophy"`).
- Put images and the CV in `public/` and reference them as `/file-name.png`.

## Project structure

- `src/components/` — `Navbar`, `Hero`, `Sections` (About/Skills/Projects/Experience/Achievements), `Contact`, shared `ui` and `icons`.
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

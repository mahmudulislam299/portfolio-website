# Changelog

Development log for the portfolio. Newest entries first.

## 2026-12-14 — Redesign on a modern stack

- Migrated from Create React App, which is deprecated, to **Vite + React 19**. Added `index.html` and `src/main.jsx`, and removed `public/index.html` and `src/index.js`.
- Replaced about 800 lines of inline styles with **Tailwind CSS v4**. Light and dark theme tokens are in `src/index.css`.
- Added **Motion** for scroll reveals, the rotating hero titles, the nav highlight, the lightbox and the form status messages.
- Replaced emoji icons with **Lucide** icons through an icon-name map in `src/components/icons.jsx`.
- Split the single `App.jsx` into components under `src/components/`.
- New design elements:
  - floating navigation bar with active-section highlight and scroll progress
  - mobile menu (the old site had no navigation on phones)
  - hero with a stats row and a scrolling tech-stack strip
  - cards with a glow that follows the cursor
  - mixed-size project grid with an image lightbox
  - experience timeline grouped by company
  - remembered light/dark theme
- Content (`src/portfolioData.js`):
  - added the LinkedIn headline "Firmware & Embedded System Engineer"
  - fixed the LinkedIn URL from `/in/mahmudulrobince` to `/in/mahmudulislam299`
  - added `hero.stats` and `techStack`
  - restructured `experience` into companies with multiple `roles`
- `vercel.json`: set the Vite framework and `dist/` as the output directory.
- Added `CLAUDE.md` and this changelog.

**Open items**
- `public/Mahmudul-Islam-CV.pdf` is missing, so the Download CV button returns a 404.
- Confirm the hero stats ("6 products in production", "3 countries served").
- Sync any newer LinkedIn details. LinkedIn blocks automated fetching, so provide a profile PDF or paste the text.

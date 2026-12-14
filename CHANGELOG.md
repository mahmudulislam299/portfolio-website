# Changelog

Development log for the portfolio. Newest entries first.

## 2026-12-14 — First Vercel deploy of the redesign

- Linked the local folder to the Vercel project `mahmudulislam299` and deployed to production at https://mahmudulislam299.vercel.app.
- `.gitignore`: added `.env*`, because `vercel link` writes a `VERCEL_OIDC_TOKEN` to `.env.local`.

**Open items**
- The CV is still missing. `/Mahmudul-Islam-CV.pdf` currently serves the homepage because of the SPA rewrite, so add the PDF to `public/` and redeploy.

## 2026-12-14 — Hardware / terminal theme

Feedback: the first redesign felt generic (hero, cards, typography and spacing). Restyled the whole site around an embedded/hardware identity.

- **Theme** (`src/index.css`, `index.html`): neon-green/cyan on near-black PCB tones in dark mode (still the default) and a "datasheet paper" light mode. Fonts are now Space Grotesk (headings), Inter (body) and JetBrains Mono (terminal/UI labels), on a tighter type scale with consistent section spacing. Added a green favicon.
- **Hero** (`Hero.jsx`, new `Hardware.jsx`):
  - animated PCB traces with glowing signal pulses
  - photo shown as a camera feed with viewfinder brackets and scanlines
  - boot-sequence terminal that types `whoami`
  - rotating role shown as a command
  - stats as mono readouts
  - live oscilloscope drawing real 8N1 UART frames of "ROBINCE"
- **Cards** (`ui.jsx`): `SpotlightCard` replaced by `ChipCard`, which has IC pins that light up on hover and viewfinder corners. Added `TerminalWindow`. Section headings now use `0x01 // LABEL`.
- **Sections** (`Sections.jsx`):
  - About shows the tech stack as `lsmod` output
  - skills are chips (U1–U6) with tree-style lists
  - projects use datasheet cards (`PRJ-01 · REV A`)
  - experience is a `git log --graph` timeline with `+` diff bullets
- **Navbar**: shown as a shell prompt (`robince@portfolio:~$`), with `./section` links and a glowing scroll-progress line. The active highlight now clears when you scroll back to the hero.
- **Contact**: the form is a `send_message.sh` terminal with `--flag` labels and `[ OK ]` / `[ FAIL ]` status.
- **Data** (`portfolioData.js`): added `hero.bootLines`, `hero.bootCommand` and `hero.scopeText`. Stat labels are now snake_case.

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

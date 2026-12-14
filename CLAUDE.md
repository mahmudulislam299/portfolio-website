# CLAUDE.md

Personal portfolio for Mahmudul Islam (Robince), Firmware & Embedded System Engineer.
Deployed on Vercel with `vercel --prod`.

## Stack

- Vite + React 19, plain JavaScript (JSX), no TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite`. There is no `tailwind.config.js`; theme tokens live in `src/index.css`
- `motion` (Framer Motion) for animation, imported from `motion/react`
- `lucide-react` for icons. Brand icons (GitHub, LinkedIn) are custom SVGs in `src/components/icons.jsx`, because Lucide no longer ships them
- Contact form posts to FormSubmit (`https://formsubmit.co/ajax/<email>`), so there is no backend

## Commands

```
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the built dist/
```

There are no tests or linter. Run `npm run build` to verify changes.

## Layout

- `src/portfolioData.js`: **all site content** (text, projects, jobs, links). Content changes go here, not in components.
- `src/App.jsx`: composes the sections and passes data down.
- `src/components/Navbar.jsx`: floating nav, active-section tracking, theme toggle, mobile menu.
- `src/components/Hero.jsx`: hero, rotating role, camera-feed photo, stats.
- `src/components/Hardware.jsx`: PCB trace background, UART oscilloscope, boot terminal.
- `src/components/Sections.jsx`: About (with the `lsmod` tech list), Skills, Projects (with lightbox), Experience (`git log` style), Achievements.
- `src/components/Contact.jsx`: contact form and footer.
- `src/components/ui.jsx`: shared `Reveal`, `ChipCard`, `TerminalWindow`, `SectionHeading`, `Section`.
- `src/components/icons.jsx`: maps `icon` names used in the data file to Lucide icons.
- `public/`: photo, project images, company logos and the CV (`/Mahmudul-Islam-CV.pdf`, which is currently missing).

## Conventions

- The design direction is a **hardware/terminal theme**: IC chips, PCB traces, oscilloscope, shell prompts and git log. Keep new UI in that language: mono labels, square-ish corners (`rounded-[4px]` / `rounded-md`), `ChipCard` for cards and accent glow used sparingly.
- Use semantic color utilities (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-subtle`, `border-line`, `text-accent`, `text-on-accent`) rather than raw colors, so light and dark mode both work. Dark mode is class-based (`.dark` on `<html>`, set before first paint in `index.html`) and is the default.
- Section ids must match the strings in `portfolio.navigation`, because the nav links and active-state tracking depend on them.
- New `icon` values must be added to the map in `icons.jsx`.
- Keep layouts responsive down to about 360px. Check at phone width as well as desktop.

## Development log (required)

Every development session that changes the project **must** add an entry to the top of `CHANGELOG.md` before committing:

- Use the date (YYYY-MM-DD) and a short title as the heading.
- Add bullets saying what changed and why, and naming the files touched.
- Note anything left unfinished or needing the owner's action, such as missing assets or content to confirm.

Include the changelog update in the same commit as the change.

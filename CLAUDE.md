# CLAUDE.md

Personal portfolio for Mahmudul Islam, Embedded Linux & Firmware Engineer.
Live at https://mahmudulislam299.vercel.app. The folder is linked to the Vercel project `mahmudulislam299`; deploy with `npx vercel --prod`.

## Stack

- Vite + React 19, plain JavaScript (JSX), no TypeScript
- Tailwind CSS v4 via `@tailwindcss/vite`. There is no `tailwind.config.js`; theme tokens live in `src/index.css`
- `motion` (Framer Motion) for animation, imported from `motion/react`. `App.jsx` wraps everything in `<LazyMotion strict>`, which loads the features (`domMax`, from `src/motionFeatures.js`) as a separate chunk after first paint. So components must use `m.div`, `m.span` and so on, never `motion.*` (strict mode throws on it). Hooks such as `useScroll`, `useMotionValue` and `AnimatePresence` work as usual
- Fonts are self-hosted with Fontsource (`@fontsource-variable/inter`, `jetbrains-mono`, `space-grotesk` and `@fontsource/chakra-petch`), imported in `src/main.jsx`. Don't add Google Fonts links: they block the first paint. The `--font-*` tokens in `index.css` name the families (`"Inter Variable"` and so on)
- `sharp` (dev only) powers `npm run images`; see `public/` below
- `lucide-react` for icons. Brand icons (GitHub, LinkedIn) are custom SVGs in `src/components/icons.jsx`, because Lucide no longer ships them
- Contact form posts to FormSubmit (`https://formsubmit.co/ajax/<email>`), so there is no backend

## Commands

```
npm install
npm run dev       # dev server on http://localhost:5173
npm run build     # production build into dist/, then prerenders the page (see below)
npm run preview   # serve the built dist/
npm run images    # turn the originals in assets-originals/images/ into AVIF/WebP in public/images/
```

There are no tests or linter. Run `npm run build` to verify changes.

## Content source

- Site content follows the owner's LinkedIn profile export (`Profile.pdf` in the repo root, which is untracked). When the profile changes, update `src/portfolioData.js` from the new PDF, and don't invent facts that aren't in it.
- Use the name **Mahmudul** only. Don't use the nickname "Robince" anywhere: not in the UI, terminal usernames, meta tags or the oscilloscope text. The shell username in the UI comes from `person.firstName` (`user` in `App.jsx`).

## Layout

- `src/portfolioData.js`: **all site content** (text, projects, jobs, links). Content changes go here, not in components.
- `src/App.jsx`: composes the sections and passes data down.
- `src/components/Navbar.jsx`: floating nav, active-section tracking, theme toggle, mobile menu. Desktop links show from `xl` (1280px), with the hamburger menu below that, because 8 links plus the theme buttons overflowed at 1024px; the `@portfolio` and skin labels hide between `xl` and `2xl`. Check 1280px when adding a nav item. There is no separate contact button, because `./contact` is already a link.
- `src/components/Hero.jsx`: hero, rotating role, camera-feed photo, and a panel row with the boot terminal beside the oscilloscope. `hero.stats` render as the scope's on-screen measurement readouts (M1..Mn).
- `src/components/Hardware.jsx`: `OpcodeRails` (fixed copper tracks at both page edges at every width, drawn at 60% opacity in `--color-trace` (the line colour with 10% of the accent, defined in `index.css`; the owner found 24% too strong): from 1360px the full board, with two pulsing traces and three slow, faint bus-name packets (UART/SPI/GPIO) per side; below that a slim two-trace rail drawn in pixels so it stays inside the edge padding. Packets are skipped under reduced motion. Keep the decoration subtle, because the owner found moving labels distracting, and never let it overlap text. The hero no longer has its own background traces, because they crossed the name), `TraceField` (copper tracks across the whole page, behind the content: after layout it measures every line of text, image, control and card and routes traces only through the free space, keeping at least 16px clear (12px on phones, which use a finer 16px grid). It skips blurred glows, renders nothing on the server, redraws when the layout changes and pulses only without reduced motion. For speed it makes one tree walk: a card, image or filled box is recorded whole and its insides are skipped. It runs in an idle callback 700ms after the last layout change and is timed as the `trace-field` performance measure, which is about 20–40ms on a 4× throttled phone. Anything new with a visible box or text is avoided automatically), UART oscilloscope (graticule screen, `measurements` readouts that count up from 0 when scrolled into view, and a RUN/STOP and TRIG button that freezes the trace), boot terminal (`hero.bootLines`: "[  OK  ] stage  detail" lines, with the stage highlighted; keep every detail backed by the profile).
- `src/components/Sections.jsx`: About (with the `lsmod` tech list and `about.facts` cards; a fact with `detail` or `regions` renders as a wide chip, `logo` swaps the icon for an image such as `/buet-logo.png`, and `side: "right"` places the card under the `lsmod` terminal), Skills (a system-stack diagram: one row per layer, ordered application → silicon, so keep the `skills` array in that order), Projects (with lightbox, a `pipeline` block diagram or a schematic banner for image-less projects. Prefer a diagram to an AI-generated render of the device and an "also built" grid), Experience (`git log` graph where each employer is an IC chip: U-number, a generated part number, the logo as the die, and lists collapsed to 3 lines behind a "git show" toggle; optional role `summary` and labelled `groups`), Achievements (award cards, plus `certifications` drawn as display modules: the scan large and uncropped on a bezelled screen, then a ribbon cable and the details printed like silkscreen. The owner rejected the SD card and SIM card versions; keep the scans large and readable), Gallery (every photo from projects, "also built", achievements and certificates, drawn as camera-module boards in segment tabs, deduped by `src`, so new photos appear there automatically; only `GALLERY_PREVIEW` (6) show until "load more"), Publications (papers from `publications`, with a collapsible abstract, plus `researchProfiles` shown as DIP-chip cards).
- `src/components/Contact.jsx`: channels as a J1 connector pinout (numbered pins with plain labels, no signal names), `contact.topics` as `/proc/interrupts` microSD cards (`SdShell`; clicking one fills in the subject), the FormSubmit form (its own validation with per-field messages tied by `aria-describedby`; a 15s timeout; on failure the visitor sees the email address and a mail-app button, and the message stays in the form) with a live frame/CRC-16 preview, and the footer. Test the form with FormSubmit requests intercepted, so no real email is sent.
- `src/components/ui.jsx`: shared `Reveal`, `ChipCard`, `TerminalWindow`, `SectionHeading`, `SdShell` (SD card outline with contacts and a write-protect switch), `Section` (its top border is a live trace, with a small 3-bit bus branching off on the left; no NET_ or bus-name labels).
- `src/components/icons.jsx`: maps `icon` names used in the data file to Lucide icons.
- Images: photos are never served as the original files. Put the original (any size, a kebab-case name such as `keocam-mwc-2025.png`) in `assets-originals/images/`, which git and Vercel ignore, so keep a backup. Then run `npm run images`, which uses `scripts/optimize-images.js` to write AVIF and WebP copies (at most 1600px wide, plus an 800px copy) into `public/images/` and record their sizes in `src/images.json`; commit both. Reference the photo in the data file as `/images/<name>.webp`. Render images with `Picture` from `ui.jsx` (not a bare `<img>`), giving `sizes` for how wide it shows; it adds the AVIF source, the srcset and width/height. Unused originals live in `assets-originals/unused/`.
- `public/`: company logos, `buet-logo.png`, `og-image.jpg` and `public/images/`. Use kebab-case file names with no spaces. Projects, "also built" items and achievements accept `image`; projects and "also built" items also accept `gallery: [{ src, caption }]`, which shows thumbnails and a lightbox with prev/next. `imageCaption` overrides the main image's lightbox caption (default: the title), `imageAspect` replaces the card's image aspect classes at every width (default `aspect-[16/10]`, plus `lg:aspect-[16/7]` on wide cards) for photos that would crop badly, and `video: { href, label }` adds a "watch" badge beside the award (press coverage, with a timestamp in the URL). Set `imageFit: "contain"` for product renders that shouldn't be cropped. Every image needs `imageAlt` (or `alt` on gallery items) describing what it shows. Any image that is not a real photo (a render or generated artwork) must have `illustration: true`, which labels it "Illustration" on the card, thumbnail, lightbox and gallery; replace it with a real photo when the owner supplies one. CV: `person.cv` is `/Mahmudul_Islam_CV.pdf`. The "Download CV" buttons (hero, next to `./view_projects`, and Contact) render only when that file exists in `public/`: `vite.config.js` checks at build time and exposes the result as `__CV_URL__`. Restart the dev server after adding the PDF.
- `index.html`: title, meta description and Open Graph/Twitter tags. These need absolute URLs on the live domain. The JSON-LD `Person` data is generated at build time by `vite.config.js` from `portfolioData.js` (`person`, `seo`, the current job, `socialLinks`, `researchProfiles`), so every link, LinkedIn included, is written once in the data file. Never put the email address or a phone number in the metadata.

## Conventions

- The design direction is a **hardware/terminal theme**: IC chips, PCB traces, oscilloscope, shell prompts and git log. Keep new UI in that language: mono labels, square-ish corners (`rounded-[4px]` / `rounded-md`), `ChipCard` for cards and accent glow used sparingly.
- Use semantic color utilities (`bg-bg`, `bg-surface`, `text-fg`, `text-muted`, `text-subtle`, `border-line`, `text-accent`, `text-on-accent`) rather than raw colors, so light and dark mode both work. Dark mode is class-based (`.dark` on `<html>`, set before first paint in `index.html`) and is the default. There are four colour skins, chosen from the palette menu in the navbar (`SKINS` in `Navbar.jsx`, saved as localStorage `skin` and applied before first paint by the script in `index.html`; keep the ids in step in both places):
  - **blueprint**: flat blue and violet with a blueprint grid (`.theme-blueprint`). This is the **default**: the pre-paint script applies it when nothing is saved.
  - **pcb**: green, the base palette (no class).
  - **neo · holo**: a holographic sci-fi HUD (`.theme-neo`): glowing cyan, violet and magenta glass, scanlines and a grid floor, all kept behind the content.
  - **phosphor**: an amber CRT (`.theme-phosphor`).

  Each skin overrides the same tokens in `src/index.css` for light and dark. The owner chose blueprint as the default but wants all of them kept, so keep every skin working, and use only semantic colour tokens so new UI works in every skin.
- Section ids must match the strings in `portfolio.navigation`, because the nav links and active-state tracking depend on them.
- New `icon` values must be added to the map in `icons.jsx`.
- Social links (LinkedIn, GitHub, YouTube) use their brand colours through `.brand-tile` and `.brand-<name>` in `index.css`. Countries use the SVG `Flag` component from `icons.jsx`, because Windows doesn't render flag emoji. Expand and "see more" buttons use `.action-btn` so they read clearly as buttons.
- `ChipCard`: `className` styles the outer shell (padding, margin). Put layout classes such as `flex` and `gap` in `innerClassName`, because children render inside an inner wrapper.
- Scroll reveal: `Reveal` (ui.jsx) never puts a hidden state in the markup. It hides only blocks that start below the fold, once its IntersectionObserver is running, and reveals them in 300ms (stagger capped at 150ms; nothing under reduced motion). In-page `#id` links go through `scrollToHash` (capped at 450ms), not CSS `scroll-behavior`. Use `useInViewOnce` from ui.jsx rather than Motion's `useInView`, because it falls back to "visible" when the observer is unavailable.
- Private and dropped content (owner decisions, 2026-12-30): no phone number anywhere (contact list, metadata or any source file); no medical ECG / SoC-evaluation work; no UDVASH teaching entry; no LinkedIn Learning certificates. Don't re-add them from the profile PDF.
- Prerendering: below-the-fold sections in `App.jsx` are wrapped in `<Suspense>`, so React hydrates them as separate units and yields to the browser in between. Nothing suspends, so keep it that way: no `React.lazy` inside the prerendered tree. `npm run build` also runs an SSR build of `src/entry-server.jsx`, and `scripts/prerender.js` writes the rendered page into `dist/index.html`; `src/main.jsx` then hydrates it (the dev server still renders from scratch). Components must render identically on the server and on the first client render: never read `window`, `document`, `localStorage`, `matchMedia` or the viewport during render or in a `useState` initialiser. Read them in an effect instead. Text that depends on today's date gets `suppressHydrationWarning`. Never put `opacity: 0` (or a Motion `initial` that hides) on content that renders on first load. Check the console for hydration errors with `npm run build && npm run preview`.
- Share image: `public/og-image.jpg` (1200×630: name, title, specialties, photo) is referenced by absolute URL from `og:image` and `twitter:image`. Regenerate it if the headline or photo changes.
- Never place overlays (terminals, cards, badges) over the hero photo. The owner's face must stay unobstructed.
- Inside a CSS grid, use `grid-cols-1` or `minmax(0,1fr)` and `min-w-0` wherever there's `truncate` or `whitespace-pre` text, or long lines will widen the page on phones.
- Keep layouts responsive down to about 360px. Check at phone width (390px) as well as desktop, and confirm `document.documentElement.scrollWidth` equals the viewport width.

## Development log (required)

Every development session that changes the project **must** add an entry to the top of `CHANGELOG.md` before committing:

- Use the date (YYYY-MM-DD) and a short title as the heading.
- Add bullets saying what changed and why, and naming the files touched.
- Note anything left unfinished or needing the owner's action, such as missing assets or content to confirm.

Include the changelog update in the same commit as the change.

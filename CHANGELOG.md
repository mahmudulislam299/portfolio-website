# Changelog

Development log for the portfolio. Newest entries first.

## 2026-12-30 — Portfolio fixes (recruiter pass)

- Download CV (task 1): an outline "Download CV" button next to `./view_projects` in the hero, and a "Download CV (PDF)" link in Contact. Both are driven by `person.cv` (`/Mahmudul_Islam_CV.pdf`). `vite.config.js` checks that the file exists in `public/` and exposes `__CV_URL__`, so the buttons stay hidden until the owner adds the PDF (`vite.config.js`, `src/App.jsx`, `src/components/Hero.jsx`, `src/components/Contact.jsx`, `src/portfolioData.js`).
- Sections appear immediately (task 2). Cause found: `Reveal` wrote `opacity: 0` inline and faded over 700ms; it fired only once a block was 60px inside the viewport, with up to 250ms of extra delay; it ignored reduced motion; and the browser's smooth scroll took up to 1.7s on long jumps. Fix: `Reveal` is now CSS-driven (`[data-reveal]` in index.css). The markup is always visible; only blocks below the fold are hidden, and only after the observer is running. The reveal fires as soon as a block enters the viewport, runs 300ms with stagger capped at 150ms, and is skipped under reduced motion. Nav and anchor links use `scrollToHash` (at most 450ms, instant under reduced motion), and a URL hash is honoured on first load. The hero entrance is a CSS animation that ends visible. The rotating role stays still under reduced motion. `useInViewOnce` replaces Motion's `useInView` and the navbar observer is guarded, so a missing or broken IntersectionObserver no longer blanks the page. Measured after the fix: heading and first row fully visible 50–230ms after the scroll ends, for all 8 links at 1440px and 390px (`src/components/ui.jsx`, `src/App.jsx`, `src/components/Hero.jsx`, `src/components/Hardware.jsx`, `src/components/Navbar.jsx`, `src/index.css`).
- Honest project images (task 3): no real replacement photos have been supplied yet, so every image that isn't a real photo now carries a visible "Illustration" tag on the card, its thumbnail, the lightbox caption and the gallery frame. That covers Keocam, VuAI's product shot, telecom battery and the Tespack router (generated), the Prohori and Base Station 3D renders, and the model-ship award thumbnail. The watermarks stay in place. VuAI now leads with its real sensor-board photo, and the product shot moves to its gallery. Every project and award image has descriptive `imageAlt` text; certificate scans get "<name> certificate issued by <issuer>" (`src/portfolioData.js`, `src/components/Sections.jsx`).

## 2026-12-30 — Responsive polish for phone, tablet and desktop; deploy

- Navbar: desktop links now appear from `xl` (1280px) and the hamburger menu covers everything below it, because at 1024px the 8 links pushed the theme buttons off-screen. Link padding is tighter below `2xl`, and the `@portfolio` and skin labels hide between `xl` and `2xl` (`src/components/Navbar.jsx`).
- Boot terminal: at 1024px the text steps down to 12px so every `[  OK  ]` line fits in the two-column panel row. On phones the detail wraps onto its own indented line instead of being cut off (`src/components/Hardware.jsx`).
- Project cards: when cards in a row have different heights (some have thumbnail strips), the photo or schematic banner now takes up the spare height. Text and tags sit together with no blank gap above the tags (`src/components/Sections.jsx`).
- Checked: no horizontal overflow at 360, 390, 430, 768, 1024, 1280, 1440 and 1920px. Phone, tablet portrait and landscape, and desktop captures reviewed in the blueprint skin.
- Docs: the Navbar notes in `CLAUDE.md` and `AGENTS.md` now give the `xl` breakpoint.
- Owner action still open: test the contact form once FormSubmit is back up; add a CV PDF; optionally compress the 6–9 MB PNGs.

## 2026-12-29 — BUET logo, Clients card beside lsmod, blinking contact badge; deploy

- `public/buet-logo.png` (new): the official BUET logo, a 330px PNG render of `File:BUET_LOGO.svg` from Wikipedia. The degree card shows it in place of the cap icon. New optional `logo` field on `about.facts`.
- `Sections.jsx`, `portfolioData.js`: the "Clients & teams" card moved to the right column under the `lsmod` terminal, so that column no longer has empty space beside the degree card. New optional `side: "right"` field on `about.facts`. Client names wrap instead of being cut off.
- `Contact.jsx`, `index.css`: the "fastest way to reach me" badge now blinks on a steady 1.6s beat (`.blink-steady`): its opacity dips to about 0.45 and its glow swells, to draw the eye. It stops under reduced motion.
- Checked at 390px and 1440px; `scrollWidth` equals the viewport on phones. The badge opacity was measured cycling between 0.49 and 0.94.
- `index.css`: the `send_message.sh` border (`.send-ring`) no longer animates. The owner found the moving blue wave distracting. The glow and the accent gradient border stay; only the blinking badge moves.
- Pushed to GitHub and deployed to production.

## 2026-12-29 — Brand-coloured socials, country flags, clearer actions, highlighted contact form; deploy

- `index.css`, `Hero.jsx`, `Contact.jsx`: LinkedIn, GitHub and YouTube now use their own brand colours so they stand out.
  - New `.brand-tile` with `.brand-linkedin`, `.brand-github` and `.brand-youtube` gives a tinted tile with a brand-colour glow on hover. It is used for the hero icons and the contact connector pins.
  - The footer links are drawn in brand colour.
  - Each brand has light and dark values.
- `icons.jsx`, `Sections.jsx`: the "Clients & teams" country rows show a small SVG flag before the country code (BD, US, FI, HK). New `Flag` component; SVG because Windows doesn't render flag emoji.
- `portfolioData.js`: removed the "IEEE Published" and "Languages" About facts, at the owner's request.
- `index.css`, `Sections.jsx`: new `.action-btn` style for the "see more" actions: a tinted, glowing button with a filled count chip. It is used for:
  - "cat abstract.txt · read abstract" in Publications
  - "git show · see more +N lines" in Experience
  - "see more photos +N" in Gallery (was "load N more frames")
- `Contact.jsx`, `index.css`: the `send_message.sh` form stands out more.
  - It has a glowing border that slowly cycles between the two accent colours (`.send-ring`).
  - A "● fastest way to reach me" badge sits on its top-right edge.
  - A plain-language invite line sits under the command.
- Checked at 390px and 1440px in the blueprint skin; `scrollWidth` equals the viewport on phones. Pushed to GitHub and deployed.

## 2026-12-29 — Blueprint is the default theme; deploy

- At the owner's request **blueprint** is now the default skin.
  - `index.html`: the pre-paint script applies `theme-blueprint` when localStorage has no saved `skin`. A saved choice, including "pcb", is still respected.
  - `index.html`: `theme-color` and the favicon switched from green to blueprint blue (`#03060f` / `#4cc3ff`).
  - `Navbar.jsx`: blueprint is listed first in the theme menu, marked "default".
- All four themes are kept and stay switchable from the menu.
- Pushed to GitHub and deployed to production.

## 2026-12-29 — Four colour themes: pcb, neo · holo, blueprint, phosphor

- At the owner's request every theme is kept, switchable from the navbar.
  - `Navbar.jsx`: the palette button now opens a menu (`SkinMenu`, `SKINS`) listing each theme with two colour dots and a short description. It closes on outside click or Escape, and the choice is saved as localStorage `skin`.
  - `index.html`: the pre-paint script now applies any of the skins.
- `src/index.css`: the first blue skin is back as **blueprint** (`.theme-blueprint`), restored from commit `3443958`. The holographic skin stays as **neo · holo** (`.theme-neo`), and **pcb** stays the default.
- `src/index.css`: new **phosphor** skin (`.theme-phosphor`), a warm amber CRT like an old bench oscilloscope or serial terminal.
  - Dark: `#ffb000` amber and `#ff7a3d` orange on `#0a0703`, with glowing headings, a soft vignette and faint scanlines behind the content.
  - Light: cream datasheet paper with burnt-orange `#b45309`.
- Checked the menu at 1440px and 390px. Picking a theme updates `<html>` and localStorage, and survives a reload. Captured phosphor (dark and light) and blueprint (dark) at 1440px.
- **Owner decision pending:** which themes to keep.

## 2026-12-29 — Neo skin reworked as a holographic HUD

- The owner said the first neo skin was "not the blue I wanted": they wanted the holographic look of futuristic videos. `src/index.css` rewrites `.theme-neo`:
  - Colours: glowing cyan `#00e5ff` with violet `#8f7bff` and magenta `#ff4fd8` (new `--color-holo-3`) on space-black `#01030b`. Surfaces are translucent glass, with backdrop blur on `bg-surface` panels.
  - Background: a deep cyan glow at the top, a fixed perspective grid floor that scrolls slowly, and faint video scanlines with a slow bright sweep. The scanlines sit behind the content (z -5), so nothing is drawn over the hero photo.
  - Text: the gradient text shimmers cyan → violet → magenta. Headings get an RGB-split chromatic glow and the hero name a rare holographic flicker. `.glow` readouts are brighter.
  - Light variant: icy blue `#0091d5` / `#8b5cf6` on `#eaf6ff`, with glass surfaces.
- All animations stop under reduced motion (global rule). The PCB skin is unchanged and still the default.
- Checked in real-viewport captures at 1440px and 390px (neo dark).

## 2026-12-29 — "Neo" blue futuristic colour skin with a toggle

- `src/index.css`: added the `.theme-neo` skin, a blue alternative to the green PCB look.
  - Light: `#2563eb` blue accent and `#7c3aed` violet on pale blue-grey.
  - Dark: `#4cc3ff` electric blue and `#a78bfa` violet on deep navy `#03060f`.
  - Both add a faint 48px blueprint grid, soft blue/violet glows in the page background, and the Chakra Petch heading font.
  - The PCB skin is unchanged and still the default.
- `index.html`: loads Chakra Petch and applies the saved skin (localStorage `skin` = "neo") before first paint, like the light/dark theme.
- `Navbar.jsx`: new palette button next to the light/dark toggle (`useSkin`). It switches PCB ↔ neo, shows the current skin name from 640px (hidden at 1024–1279px so the 8 links still fit) and a dot in the current accent colour.
- Checked at 390, 1024 and 1440px in neo dark and neo light.
- **Owner decision pending:** keep PCB, keep neo, or keep both. If one is dropped, remove its tokens and the toggle.

## 2026-12-29 — Certifications as display modules with large scans; deploy

- `Sections.jsx`: the owner didn't like the SIM card look and wanted the certificate photos big enough to read. `SimCard` and `SimChip` are replaced by `CertDisplay`.
  - Board: each certification is a small display-module board with four mounting holes and an `LCDn · ISSUER` silkscreen marked ● VALID or ○ EXPIRED.
  - Screen: the certificate scan fills a dark-bezelled screen at full card width, in an A4-landscape (1.414) frame, uncropped on white. Clicking it opens the lightbox.
  - Details: a ribbon cable leads down to the name, issuer and dates, the credential ID and a verify button.
  - Grid: 2 columns from 640px, 1 on phones.
- Pushed to GitHub and deployed to production.
- Checked at 390px (light) and 1440px (dark); `scrollWidth` equals the viewport on phones.

## 2026-12-29 — Interrupt topics as SD cards, certifications as SIM cards; deploy

- `ui.jsx`: new shared `SdShell`, the SD card outline from the previous change: a cut corner, gold contacts, and a write-protect switch with LOCK or R/W.
- `Contact.jsx`: each `/proc/interrupts` topic is now a microSD card. Each shows an IRQnn tag, a `microSD · HC` mark, the topic on a printed label and `/dev/mmcblkN` with a "raise ↵" hint. Clicking one still fills in the form's subject.
- `Sections.jsx`: certifications are now SIM cards (new `SimCard` and `SimChip`, replacing `SdCard`).
  - Card: a chamfered top-right corner and a gold 6-pad contact module inside dashed micro/nano punch-out outlines.
  - Header: `SIMn · ISSUER` as the carrier, with ● ACTIVE or ○ EXPIRED (CCNA).
  - Scan: the certificate scan is a thumbnail (on phones, a "scan" link) that opens the lightbox.
  - Footer: the credential ID printed as the ICCID, the year and a verify button.
- Follow-up at the owner's request:
  - SIM cards keep their shape but lose the gold. The contact module is drawn in line colour and turns accent on hover.
  - The SD card contacts in `SdShell` are a faint amber tint (`amber-400/25`, `amber-300/15` in dark mode), so they no longer stand out.
- Pushed to GitHub and deployed to production with Vercel. The deploy includes every change since commit `485f054`.
- Checked at 390px (light) and 1440px (dark); `scrollWidth` equals the viewport on phones.

## 2026-12-29 — Certifications as SD cards; push

- `Sections.jsx`: each certification is now an SD card (new `SdCard`, using the `SD_SHAPE` clip-path). It has a cut top-right corner, 9 gold contacts along the top, and a write-protect switch on the left edge that slides to LOCK for expired certificates (CCNA) and shows R/W otherwise. An `SDn · ISSUER` silkscreen sits above a printed label holding the certificate scan (opens the lightbox), the name and the dates. A speed-class style ring shows the issue year ('21, '20), next to the credential ID and a verify button.
- Checked at 390px (light) and 1440px (dark); `scrollWidth` equals the viewport on phones.
- Pushed to GitHub. Not deployed to Vercel yet.

## 2026-12-29 — Career as IC chips, compact gallery, clearer About facts, interactive scope

- `Sections.jsx` (Experience): each employer in "Commit history of my career" is now an IC package. It has a notched header with a pin-1 dot, U1–U6 reference designators, a part number made from the initials and start year (e.g. TE-2024), and the company logo as the die. The period and duration show on the right (on their own row on phones), and a silkscreen footer reads POWERED or ARCHIVED. Each list shows 3 lines, with a "git show +N lines" toggle for the rest. The graph line is now a copper trace with vias, and a signal runs down from HEAD (`.trace-drop` in `index.css`).
- `Sections.jsx` (Gallery): photos are drawn as camera-module boards. Each has mounting holes, a `CAMnn · category · /dev/videoN` silkscreen, a fixed 4:3 window (renders and certificates are shown whole on white) and gold-finger contacts. The tabs sit behind a `MUX_SEL` label. Only 6 photos show at first, with a "load N more frames" / "show fewer frames" button, so the page stays short. The lightbox still browses the whole segment.
- `Sections.jsx`, `portfolioData.js` (About facts): the degree card now reads "B.Sc. in Electrical & Electronic Engineering, BUET 2016–2021", with the full university name, as in the LinkedIn PDF. "Clients" is now "Clients & teams": one row per country (BD, US, FI, HK) with the companies there, taken from the experience data. Both are wide chip cards with pins.
- `portfolioData.js`, `Hardware.jsx` (boot terminal): the old lines mixed a Linux boot with "Started FreeRTOS", which doesn't happen on a real system. They are now a stack check from hardware up: hardware, boot, drivers, firmware, radio, edge-ai and ship, with each detail taken from the profile. The stage names are highlighted.
- `Hardware.jsx` (oscilloscope): the RUN badge is now a RUN/STOP button that freezes the trace. The TRIG readout also toggles it, showing AUTO or HOLD. The M1–M4 readouts count up from 0 to their values over 2s when the scope scrolls into view; under reduced motion they show the final value at once.
- Checked with headless Chrome at 360, 390 and 1440px in dark and light themes; `scrollWidth` equals the viewport on phones. STOP pauses the scope's animation, and the readouts were read mid-count (~2, 3+, 1+, 1) and at the end (~6, 10+, 5+, 4).
- Not deployed yet; the previous commit isn't pushed either.

## 2026-12-29 — Gallery, researcher-ID chips, calmer rails, connector-style contact

- `Navbar.jsx`: removed the separate `./contact` button. It duplicated the `./contact` nav link. Link padding is tighter at `lg` and `@portfolio` is hidden between 1024 and 1280px, so all 8 links fit at 1024px.
- `Sections.jsx`: the new **Gallery** section (0x06, nav "Gallery") collects every photo from projects, "also built", achievements and certificates into one masonry grid. It has segment tabs (all / projects / awards / certificates) and opens the existing lightbox. Publications is now 0x07 and Contact 0x08.
- `Sections.jsx`: researcher IDs (ORCID, Google Scholar, Web of Science) are now DIP IC chips with pins, a notch, a pin-1 dot, a part marking (iD / GS / WoS) and U1–U3 reference designators.
- `Hardware.jsx`: `OpcodeRails` now shows at every width. From 1360px it shows the full board as before. Below that it shows a slim two-trace rail in the page's edge padding, with no labels. The moving packets now use common bus names (UART, I2C, SPI, GPIO, IRQ, DMA / USB, CAN, ADC, PWM, OTA, BLE) instead of ARM opcodes. They move about 2.5× slower, at about half the opacity, with no glow. The owner had said the moving labels distracted from reading.
- `ui.jsx`: each section's top trace now has a 3-bit bus branching off at 45° on the left, with vias, a `<ID>[2:0]` label and an SMD resistor. The labels are hidden below 640px.
- `Contact.jsx`, `App.jsx`, `portfolioData.js`: contact channels are drawn as a J1 connector-header pinout (SMTP_TX, NET_LI, GIT_SRC, VID_OUT, GSM_RX, GND), with a LINK UP status strip.
- Contact topics: new `contact.topics` data lists embedded topics in a `/proc/interrupts` table. Clicking one fills in the form's subject.
- Contact form: shows a live frame preview (length and CRC-16) as you type. It now treats FormSubmit's `success: "false"` reply as a failure, and on any failure offers an "open in mail app" link with the message filled in.
- **Form check:** `formsubmit.co` returned HTTP 521 (its server is down) for the whole session, so no message could be delivered. The mail-app fallback was tested end to end in headless Chrome.
- **Owner action:** once FormSubmit is back, send one test message from the live site. If FormSubmit emails an activation link, click it. If the outage keeps happening, consider switching to Web3Forms, which needs an access key from the owner.
- Checked at 390, 1024, 1280 and 1440px, in dark and light themes. At 390px `scrollWidth` equals the viewport.

## 2026-12-29 — Remaining certificate scans and model ship photo; deploy

- `public/cert-intro-5g.png`, `public/cert-iot-foundations.png`: the owner's LinkedIn Learning certificates both read "Mahmudul Islam (Robince)". As the owner chose, "(Robince)" was removed and the "Course completed by Mahmudul Islam" line re-centred, done with a canvas script in headless Chrome since Pillow isn't installed. The verify links still point to the real LinkedIn certificates.
- `public/award-model-ship.jpg`: the owner's model ship image, resized from 2720px / 3.0 MB to 1600px / 0.34 MB.
- `portfolioData.js`: the 5G and IoT Foundations certifications and the Model Ship achievement use these images.
- `assets-originals/` (new, ignored by both `.gitignore` and `.vercelignore`): holds the owner's unedited originals, so they stay out of `public/` and are never published.
- Checked with headless Chrome at 390px and 1440px. Nothing overflows sideways, and "Robince" is not in `src/` or `index.html`. Deployed to production.

## 2026-12-29 — Award links: Gadgety Awards and model ship video

- `portfolioData.js`: the Best of MWC 2025 award links to https://www.gadgetyawards.com/best-of-mwc-2025/. It appears on the Awards card (`link`) and on Keocam's award badge (`awardUrl`). Model Ship & Propulsion Competition links to its YouTube video (https://www.youtube.com/watch?v=lywCML9V1zc).
- `Sections.jsx`: achievement cards render an optional `link: { href, label, video }` as a mono link under the subtitle, with a play icon for videos. A project `award` badge becomes a link when `awardUrl` is set.
- Checked with headless Chrome at 1440px.

## 2026-12-28 — Certifications with credentials; 2018 award photos

- `portfolioData.js` (certifications, from the owner's LinkedIn details):
  - Added **CCNA** (Cisco, Jan 2021 – Jan 2024, expired, credential 00GEQJSFPPEE1B3S, Credly link and certificate scan).
  - Azure Fundamentals now has its issue date (Oct 2020), credential 990420079, Credly link and certificate scan.
  - Introduction to 5G (Sep 2020) and IoT Foundations: Low-Power Wireless Networking (Apr 2020) now list LinkedIn Learning as issuer, with their certificate links. Tracking parameters were stripped from the links.
  - **Removed** "Advanced Cisco Routing: RIPv2, EIGRP, and OSPF" at the owner's request.
- `Sections.jsx`: certifications are now a 2-column grid of cards with a certificate thumbnail that opens the lightbox (or a badge icon), issuer, dates, an EXPIRED tag where relevant, the credential ID and a "verify ↗" link. Achievement cards now accept a `gallery` too, and a "+N" badge marks extra photos.
- Achievements: the 2018 card gets the stage photo and the certificate. The certificate reads "Honorable Mention, Senior Category, EEE Day Inter-University Project Presentation 2018" (Team Artifex, "Anti Abduction Device"), while Profile.pdf says "Champion, Inter-University Project Competition 2018". The owner confirmed it is the same event and asked to keep the card as **Champion**.
- `public/`: added `cert-ccna.png`, `cert-azure-fundamentals.png`, `award-2018-project-competition.jpg` and `award-2018-project-competition-certificate.jpg` (renamed from the owner's files).
- `.gitignore`, `.vercelignore`: `public/google-services.json` (a Firebase/Android config the owner dropped into `public/`) is excluded. Anything in `public/` is served publicly, so it should be moved out of the site folder.
- Checked with headless Chrome at 390px and 1440px in both themes, including the lightbox. Nothing overflows sideways.

## 2026-12-28 — Production deploy; keep Profile.pdf out of uploads

- Deployed to https://mahmudulislam299.vercel.app with `npx vercel --prod`. The deploy includes the Publications section, the YouTube channel, the oscilloscope stats, the Toolbox stack, the opcode PCB tracks, the project photos and the Base Station and Bolus projects. The new photos and content were confirmed live.
- `.vercelignore` (new): excludes `Profile.pdf`, other root PDFs (a CV in `public/` is still allowed) and `.env*`. The CLI had uploaded the untracked `Profile.pdf` as deploy source. It was never served publicly (`/Profile.pdf` falls through to the SPA page), but it shouldn't leave the machine.

## 2026-12-28 — PraniSheba Bolus promoted to a main project

The owner couldn't find the bolus project, which was a small card in "also built".

- `portfolioData.js`: PraniSheba Bolus moves from `otherProjects` to `projects` as PRJ-06, next to Prohori and the Base Station. It uses the schematic banner because the owner didn't like the bolus photos. The description comes from Profile.pdf (an in-cattle biosensor whose data feeds an ML model that predicts heat cycles and detects disease). Tags: Biosensor, Firmware, Livestock health, ML data.
- Checked with headless Chrome at 390px and 1440px. The 8-card grid fills its rows, and nothing overflows sideways.

Owner action: Profile.pdf has only one line on the bolus. Send more detail (sensors, MCU, radio, battery life, deployments) or a better photo to fill out the card.

## 2026-12-28 — PraniSheba Base Station project; bolus photos removed

- `portfolioData.js`:
  - New project "PraniSheba Base Station" (PRJ-05, right after Prohori), from the owner's description. It covers P2P and P2M links to sensors in several locations, server-verified automatic pairing, a 3-day buffer for 100 sensor nodes, and server-side logs, remote config and threshold alerts. It uses `pranisheba-basestation.jpg` as its image (`imageFit: "contain"`), so that photo was taken out of the Prohori gallery.
  - The owner said the bolus photos didn't look good, so PraniSheba Bolus is back to a text-only card. `pranisheba-bolus-device.jpg` and `pranisheba-bolus-farm.jpg` stay in `public/` unused.
- `Sections.jsx`: new `cardLayout()`. A last project card left alone on its row now spans the full width (`lg`) or both columns (`md`) with a flatter `16/4` banner, so seven projects leave no gap in the grid.
- Checked with headless Chrome at 390, 820 and 1440px. Nothing overflows sideways.

## 2026-12-28 — Project and award photos

The owner added seven photos to `public/`. They were renamed to kebab-case (the originals had spaces) and placed with their projects.

- `public/`: added `pranisheba-prohori.jpg` (render), `pranisheba-prohori-production.jpg` (production batch with the 3D printer), `pranisheba-basestation.jpg` (render), `basis-award-2022.jpg` (trophy and certificate), `pranisheba-bolus-device.jpg` (next to a 5-taka coin), `pranisheba-bolus-farm.jpg` and `vuai-sensor-board.jpg` (real PCB with the FCC/IC label).
- `portfolioData.js`:
  - praniSheba Prohori now uses the new render as its main image (`imageFit: "contain"`), with a gallery of the production batch, base station and award photos.
  - VuAI gains the sensor-board photo.
  - PraniSheba Bolus (an "also built" item) gets both bolus photos.
  - The BASIS award card shows the award photo.
- `Sections.jsx`:
  - The lightbox now handles galleries, with captions, an `[n/N]` counter, prev/next buttons and arrow keys.
  - Project cards show a thumbnail strip and an "N photos" badge.
  - "Also built" cards can show a photo, drawn uncropped over a blurred copy so portrait shots fit.
  - Achievement cards can show a photo thumbnail that opens the lightbox.
  - `imageFit: "contain"` shows a render whole on white.
- `CLAUDE.md`, `AGENTS.md`: documented `image`, `gallery`, `imageFit` and the kebab-case file names.
- Checked with headless Chrome at 1440px and 390px, including opening the lightbox and stepping through photos. Nothing overflows sideways.

Unfinished: `public/prianisheba_basestation.png` (6.4 MB) is no longer used and was left in place. Delete it if it isn't needed. The other large PNGs (`keocam.png`, `bms.png`, `tespack_project.png`, `vuai.png`, 6–9 MB each) would load much faster as compressed JPG/WebP.

## 2026-12-28 — Opcode PCB tracks

The owner asked for an "optcode pcb track design", read here as opcode PCB tracks.

- `Hardware.jsx`: new `OpcodeRails`, fixed copper tracks in both page margins with 45° bends, vias, SMD pads (R12, C4, U3) and rotated disassembly silkscreen (`08000400  PUSH {R4, LR}`, `0xE59F1004`…). Instruction packets (`LDR`, `BL`, `MOV`, `PUSH`, `NOP`, `STR` on the left; `CMP`, `BNE`, `SVC`, `POP`, `B`, `ADD` on the right) travel along the tracks using SVG `animateMotion`. The right rail is the left one mirrored. The rails show only from 1360px wide, where the margins have room, and are capped at 210px. Packets are not rendered under `prefers-reduced-motion`. `aria-hidden` and `pointer-events-none` mean they never get in the way of content.
- `ui.jsx`, `index.css`: every `Section`'s top border is now a live trace. A signal (`.trace-sweep`) runs along it into a via labelled `NET_<SECTION>`.
- `App.jsx`: mounts `OpcodeRails`.
- `CLAUDE.md`, `AGENTS.md`: documented both.
- Checked with headless Chrome at 1280, 1440 and 1920px in both themes. Nothing overflows sideways. Full-page captures stretch fixed layers, so the rail checks used real-viewport screenshots.

## 2026-12-28 — Toolbox redesigned as a system stack

Owner asked for a better design for the 0x02 Toolbox section. The six identical cards with tree lists looked generic.

- `Sections.jsx`: the new `SkillStack` shows the skills as a system-stack diagram with one row per layer, from L5 application down to L0 silicon, between "▲ cloud / app" and "▼ silicon" labels. Each row has its icon, layer tag, category name, its skills as component chips and a component count. A bus runs down the left with a node per layer and a pulse travelling up from silicon to cloud, and hovering a row lights its node. Items containing " · " are split into separate chips.
- `portfolioData.js`: `skills` is reordered top to bottom (Edge AI, Camera & Video, Connectivity & Security, Embedded Linux, Firmware & RTOS, Hardware & Platforms), and each entry has a new `layer` tag. The skill items themselves are unchanged.
- `CLAUDE.md`, `AGENTS.md`: noted the stack layout and the required order of `skills`.
- Checked with headless Chrome at 390, 820 and 1440px in both themes. Nothing overflows sideways.

## 2026-12-28 — YouTube channel, stats on the oscilloscope, credential links

- `portfolioData.js`, `icons.jsx`, `Hero.jsx`, `Contact.jsx`, `index.html`: added the YouTube channel (https://www.youtube.com/@mahmudulislam299). It appears as a new `YoutubeIcon` in the hero links, as a contact channel, in the footer and in the JSON-LD `sameAs` list.
- `Hardware.jsx`, `Hero.jsx`, `index.css`: owner request to show the stats in the oscilloscope design. The separate stats grid is gone. The oscilloscope is now a full instrument panel: a CH1 header with RUN light, a 10×8 graticule screen (new `.scope-graticule`) with a dashed centre cross, the CH1 ground and trigger markers, and the scrolling UART trace. The stats are on-screen measurement readouts M1–M4, shown four across on tablets and 2×2 on phones and desktop so the labels don't truncate.
- `Sections.jsx`: certifications can now take optional `issued`, `credentialId` and `url` fields. A certification with a `url` becomes a link with a "credential ↗" tag.
- `CLAUDE.md`, `AGENTS.md`: updated the Hero/Hardware notes.
- Checked with headless Chrome at 390, 820 and 1440px in both themes. Nothing overflows sideways.

Owner action: LinkedIn's certifications page needs a login and blocks automated reads. Paste the certification names, issuers, dates, credential IDs and credential URLs, and they'll be added to `certifications`.

## 2026-12-28 — Publications section

- `portfolioData.js`: new `publicationsSection`, `publications` and `researchProfiles` data. The IEEE paper "Performance Analysis of GMSK and Chirp-Binary Orthogonal Keying in AWGN and Multipath Fading Channels" (ICECE 2020, on IEEE Xplore since Apr 5, 2021) has its abstract, keywords, a key finding drawn from the abstract, and its Xplore link. Researcher IDs are ORCID, Google Scholar and Web of Science. "Publications" is added to `navigation`, and the Achievements entry now names the paper's topic.
- `Sections.jsx`: new `Publications` section (0x06), with a datasheet-style paper card, a collapsible `cat abstract.txt`, keyword chips, a "read on IEEE Xplore" link and a row of researcher-ID cards. Contact moves to 0x07 (`Contact.jsx`), and `App.jsx` wires the section in.
- `Navbar.jsx`: seven links no longer fit at tablet width. The inline links now show from `lg` (the menu button is used below that), and the extra "./contact" button shows from `xl`.
- `index.html`: JSON-LD `sameAs` now includes the ORCID, Scholar and Web of Science profiles.
- `CLAUDE.md`, `AGENTS.md`: documented the Publications section.
- Checked with headless Chrome at 390, 820, 1024, 1280 and 1440px in both themes. Nothing overflows sideways.

Owner action: IEEE Xplore and LinkedIn block automated reads, so co-authors and page numbers were not added. Send them if you want them shown. ResearchGate is not linked because no profile URL was given.

## 2026-12-28 — Richer profile info and link previews

- `Sections.jsx`: each Experience role now shows how long it lasted next to its dates (for example "Jul 2024 – Present · 2 yrs 6 mos"). Companies with several roles (praniSheba) also show the total time. The figure is computed from the period strings, "Present" counts as the current month, and all 9 values were checked against Profile.pdf.
- `Hero.jsx`, `App.jsx`: the hero now has a "// currently: <title> @ <company>" line, taken from the role marked `current` in the data. It updates when the data changes.
- `portfolioData.js`, `Hero.jsx`: `cv` is now `""`, and the cv.pdf button is hidden while it is empty. The live `/Mahmudul-Islam-CV.pdf` link was returning the SPA page because the file doesn't exist.
- `index.html`: link previews and SEO, which covers an absolute `og:image`, `og:url`/`og:type`, `twitter:card`, a canonical URL and JSON-LD `Person` data (job, employer, BUET, Dhaka, LinkedIn/GitHub). The email address is deliberately left out.
- `CLAUDE.md`, `AGENTS.md`: documented the empty-`cv` behaviour and the metadata in `index.html`.
- Checked with `npm run build` and headless Chrome at 1440px and 390px. At phone width, scrollWidth is 390.

Owner action: add a CV PDF to `public/` and set `person.cv` to show the button again. Changes reach the live site only after the next `npx vercel --prod`.

## 2026-12-15 — Broaden focus beyond cameras

Owner feedback: the site read as camera-only, and it should show the full range of embedded product work.

- `portfolioData.js`:
  - Removed the `camera_sensors_brought_up` and `devices_to_production` stats. They're replaced by `products_built: 10+` (12 products are listed in the profile) and `chip_platforms: 5+` (Ingenic, ESP32-S3, STM32, nRF52840, Raspberry Pi).
  - Rotating hero roles are now Embedded Linux, Firmware, IoT Product Builder, RTOS, Hardware Designer and Edge AI. The camera-specific "SoC Bring-up", "Camera Systems" and "H.265 Streaming" are gone.
  - Boot-terminal lines now cover bootloader, FreeRTOS on MCUs, wireless links, the TDM sensor network and Edge AI, instead of a camera pipeline.
  - About text now lists the breadth of products (sensors, gateways, wearables, motor control, cameras) and pre-Teton work.
  - Skills reordered so camera and video comes after firmware, Linux, connectivity and hardware.
  - Projects reordered so the two camera projects aren't adjacent.
  - `lsmod`: swapped MediaMTX for OpenWRT.
  - The Clients fact is shortened to "BD · US · FI · HK" so it no longer truncates.
- `index.html`: the meta description now covers IoT, RTOS, Linux, connectivity, hardware and Edge AI.

## 2026-12-15 — Content from LinkedIn PDF, no nickname, photo unobstructed

Owner feedback: drop "Robince", stop the boot terminal covering the photo, and rebuild the content from the LinkedIn profile PDF.

- **Name**: removed "Robince" everywhere. This covers the `person.nickname` field, the hero "aka" line, the navbar prompt (now `mahmudul@portfolio:~$`), the terminal titles (`root@mahmudul`, `~/mahmudul`), the git-log author, the oscilloscope text (now "MAHMUDUL") and the `index.html` meta tags. `App.jsx` derives a `user` from `person.firstName` and passes it down.
- **Hero layout** (`Hero.jsx`): the boot terminal no longer overlaps the photo. It now sits in a two-column panel beside the stats and oscilloscope. Also:
  - rotating roles keep dots (`h.265_streaming`)
  - added bottom padding to the hero
  - on phones the navbar prompt shortens to `mahmudul:~$`
- **Content** (`portfolioData.js`), from `Profile.pdf`:
  - Headline is now "Embedded Linux & Firmware Engineer", with new intro and About text (silicon-up summary; clients in BD, US, Finland and Hong Kong).
  - Stats: ~6 years, 5 camera sensors brought up, 40+ devices to production, 4 countries.
  - Boot lines, tech stack and all 6 skill groups were rewritten to match the PDF toolbox.
  - Projects:
    - Keocam corrected to ESP32-S3 (it was wrongly listed as Ingenic T31), with the Best of MWC 2025 badge.
    - New "Embedded Linux IP Camera" project on Ingenic T23/T31.
    - Prohori now carries the BASIS award badge.
    - New `otherProjects` "also built" grid: RF lock, mmWave, BLE security, Bolus, TRIAC/KSZ8863, ECG SoC evaluation.
  - Experience:
    - all roles now have the PDF's full bullets
    - Teton's bullets are split into labelled groups
    - added role summaries
    - added the IoT Intern role and UDVASH (Chemistry Instructor)
  - Achievements: added Best of MWC 2025, Fury Race 2016 and Model Ship competition entries.
  - Certifications replaced with the PDF's four. The old CCNA entry was removed because it isn't in the profile.
  - Added a Languages fact.
- **Components**:
  - `Sections.jsx`: `SchematicBanner` for projects with no image; award badge; "also built" grid; `Diff` bullet list with role `summary` and `groups`; initials fallback for companies with no logo; optional certification issuer.
  - `icons.jsx`: added language, lock, radar, security and award icons.
- **Bug fix** (`ui.jsx`): `ChipCard` layout classes were being applied to the outer shell, while children sat in an inner wrapper. That silently broke `flex` layouts (fact cards stacked) and caused horizontal overflow on phones. Layout classes now go in a new `innerClassName` prop, and both wrappers get `min-w-0`.
- Updated `CLAUDE.md`: content-source rule, no-nickname rule, keep-the-photo-clear rule, and the `ChipCard` and grid overflow conventions.

**Open items**
- `public/Mahmudul-Islam-CV.pdf` is still missing, so the cv.pdf button doesn't work. `Profile.pdf` could be used as the CV if the owner wants it public.
- The IEEE paper is listed as "ICECE 2020" from the old site data; the PDF only says "IEEE-published".
- The "Embedded Linux IP Camera" project has no photo, so it shows a generated schematic banner. Add an image to `public/` and set `image` to replace it.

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

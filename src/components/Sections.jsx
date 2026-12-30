import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, BadgeCheck, ChevronDown, ChevronLeft, ChevronRight, Images, Maximize2, Play, X } from "lucide-react";
import { DataIcon, Flag } from "./icons";
import { ChipCard, Picture, Reveal, Section, SectionHeading, TerminalWindow } from "./ui";

const pad = n => String(n).padStart(2, "0");

// Stable fake commit hash for the experience "git log".
const shortHash = text => {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
};

// "C / C++" -> "c_cpp", "Azure IoT" -> "azure_iot"
const toModuleName = tech =>
  tech.toLowerCase().replace(/\+\+/g, "pp").replace(/[^a-z0-9.]+/g, "_").replace(/^_|_$/g, "");

// One About fact as a small chip. Facts with `detail` or `regions` are wide.
function Fact({ fact }) {
  const head = (
    <div className="flex min-w-0 items-center gap-3">
      {fact.logo ? (
        <span className="grid size-12 shrink-0 place-items-center rounded-[4px] border border-line bg-white p-1">
          <img src={fact.logo} alt="" loading="lazy" className="size-full object-contain" />
        </span>
      ) : (
        <span className="grid size-10 shrink-0 place-items-center rounded-[4px] border border-line bg-surface-2 text-accent">
          <DataIcon name={fact.icon} size={18} />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug font-medium">{fact.title}</span>
        <span className="block truncate font-mono text-xs text-subtle">{fact.subtitle}</span>
      </span>
    </div>
  );
  return (
    <ChipCard pins={Boolean(fact.detail || fact.regions)} className="p-4">
      {head}
      {fact.detail && (
        <p className="mt-3 flex items-center gap-2 border-t border-line pt-3 font-mono text-[11px] text-muted">
          <span className="text-accent-2">▸</span>{fact.detail}
        </p>
      )}
      {fact.regions && (
        <ul className="mt-3 grid grid-cols-1 gap-2 border-t border-line pt-3 sm:grid-cols-2">
          {fact.regions.map(r => (
            <li key={r.code} className="flex min-w-0 items-start gap-2.5" title={r.name}>
              <span className="flex shrink-0 items-center gap-1.5 rounded-[3px] border border-accent/40 py-1 pr-1.5 pl-1">
                <Flag code={r.code} />
                <span className="font-mono text-[10px] font-semibold text-accent">{r.code}</span>
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] text-subtle">{r.name}</span>
                <span className="block text-[13px] leading-snug text-muted">{r.clients}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </ChipCard>
  );
}

export function About({ about, techStack, user }) {
  return (
    <Section id="About">
      <SectionHeading index={1} label={about.label} title={about.title} highlight={about.highlightedTitle} />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
        <div>
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={0.05 * i} as="p" className="mb-5 text-muted sm:text-[17px]">
              {paragraph}
            </Reveal>
          ))}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {about.facts.filter(fact => fact.side !== "right").map((fact, i) => (
              <Reveal key={fact.title} delay={0.05 * i} className={fact.detail || fact.regions ? "sm:col-span-2" : ""}>
                <Fact fact={fact} />
              </Reveal>
            ))}
          </div>
        </div>
        <div className="min-w-0 space-y-4">
        <Reveal delay={0.1}>
          <TerminalWindow title={`~/${user} — lsmod`}>
            <p><span className="text-accent-2">$</span> lsmod | grep skills</p>
            <div className="mt-2 grid grid-cols-[1fr_auto] gap-x-4 text-muted sm:grid-cols-[1fr_auto_1fr_auto]">
              <span className="text-subtle">Module</span>
              <span className="text-subtle">Status</span>
              <span className="hidden text-subtle sm:block">Module</span>
              <span className="hidden text-subtle sm:block">Status</span>
              {techStack.map(tech => (
                <div key={tech} className="contents">
                  <span className="truncate">{toModuleName(tech)}</span>
                  <span className="text-accent">ok</span>
                </div>
              ))}
            </div>
            <p className="mt-2"><span className="text-accent-2">$</span> <span className="inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" /></p>
          </TerminalWindow>
        </Reveal>
        {about.facts.filter(fact => fact.side === "right").map((fact, k) => (
          <Reveal key={fact.title} delay={0.15 + 0.05 * k}>
            <Fact fact={fact} />
          </Reveal>
        ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills({ section, skills }) {
  return (
    <Section id="Skills">
      <SectionHeading index={2} label={section.label} title={section.title} highlight={section.highlightedTitle} description={section.description} />
      <SkillStack skills={skills} />
    </Section>
  );
}

// The toolbox as a system stack: application on top, silicon at the bottom.
// A bus runs down the left edge with a node per layer and a pulse travelling
// up from silicon to cloud.
function SkillStack({ skills }) {
  const top = skills.length - 1;
  return (
    <div className="relative pl-7 sm:pl-10">
      <p className="mb-3 font-mono text-[11px] tracking-widest text-subtle uppercase">
        <span className="text-accent-2">▲</span> cloud / app
      </p>

      <div className="relative">
        {/* Bus line with a travelling pulse. */}
        <div aria-hidden="true" className="absolute top-0 bottom-0 -left-[17px] w-px bg-gradient-to-b from-accent-2/70 via-accent/50 to-accent/70 sm:-left-[25px]">
          <m.span
            className="absolute -left-[3px] size-[7px] rounded-full bg-accent shadow-[0_0_12px_var(--color-accent)]"
            initial={{ top: "100%" }}
            animate={{ top: "0%" }}
            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <div className="grid grid-cols-1 gap-3">
          {skills.map((skill, i) => {
            const chips = skill.items.flatMap(item => item.split(" · "));
            return (
              <Reveal key={skill.category} delay={0.05 * i}>
                <div className="group relative grid grid-cols-1 overflow-visible rounded-md border border-line bg-surface/80 transition-colors duration-300 hover:border-accent/50 md:grid-cols-[230px_minmax(0,1fr)] lg:grid-cols-[290px_minmax(0,1fr)]">
                  {/* Bus node and stub for this layer. */}
                  <span aria-hidden="true" className="absolute top-1/2 -left-[17px] h-px w-[17px] bg-accent/40 sm:-left-[25px] sm:w-[25px]" />
                  <span aria-hidden="true" className="absolute top-1/2 -left-[21px] size-[9px] -translate-y-1/2 rounded-[2px] border border-accent bg-bg transition-shadow duration-300 group-hover:bg-accent group-hover:shadow-[0_0_12px_var(--color-accent)] sm:-left-[29px]" />

                  <div className="flex min-w-0 items-center gap-4 border-b border-line p-4 md:border-r md:border-b-0 md:p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[4px] border border-line bg-surface-2 text-accent transition-shadow duration-300 group-hover:shadow-[0_0_24px_-4px_var(--color-accent)]">
                      <DataIcon name={skill.icon} size={20} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-subtle">
                        <span className="text-accent">L{top - i}</span> · {skill.layer}
                      </p>
                      <h3 className="font-semibold leading-tight">{skill.category}</h3>
                    </div>
                    <span className="ml-auto font-mono text-[11px] text-subtle md:hidden">{String(chips.length).padStart(2, "0")}</span>
                  </div>

                  <div className="flex min-w-0 items-center gap-3 p-4 md:px-5">
                    <ul className="flex min-w-0 flex-1 flex-wrap gap-2">
                      {chips.map(chip => (
                        <li
                          key={chip}
                          className="rounded-[4px] border border-line bg-surface-2 px-2.5 py-1 font-mono text-[12px] text-muted transition-colors hover:border-accent/60 hover:text-fg"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                    <span className="hidden shrink-0 self-start font-mono text-[11px] text-subtle md:block" title={`${chips.length} components`}>
                      {String(chips.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <p className="mt-3 font-mono text-[11px] tracking-widest text-subtle uppercase">
        <span className="text-accent">▼</span> silicon
      </p>
    </div>
  );
}

// Every photo of an item: the main `image` first, then its `gallery`. Each is
// { src, caption, alt, illustration }.
const photosOf = item => [
  ...(item.image ? [{ src: item.image, caption: item.imageCaption || item.title, alt: item.imageAlt || item.title, illustration: item.illustration }] : []),
  ...(item.gallery ?? []).map(photo => ({ ...photo, alt: photo.alt || photo.caption })),
];

// Visible label on any image that isn't a real photo (see `illustration` in portfolioData.js).
function IllustrationTag({ small = false, className = "" }) {
  return (
    <span className={`pointer-events-none absolute rounded-[3px] bg-black/75 font-mono text-white ${small ? "bottom-0.5 left-0.5 px-1 text-[8px] leading-[13px]" : "bottom-2.5 left-2.5 px-1.5 py-0.5 text-[10px] tracking-wide"} ${className}`}>
      Illustration
    </span>
  );
}

// Full-screen viewer for a set of photos, with captions, prev/next and keyboard control.
function Lightbox({ gallery, onClose, onMove }) {
  const count = gallery?.photos.length ?? 0;
  useEffect(() => {
    if (!gallery) return;
    const onKey = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && count > 1) onMove(1);
      if (e.key === "ArrowLeft" && count > 1) onMove(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gallery, count, onClose, onMove]);

  const photo = gallery?.photos[gallery.index];
  return (
    <AnimatePresence>
      {gallery && (
        <m.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={photo.illustration ? `${photo.caption} (illustration)` : photo.caption}
          className="fixed inset-0 z-[100] flex cursor-zoom-out flex-col items-center justify-center gap-4 bg-black/85 p-4 backdrop-blur-md sm:p-10"
        >
          <m.img
            key={photo.src}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            src={photo.src}
            alt={photo.alt || photo.caption}
            className="max-h-[78vh] max-w-full min-h-0 rounded-md border border-white/10 object-contain shadow-2xl"
          />
          <p className="max-w-2xl text-center font-mono text-xs text-white/80">
            {count > 1 && <span className="text-accent">[{gallery.index + 1}/{count}] </span>}
            {photo.illustration && <span className="mr-1.5 rounded-[3px] border border-white/40 px-1.5 py-px text-white">Illustration</span>}
            {photo.caption}
          </p>
          {count > 1 && (
            <>
              <button onClick={e => { e.stopPropagation(); onMove(-1); }} aria-label="Previous photo" className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-[4px] bg-white/10 text-white hover:bg-white/20 sm:left-6">
                <ChevronLeft size={20} />
              </button>
              <button onClick={e => { e.stopPropagation(); onMove(1); }} aria-label="Next photo" className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-[4px] bg-white/10 text-white hover:bg-white/20 sm:right-6">
                <ChevronRight size={20} />
              </button>
            </>
          )}
          <button onClick={onClose} aria-label="Close preview" className="absolute top-5 right-5 grid size-10 place-items-center rounded-[4px] bg-white/10 text-white hover:bg-white/20">
            <X size={18} />
          </button>
        </m.div>
      )}
    </AnimatePresence>
  );
}

// Lightbox state: open(photos, index), move(+1/-1), close().
function useGallery() {
  const [gallery, setGallery] = useState(null);
  const open = (photos, index = 0) => setGallery({ photos, index });
  const close = () => setGallery(null);
  const move = step => setGallery(g => g && { ...g, index: (g.index + step + g.photos.length) % g.photos.length });
  return { gallery, open, close, move };
}

// Row of small photo thumbnails under a card image.
function Thumbs({ photos, onOpen, className = "" }) {
  if (photos.length < 2) return null;
  return (
    <div className={`flex gap-2 overflow-x-auto border-t border-line bg-surface-2/60 px-3 py-2.5 ${className}`}>
      {photos.map((photo, i) => (
        <button
          key={photo.src}
          onClick={() => onOpen(i)}
          aria-label={`View ${photo.illustration ? "illustration" : "photo"}: ${photo.caption}`}
          className="relative h-14 w-20 shrink-0 cursor-zoom-in overflow-hidden rounded-[4px] border border-line transition-colors hover:border-accent/70 sm:h-16 sm:w-24"
        >
          <Picture src={photo.src} sizes="120px" loading="lazy" className="size-full object-cover" />
          {photo.illustration && <IllustrationTag small />}
        </button>
      ))}
    </div>
  );
}

// Zig-zag bento on large screens: wide/narrow, narrow/wide, wide/narrow.
const isWide = i => i % 6 === 0 || i % 6 === 3 || i % 6 === 4;

// Grid classes for project i of count. A last card left alone on its row
// spans the full width (lg) or both columns (md), so the grid never has a gap.
function cardLayout(i, count) {
  const last = i === count - 1;
  // The zig-zag fills rows of 3 exactly, so a row starts at every i % 3 === 0.
  const alone = last && i % 3 === 0;
  const md = last && count % 2 === 1 ? "md:col-span-2" : "";
  if (alone) return { span: `${md} lg:col-span-3`, aspect: "lg:aspect-[16/4]" };
  if (isWide(i)) return { span: `${md} lg:col-span-2`, aspect: "lg:aspect-[16/7]" };
  return { span: md, aspect: "" };
}

// Columns for the "also built" grid so its rows come out full: 4 cards make a
// 2×2 grid, then a single row from xl; multiples of 3 use 3 columns.
const alsoBuiltCols = n => (n % 4 === 0 && n % 3 !== 0 ? "xl:grid-cols-4" : "lg:grid-cols-3");

export function Projects({ section, projects, otherProjects }) {
  const { gallery, open, close, move } = useGallery();
  return (
    <Section id="Projects">
      <SectionHeading index={3} label={section.label} title={section.title} highlight={section.highlightedTitle} description={section.description} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const photos = photosOf(project);
          const layout = cardLayout(i, projects.length);
          return (
          <Reveal key={project.title} delay={0.05 * (i % 3)} className={`h-full ${layout.span}`}>
            <ChipCard pins={false} className="overflow-hidden" innerClassName="flex flex-col">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5 font-mono text-[11px] text-subtle">
                <span className="flex items-center gap-2">
                  <DataIcon name={project.icon} size={13} className="text-accent" />
                  PRJ-{pad(i + 1)} · REV A
                </span>
                {project.featured && <span className="text-accent">★ featured</span>}
              </div>
              {project.image ? (
                <button
                  onClick={() => open(photos)}
                  className={`relative block w-full flex-1 cursor-zoom-in overflow-hidden bg-surface-2 ${project.imageAspect || `aspect-[16/10] ${layout.aspect}`}`}
                  aria-label={`Enlarge image of ${project.title}`}
                >
                  <Picture src={project.image} sizes="(min-width: 1024px) 60vw, 100vw" alt={photos[0].alt} loading="lazy" className={`size-full transition-transform duration-700 ease-out group-hover:scale-105 ${project.imageFit === "contain" ? "bg-white object-contain p-4" : "object-cover"}`} />
                  <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 opacity-30" />
                  {project.illustration && <IllustrationTag />}
                  <span className="absolute right-3 bottom-3 grid size-8 place-items-center rounded-[4px] bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                    <Maximize2 size={14} />
                  </span>
                  {photos.length > 1 && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
                      <Images size={12} /> {photos.length} photos
                    </span>
                  )}
                </button>
              ) : project.pipeline ? (
                <PipelineDiagram project={project} className={`flex-1 aspect-[16/10] ${layout.aspect}`} />
              ) : (
                <SchematicBanner project={project} className={`flex-1 aspect-[16/10] ${layout.aspect}`} />
              )}
              <Thumbs photos={photos} onOpen={index => open(photos, index)} />
              <div className="flex flex-col border-t border-line p-5 sm:p-6">
                {(project.award || project.video) && (
                  <div className="mb-3 flex flex-wrap gap-2">
                    {project.award && (() => {
                      const cls = "inline-flex w-fit items-center gap-1.5 rounded-[3px] border border-yellow-500/30 bg-yellow-500/10 px-2 py-0.5 font-mono text-[11px] text-yellow-800 dark:text-yellow-300";
                      const body = <><DataIcon name="trophy" size={12} /> {project.award}</>;
                      return project.awardUrl ? (
                        <a href={project.awardUrl} target="_blank" rel="noreferrer" className={`${cls} transition-colors hover:border-yellow-500/60`}>
                          {body} <ArrowUpRight size={11} />
                        </a>
                      ) : <p className={cls}>{body}</p>;
                    })()}
                    {project.video && (
                      <a href={project.video.href} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-1.5 rounded-[3px] border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg transition-colors hover:border-accent/60">
                        <Play size={11} className="shrink-0 fill-current text-accent" /> {project.video.label} <ArrowUpRight size={11} className="shrink-0" />
                      </a>
                    )}
                  </div>
                )}
                <p className="mb-2 font-mono text-xs text-accent">{project.subtitle}</p>
                <h3 className="text-xl font-semibold">{project.title}</h3>
                <p className="mt-2.5 mb-5 text-[15px] text-muted">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            </ChipCard>
          </Reveal>
          );
        })}
      </div>

      {otherProjects?.length > 0 && (
        <>
          <Reveal as="p" className="mt-14 mb-5 font-mono text-xs tracking-widest text-subtle uppercase">// also built</Reveal>
          <div className={`grid gap-4 sm:grid-cols-2 ${alsoBuiltCols(otherProjects.length)}`}>
            {otherProjects.map((project, i) => (
              <Reveal key={project.title} delay={0.04 * i} className="h-full">
                <ChipCard className="p-5">
                  {project.image && (
                    <button
                      onClick={() => open(photosOf(project))}
                      aria-label={`View photos of ${project.title}`}
                      className="relative -mx-5 -mt-5 mb-4 block aspect-[16/9] w-[calc(100%+2.5rem)] cursor-zoom-in overflow-hidden border-b border-line bg-surface-2"
                    >
                      {/* Whole photo over a blurred copy of itself, so portrait shots aren't cropped. */}
                      <Picture src={project.image} sizes="400px" aria-hidden="true" loading="lazy" className="absolute inset-0 size-full scale-110 object-cover opacity-40 blur-xl" />
                      <Picture src={project.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" alt={project.imageAlt || project.title} loading="lazy" className="relative size-full object-contain transition-transform duration-700 group-hover:scale-105" />
                      {project.illustration && <IllustrationTag />}
                      {photosOf(project).length > 1 && (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-[4px] bg-black/80 px-2 py-1 font-mono text-[11px] text-white">
                          <Images size={12} /> {photosOf(project).length} photos
                        </span>
                      )}
                    </button>
                  )}
                  <div className="mb-3 flex items-center gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-[4px] border border-line bg-surface-2 text-accent">
                      <DataIcon name={project.icon} size={17} />
                    </span>
                    <h3 className="font-semibold">{project.title}</h3>
                  </div>
                  <p className="mb-4 text-sm text-muted">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                  </div>
                </ChipCard>
              </Reveal>
            ))}
          </div>
        </>
      )}
      <Lightbox gallery={gallery} onClose={close} onMove={move} />
    </Section>
  );
}

// Stand-in banner for projects without a photo: the project icon drawn as an
// IC package on a dotted board, labelled with its subtitle.
// Block diagram for a project without a photo: stages left to right, with an
// optional side branch below one stage. Scales with the card (SVG viewBox).
function PipelineDiagram({ project, className = "" }) {
  const { stages, branch } = project.pipeline;
  const W = 72, GAP = 16, X0 = 12, Y = 58, H = 50;
  const x = i => X0 + i * (W + GAP);
  const label = `Block diagram: ${stages.map(s => s.join(" ").replace(" / ", "/")).join(" → ")}${branch ? `, with ${branch.label} (${branch.detail}) branching off the ${stages[branch.from][0]}` : ""}`;
  const bx = branch && x(branch.from) + W / 2;
  return (
    <div className={`bg-dots relative w-full overflow-hidden bg-surface-2 ${className}`}>
      <svg role="img" aria-label={label} viewBox="0 0 360 225" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="pipe-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--color-accent)" />
          </marker>
        </defs>
        <text x={X0} y="30" className="font-mono" fontSize="9" fill="var(--color-subtle)">{project.subtitle}</text>
        {stages.slice(1).map((_, i) => (
          <line key={i} x1={x(i) + W} y1={Y + H / 2} x2={x(i + 1) - 1} y2={Y + H / 2} stroke="var(--color-accent)" strokeWidth="1.5" markerEnd="url(#pipe-arrow)" />
        ))}
        {stages.map(([name, detail], i) => (
          <g key={name}>
            <rect x={x(i)} y={Y} width={W} height={H} rx="3" fill="var(--color-surface)" stroke={i === 0 ? "var(--color-accent)" : "var(--color-line)"} strokeWidth="1.5" />
            <text x={x(i) + W / 2} y={Y + 22} textAnchor="middle" className="font-mono" fontSize="11" fontWeight="600" fill="var(--color-fg)">{name}</text>
            <text x={x(i) + W / 2} y={Y + 37} textAnchor="middle" className="font-mono" fontSize="9.5" fill="var(--color-muted)">{detail}</text>
          </g>
        ))}
        {branch && (
          <g>
            <path d={`M${bx} ${Y + H} V${Y + H + 52} H${x(branch.from + 1) + 6}`} fill="none" stroke="var(--color-accent-2)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#pipe-arrow)" />
            <circle cx={bx} cy={Y + H} r="2.5" fill="var(--color-accent-2)" />
            <rect x={x(branch.from + 1) + 8} y={Y + H + 30} width={x(stages.length - 1) + W - x(branch.from + 1) - 8} height="44" rx="3" fill="var(--color-surface)" stroke="var(--color-accent-2)" strokeWidth="1.5" />
            <text x={x(branch.from + 1) + 20} y={Y + H + 49} className="font-mono" fontSize="11" fontWeight="600" fill="var(--color-fg)">{branch.label}</text>
            <text x={x(branch.from + 1) + 20} y={Y + H + 63} className="font-mono" fontSize="9.5" fill="var(--color-muted)">{branch.detail}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

function SchematicBanner({ project, className = "" }) {
  return (
    <div aria-hidden="true" className={`bg-dots relative grid w-full place-items-center overflow-hidden bg-surface-2 ${className}`}>
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-accent/25 to-transparent" />
      <div className="ic relative grid size-28 place-items-center rounded-md border border-accent/50 bg-surface text-accent shadow-[0_0_40px_-10px_var(--color-accent)] transition-transform duration-500 group-hover:scale-105 sm:size-32">
        <DataIcon name={project.icon} size={44} strokeWidth={1.5} />
        <span className="absolute top-2 left-2 size-1.5 rounded-full bg-accent/70" />
      </div>
      <p className="absolute bottom-3 left-4 font-mono text-[11px] text-subtle">{project.subtitle}</p>
    </div>
  );
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "Jul 2024" -> months since year 0; "Present" -> the current month.
const toMonthIndex = text => {
  if (/present/i.test(text)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [month, year] = text.trim().split(/\s+/);
  return Number(year) * 12 + MONTHS.indexOf(month);
};

// "Jul 2024 – Present" -> [start, end] month indexes.
const periodRange = period => period.split(/\s+[–-]\s+/).map(toMonthIndex);

// Inclusive month count formatted like LinkedIn: "2 yrs 6 mos", "4 mos".
const formatDuration = (start, end) => {
  const months = end - start + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return [
    years && `${years} yr${years > 1 ? "s" : ""}`,
    rest && `${rest} mo${rest > 1 ? "s" : ""}`,
  ].filter(Boolean).join(" ");
};

const roleDuration = role => formatDuration(...periodRange(role.period));

const companyDuration = job => {
  const ranges = job.roles.map(role => periodRange(role.period));
  return formatDuration(Math.min(...ranges.map(r => r[0])), Math.max(...ranges.map(r => r[1])));
};

// Bullet list rendered like the added lines of a diff. `limit` shows only
// the first few lines (the rest appear when the chip is expanded).
function Diff({ points, limit = Infinity }) {
  return (
    <ul className="mt-2.5 space-y-1.5 text-[15px]">
      {points.slice(0, limit).map(point => (
        <li key={point} className="flex gap-2.5 text-muted">
          <span className="font-mono text-accent">+</span>
          {point}
        </li>
      ))}
    </ul>
  );
}

const COLLAPSED_LINES = 3;

// "Binate Solutions Ltd." -> "BSL"; with the start year it forms a part number.
const partNumber = job => {
  const words = job.company.replace(/[^A-Za-z ]/g, "").split(/\s+/).filter(Boolean);
  const initials = (words.length > 1 ? words.map(w => w[0]).join("") : words[0]).toUpperCase().slice(0, 3);
  const start = Math.min(...job.roles.map(role => periodRange(role.period)[0]));
  return `${initials}-${Math.floor(start / 12)}`;
};

// Overall span of a company: first role's start to the latest role's end.
const companyPeriod = job => {
  const parts = job.roles.map(role => role.period.split(/\s+[–-]\s+/));
  return `${parts[parts.length - 1][0]} – ${parts[0][1]}`;
};

// One employer as an IC package: a notched header with the logo as the die,
// refdes and part number, roles in the body and a silkscreen footer.
function JobChip({ job, refdes, current }) {
  const [open, setOpen] = useState(false);
  const lists = job.roles.flatMap(role => [role.points ?? [], ...(role.groups ?? []).map(g => g.points)]);
  const hidden = lists.reduce((sum, list) => sum + Math.max(0, list.length - COLLAPSED_LINES), 0);
  const limit = open ? Infinity : COLLAPSED_LINES;
  const part = partNumber(job);

  return (
    <ChipCard className="mt-3 overflow-hidden" innerClassName="flex flex-col">
      <div className="relative flex flex-wrap items-center gap-4 border-b border-line bg-surface-2/60 py-4 pr-5 pl-7 sm:pl-8">
        {/* Package notch and pin-1 dot. */}
        <span aria-hidden="true" className="absolute top-1/2 -left-px h-7 w-3.5 -translate-y-1/2 rounded-r-full border border-l-0 border-line bg-bg" />
        <span aria-hidden="true" className={`absolute top-3 left-3 size-1.5 rounded-full ${current ? "bg-accent shadow-[0_0_8px_var(--color-accent)]" : "bg-subtle/60"}`} />
        <div className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-[4px] border border-line bg-white p-1 font-mono text-sm font-semibold text-neutral-700 shadow-[0_0_0_3px_var(--color-surface),0_0_0_4px_var(--color-line)]">
          {job.logo ? <img src={job.logo} alt={`${job.company} logo`} loading="lazy" className="size-full object-contain" /> : job.company.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] tracking-wider text-subtle">
            <span className="text-accent">{refdes}</span> · {part}
          </p>
          <h3 className="text-lg leading-tight font-semibold">{job.company}</h3>
          <p className="font-mono text-xs text-subtle">{job.location}</p>
        </div>
        <div className="flex basis-full flex-wrap items-center gap-2 font-mono text-[11px] sm:basis-auto sm:flex-col sm:items-end sm:gap-1">
          <span className="text-muted">{companyPeriod(job)}</span>
          <span suppressHydrationWarning className="rounded-[3px] border border-accent/40 px-1.5 py-px text-accent">{companyDuration(job)}</span>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {job.roles.map(role => (
          <div key={role.title} className={job.roles.length > 1 ? "relative border-l border-line pl-4" : ""}>
            {job.roles.length > 1 && <span aria-hidden="true" className="absolute top-1.5 -left-[4px] size-[7px] rounded-[1px] border border-accent/70 bg-bg" />}
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <p className="font-medium">
                {role.title}
                {role.current && <span className="ml-2 rounded-[3px] bg-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-accent uppercase">active</span>}
              </p>
              <p suppressHydrationWarning className="font-mono text-xs text-subtle">{role.period} · {roleDuration(role)}</p>
            </div>
            {role.summary && <p className="mt-2 text-[15px] text-muted italic">{role.summary}</p>}
            {role.points?.length > 0 && <Diff points={role.points} limit={limit} />}
            {role.groups?.map(group => (
              <div key={group.label} className="mt-4">
                <p className="font-mono text-xs text-accent-2">// {group.label}</p>
                <Diff points={group.points} limit={limit} />
              </div>
            ))}
          </div>
        ))}
        {hidden > 0 && (
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className="action-btn"
          >
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            {open ? "collapse" : <>git show · see more <span className="count">+{hidden} {hidden === 1 ? "line" : "lines"}</span></>}
          </button>
        )}
      </div>

      <div aria-hidden="true" className="mt-auto flex items-center justify-between gap-3 border-t border-dashed border-line px-5 py-2 font-mono text-[10px] tracking-wider text-subtle sm:px-6">
        <span className="truncate">{part} · {job.roles.length} role{job.roles.length > 1 ? "s" : ""}</span>
        <span className="shrink-0">{current ? "● POWERED" : "○ ARCHIVED"}</span>
      </div>
    </ChipCard>
  );
}

export function Experience({ experience, user }) {
  return (
    <Section id="Experience">
      <SectionHeading index={4} label="Career" title="Commit history of" highlight="my career." description={`git log --graph --author=${user}`} />
      <ol className="relative">
        {experience.map((job, i) => {
          const first = i === 0;
          const last = i === experience.length - 1;
          return (
            <Reveal as="li" key={job.company} delay={0.04 * i} className="relative grid grid-cols-[22px_minmax(0,1fr)] gap-x-4 pb-10 last:pb-0 sm:grid-cols-[30px_minmax(0,1fr)] sm:gap-x-6">
              {/* The graph is a copper trace with a via per commit. */}
              <div className="relative flex justify-center">
                {!last && <span className="absolute top-3 -bottom-10 w-[3px] rounded-full bg-line" />}
                {first && <span className="absolute top-3 -bottom-10 w-[3px] overflow-hidden rounded-full"><span className="trace-drop absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent to-transparent" /></span>}
                <span className={`relative mt-1 grid size-4 place-items-center rounded-full border-2 ${first ? "border-accent bg-bg shadow-[0_0_14px_var(--color-accent)]" : "border-accent/60 bg-bg"}`}>
                  <span className={`size-1.5 rounded-full ${first ? "bg-accent" : "bg-accent/50"}`} />
                </span>
              </div>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[13px]">
                  <span className="text-amber-800 dark:text-yellow-400">commit {shortHash(job.company)}</span>
                  {first && (
                    <span className="text-subtle">
                      (<span className="text-accent-2">HEAD</span> -&gt; <span className="text-accent">current</span>)
                    </span>
                  )}
                </p>
                <div><JobChip job={job} refdes={`U${i + 1}`} current={job.roles.some(role => role.current)} /></div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

// A certification as a display module: the certificate scan fills a bezelled
// screen (large and uncropped, click to enlarge), a ribbon cable runs to the
// board, and the details are printed on the board like silkscreen.
function CertDisplay({ cert: c, slot, onOpen }) {
  return (
    <div className="group relative flex h-full min-w-0 flex-col rounded-md border border-line bg-surface p-3 transition-colors duration-300 hover:border-accent/60 sm:p-4">
      {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map(pos => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} size-2 rounded-full border border-line bg-bg`} />
      ))}
      <div className="mb-2.5 flex items-center justify-between gap-3 px-3 font-mono text-[10px] tracking-wider text-subtle">
        <span className="truncate"><span className="text-accent">LCD{slot + 1}</span> · {c.issuer?.toUpperCase()}</span>
        <span className={`shrink-0 ${c.expired ? "text-subtle" : "text-accent"}`}>{c.expired ? "○ EXPIRED" : "● VALID"}</span>
      </div>

      {/* Bezel and screen. */}
      <div className="rounded-[6px] border border-line bg-neutral-900 p-2 shadow-[inset_0_0_12px_rgba(0,0,0,0.6)] dark:bg-black">
        {c.image ? (
          <button
            onClick={onOpen}
            aria-label={`View certificate: ${c.name}`}
            className="relative block aspect-[1.414] w-full cursor-zoom-in overflow-hidden rounded-[3px] bg-white"
          >
            <Picture src={c.image} sizes="(min-width: 1024px) 50vw, 100vw" alt={`${c.name} certificate`} loading="lazy" className="size-full object-contain transition-transform duration-500 group-hover:scale-[1.02]" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
            <span aria-hidden="true" className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-[3px] bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
              <Maximize2 size={14} />
            </span>
          </button>
        ) : (
          <span className="grid aspect-[1.414] w-full place-items-center rounded-[3px] bg-surface-2 text-accent-2">
            <BadgeCheck size={36} />
          </span>
        )}
      </div>

      {/* Ribbon cable. */}
      <span aria-hidden="true" className="mx-auto block h-3 w-1/3 border-x border-b border-line bg-[repeating-linear-gradient(90deg,var(--color-line)_0_1px,transparent_1px_5px)]" />

      <div className="flex min-w-0 flex-1 flex-col px-1 pt-3">
        <p className="font-medium leading-snug">{c.name}</p>
        <p className="mt-1 font-mono text-[11px] text-subtle">
          {c.issuer} · {c.expired ? `${c.issued} – ${c.expired}` : `issued ${c.issued}`}
        </p>
        <div className="mt-auto flex min-w-0 items-center gap-3 pt-3 font-mono text-[11px]">
          <span className="min-w-0 flex-1 truncate text-subtle">{c.credentialId && <>id <span className="text-muted">{c.credentialId}</span></>}</span>
          {c.url && (
            <a href={c.url} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-1 rounded-[3px] border border-accent/50 px-2 py-1 text-accent transition-colors hover:bg-accent hover:text-on-accent">
              verify <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function Achievements({ achievements, certifications }) {
  const { gallery, open, close, move } = useGallery();
  return (
    <Section id="Achievements">
      <SectionHeading index={5} label="Recognition" title="Awards &" highlight="credentials." />
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={0.05 * i} className="h-full">
            <ChipCard className="p-5" innerClassName="flex items-center gap-4">
              {a.image ? (
                <button
                  onClick={() => open(photosOf(a))}
                  aria-label={`View photo: ${a.title}`}
                  className="relative size-16 shrink-0 cursor-zoom-in overflow-hidden rounded-[4px] border border-accent/50 shadow-[0_0_18px_-6px_var(--color-accent)] transition-transform hover:scale-105"
                >
                  <Picture src={a.image} sizes="160px" alt={a.imageAlt || a.title} loading="lazy" className="size-full object-cover" />
                  {a.illustration && <IllustrationTag small />}
                  {photosOf(a).length > 1 && (
                    <span className="absolute right-0.5 bottom-0.5 rounded-[3px] bg-black/80 px-1 font-mono text-[9px] text-white">+{photosOf(a).length - 1}</span>
                  )}
                </button>
              ) : (
                <span className="grid size-12 shrink-0 place-items-center rounded-[4px] border border-line bg-surface-2 text-accent">
                  <DataIcon name={a.icon} size={22} />
                </span>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-muted">{a.subtitle}</p>
                {a.link && (
                  <a href={a.link.href} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline">
                    {a.link.video ? <Play size={11} className="fill-current" /> : null}
                    {a.link.label} <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
              <span title="verified" className="size-2 shrink-0 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
            </ChipCard>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <p className="mb-4 font-mono text-xs tracking-widest text-subtle uppercase">// certifications</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {certifications.map((c, i) => (
            <CertDisplay key={c.name} cert={c} slot={i} onOpen={() => open([{ src: c.image, caption: c.name }])} />
          ))}
        </div>
      </Reveal>
      <Lightbox gallery={gallery} onClose={close} onMove={move} />
    </Section>
  );
}

function PublicationCard({ paper, number }) {
  const [open, setOpen] = useState(false);
  return (
    <ChipCard className="p-6 sm:p-8">
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-subtle">
        <span className="text-accent">[{number}]</span>
        <span className="rounded-[4px] border border-accent/40 px-1.5 py-0.5 text-[11px] tracking-wider text-accent uppercase">{paper.publisher}</span>
        <span>{paper.type}</span>
        <span>·</span>
        <span className="text-accent-2">{paper.venue}</span>
        <span>·</span>
        <span>{paper.date}</span>
      </p>
      <h3 className="mt-4 text-xl leading-snug font-semibold text-balance sm:text-2xl">{paper.title}</h3>

      {paper.keyFinding && (
        <p className="mt-5 border-l-2 border-accent pl-4 text-[15px] text-fg">
          <span className="mb-1 block font-mono text-[11px] tracking-widest text-accent uppercase">// key finding</span>
          {paper.keyFinding}
        </p>
      )}

      {paper.abstract && (
        <div className="mt-5">
          <button
            type="button"
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            className="action-btn"
          >
            <ChevronDown size={14} className={`transition-transform ${open ? "rotate-180" : ""}`} />
            {open ? "hide abstract" : <>cat abstract.txt <span className="count">read abstract</span></>}
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <m.p
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden text-sm leading-relaxed text-muted"
              >
                <span className="block pt-3">{paper.abstract}</span>
              </m.p>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {paper.keywords?.map(k => (
            <span key={k} className="rounded-[4px] border border-line bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted">{k}</span>
          ))}
        </div>
        {paper.url && (
          <a
            href={paper.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-accent/50 px-3.5 py-2 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-on-accent"
          >
            read on IEEE Xplore <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </ChipCard>
  );
}

export function Publications({ section, publications, profiles }) {
  return (
    <Section id="Publications">
      <SectionHeading index={7} label={section.label} title={section.title} highlight={section.highlightedTitle} description={section.description} />
      <div className="grid grid-cols-1 gap-5">
        {publications.map((paper, i) => (
          <Reveal key={paper.title} delay={0.05 * i}>
            <PublicationCard paper={paper} number={i + 1} />
          </Reveal>
        ))}
      </div>
      {profiles?.length > 0 && (
        <Reveal className="mt-10">
          <p className="mb-5 font-mono text-xs tracking-widest text-subtle uppercase">// researcher ids</p>
          <div className="grid grid-cols-1 gap-x-6 gap-y-8 px-3 sm:grid-cols-3">
            {profiles.map((r, i) => <ResearchChip key={r.name} profile={r} refdes={`U${i + 1}`} />)}
          </div>
        </Reveal>
      )}
    </Section>
  );
}

// Short marking printed on each researcher-ID chip.
const CHIP_MARK = { ORCID: "iD", "Google Scholar": "GS", "Web of Science": "WoS", ResearchGate: "RG" };

// A researcher ID as a DIP IC: pins along both long edges, a notch and pin-1
// dot, the service as the part marking and the ID as the laser-etched lot code.
function ResearchChip({ profile, refdes }) {
  const pins = Array.from({ length: 7 });
  const Row = ({ side }) => (
    <span aria-hidden="true" className={`absolute inset-x-5 flex justify-between ${side === "top" ? "-top-[7px]" : "-bottom-[7px]"}`}>
      {pins.map((_, i) => (
        <span key={i} className="h-[7px] w-[7px] rounded-[1px] bg-line transition-colors duration-300 group-hover:bg-accent/80" />
      ))}
    </span>
  );
  return (
    <a href={profile.href} target="_blank" rel="noreferrer" aria-label={`${profile.name}: ${profile.id}`} className="group relative block min-w-0">
      <span className="absolute -top-6 left-0 font-mono text-[10px] tracking-wider text-subtle">{refdes}</span>
      <span className="relative block rounded-[5px] border border-line bg-surface-2 px-5 py-4 shadow-[inset_0_1px_0_color-mix(in_oklab,var(--color-fg)_6%,transparent)] transition-[border-color,box-shadow,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:shadow-[0_0_28px_-10px_var(--color-accent)]">
        <Row side="top" />
        <Row side="bottom" />
        {/* Package notch and pin-1 marker. */}
        <span aria-hidden="true" className="absolute top-1/2 -left-px h-5 w-2.5 -translate-y-1/2 rounded-r-full border border-l-0 border-line bg-bg" />
        <span aria-hidden="true" className="absolute bottom-2.5 left-4 size-1.5 rounded-full bg-subtle/60" />
        <span className="flex min-w-0 items-center gap-4 pl-2">
          <span className="font-mono text-2xl font-bold tracking-tight text-accent [text-shadow:0_0_14px_color-mix(in_oklab,var(--color-accent)_45%,transparent)]">
            {CHIP_MARK[profile.name] ?? profile.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 border-l border-line pl-4">
            <span className="block text-sm font-medium">{profile.name}</span>
            <span className="block truncate font-mono text-xs tracking-wide text-muted">{profile.id}</span>
          </span>
          <ArrowUpRight size={15} className="shrink-0 text-subtle transition-colors group-hover:text-accent" />
        </span>
      </span>
    </a>
  );
}

const GALLERY_TABS = [
  { id: "all", label: "all" },
  { id: "projects", label: "projects" },
  { id: "awards", label: "awards" },
  { id: "certs", label: "certificates" },
];
const GALLERY_PREVIEW = 6;

// One photo drawn as a small camera-module board: mounting holes, silkscreen
// label, the image as the sensor window and gold-finger contacts on the edge.
function FrameBoard({ item, index, onOpen }) {
  const contain = item.fit === "contain";
  return (
    <button
      onClick={onOpen}
      aria-label={`View ${item.illustration ? "illustration" : "photo"}: ${item.caption}`}
      className="group relative flex h-full min-w-0 cursor-zoom-in flex-col rounded-md border border-line bg-surface p-2.5 pb-0 text-left transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/60"
    >
      {["top-2 left-2", "top-2 right-2"].map(pos => (
        <span key={pos} aria-hidden="true" className={`absolute ${pos} size-2 rounded-full border border-line bg-bg`} />
      ))}
      <span aria-hidden="true" className="mb-2 flex items-center justify-between px-4 font-mono text-[10px] tracking-wider text-subtle">
        <span><span className="text-accent">CAM{String(index + 1).padStart(2, "0")}</span> · {item.category}</span>
        <span>/dev/video{index}</span>
      </span>
      <span className={`relative block aspect-[4/3] overflow-hidden rounded-[3px] border border-line ${contain ? "bg-white" : "bg-surface-2"}`}>
        <Picture
          src={item.src}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={item.alt || item.caption}
          loading="lazy"
          className={`size-full transition-transform duration-500 group-hover:scale-[1.04] ${contain ? "object-contain p-2" : "object-cover"}`}
        />
        <span aria-hidden="true" className="hud pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span aria-hidden="true" className="absolute top-2 right-2 grid size-7 place-items-center rounded-[3px] bg-black/70 text-white opacity-0 transition-opacity group-hover:opacity-100">
          <Maximize2 size={13} />
        </span>
        {item.illustration && <IllustrationTag />}
      </span>
      <span className="block min-w-0 flex-1 px-1 pt-2.5 pb-3">
        <span className="block truncate text-sm font-medium">{item.source}</span>
        {item.caption !== item.source && <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{item.caption}</span>}
      </span>
      <span aria-hidden="true" className="mx-auto block h-2 w-2/5 rounded-t-[2px] bg-[repeating-linear-gradient(90deg,var(--color-accent-2)_0_3px,transparent_3px_7px)] opacity-50 transition-opacity group-hover:opacity-90" />
    </button>
  );
}

// Every photo on the site in one place, filterable by segment. Each src appears
// once: an award photo reused in a project's gallery counts as an award. Only
// GALLERY_PREVIEW photos show until "load more" is pressed.
export function Gallery({ projects, otherProjects, achievements, certifications }) {
  const [tab, setTab] = useState("all");
  // Only animate the grid when the visitor switches tabs, so the first render
  // (and the prerendered HTML) shows the photos at full opacity.
  const [switched, setSwitched] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const { gallery, open, close, move } = useGallery();

  const items = useMemo(() => {
    const seen = new Map();
    const add = (photos, category, source, fit) =>
      photos.forEach((p, i) => { if (!seen.has(p.src)) seen.set(p.src, { ...p, category, source, fit: i === 0 ? fit : undefined }); });
    achievements.forEach(a => add(photosOf(a), "awards", a.title));
    certifications.forEach(c => c.image && add([{ src: c.image, caption: `${c.name} — ${c.issuer}`, alt: `${c.name} certificate issued by ${c.issuer}` }], "certs", c.name, "contain"));
    [...projects, ...otherProjects].forEach(p => add(photosOf(p), "projects", p.title, p.imageFit));
    const order = GALLERY_TABS.map(t => t.id);
    return [...seen.values()].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category));
  }, [projects, otherProjects, achievements, certifications]);

  const shown = tab === "all" ? items : items.filter(item => item.category === tab);
  const visible = expanded ? shown : shown.slice(0, GALLERY_PREVIEW);
  const rest = shown.length - GALLERY_PREVIEW;
  const count = id => (id === "all" ? items.length : items.filter(item => item.category === id).length);

  const pick = id => { setTab(id); setExpanded(false); setSwitched(true); };
  const collapse = () => {
    setExpanded(false);
    document.getElementById("Gallery")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <Section id="Gallery">
      <SectionHeading index={6} label="Gallery" title="From the" highlight="bench." description="v4l2-ctl --list-devices --sort=segment" />

      <Reveal className="mb-8 flex flex-wrap items-center gap-3">
        <span className="font-mono text-[11px] tracking-wider text-subtle">MUX_SEL</span>
        <div role="tablist" aria-label="Gallery segments" className="inline-flex max-w-full flex-wrap gap-1 rounded-md border border-line bg-surface p-1 font-mono text-xs">
          {GALLERY_TABS.map(t => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => pick(t.id)}
              className={`relative rounded-[4px] px-3 py-1.5 transition-colors ${tab === t.id ? "text-on-accent" : "text-muted hover:text-fg"}`}
            >
              {tab === t.id && <m.span layoutId="gallery-tab" className="absolute inset-0 rounded-[4px] bg-accent" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
              <span className="relative">{t.label} <span className={tab === t.id ? "" : "text-subtle"}>{String(count(t.id)).padStart(2, "0")}</span></span>
            </button>
          ))}
        </div>
      </Reveal>

      <m.div key={tab} initial={switched ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <FrameBoard key={item.src} item={item} index={items.indexOf(item)} onOpen={() => open(shown, i)} />
        ))}
      </m.div>

      {rest > 0 && (
        <div className="mt-8 flex items-center gap-4">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-line" />
          <button
            type="button"
            onClick={expanded ? collapse : () => setExpanded(true)}
            aria-expanded={expanded}
            className="action-btn px-5 py-2.5 text-[13px]"
          >
            <ChevronDown size={15} className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
            {expanded ? "show fewer photos" : <>see more photos <span className="count">+{rest}</span></>}
          </button>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-line" />
        </div>
      )}
      <Lightbox gallery={gallery} onClose={close} onMove={move} />
    </Section>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Maximize2, X } from "lucide-react";
import { DataIcon } from "./icons";
import { Reveal, Section, SectionHeading, SpotlightCard } from "./ui";

export function About({ about }) {
  return (
    <Section id="About">
      <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <SectionHeading label={about.label} title={about.title} highlight={about.highlightedTitle} />
          {about.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={0.05 * i} as="p" className="mb-5 text-lg leading-relaxed text-muted">
              {paragraph}
            </Reveal>
          ))}
        </div>
        <div className="grid grid-cols-2 content-center gap-3">
          {about.facts.map((fact, i) => (
            <Reveal key={fact.title} delay={0.06 * i}>
              <SpotlightCard className="p-5">
                <span className="mb-6 grid size-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <DataIcon name={fact.icon} size={20} />
                </span>
                <p className="font-medium">{fact.title}</p>
                <p className="mt-0.5 text-sm text-muted">{fact.subtitle}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills({ section, skills }) {
  return (
    <Section id="Skills" className="border-t border-line">
      <SectionHeading label={section.label} title={section.title} highlight={section.highlightedTitle} description={section.description} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <Reveal key={skill.category} delay={0.05 * i}>
            <SpotlightCard className="h-full p-6">
              <div className="mb-5 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-surface-2 text-accent transition-transform duration-300 group-hover:scale-110">
                  <DataIcon name={skill.icon} size={21} />
                </span>
                <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mb-4 text-lg font-semibold tracking-tight">{skill.category}</h3>
              <div className="flex flex-wrap gap-1.5">
                {skill.items.map(item => <span key={item} className="chip">{item}</span>)}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return;
    const onKey = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] grid cursor-zoom-out place-items-center bg-black/80 p-4 backdrop-blur-md sm:p-10"
        >
          <motion.img
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            src={image.src}
            alt={image.alt}
            className="max-h-full max-w-full rounded-2xl border border-white/10 shadow-2xl"
          />
          <button onClick={onClose} aria-label="Close preview" className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Zig-zag bento on large screens: wide/narrow, narrow/wide, wide/narrow.
const isWide = i => i % 6 === 0 || i % 6 === 3 || i % 6 === 4;

export function Projects({ section, projects }) {
  const [preview, setPreview] = useState(null);
  return (
    <Section id="Projects" className="border-t border-line">
      <SectionHeading label={section.label} title={section.title} highlight={section.highlightedTitle} description={section.description} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={0.05 * (i % 3)} className={isWide(i) ? "lg:col-span-2" : ""}>
            <SpotlightCard className="flex h-full flex-col">
              <button
                onClick={() => setPreview({ src: project.image, alt: project.title })}
                className={`relative block w-full cursor-zoom-in overflow-hidden border-b border-line bg-surface-2 aspect-[16/10] ${isWide(i) ? "lg:aspect-[16/7]" : ""}`}
                aria-label={`Enlarge image of ${project.title}`}
              >
                <img src={project.image} alt={project.title} loading="lazy" className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 font-mono text-[10px] tracking-wider text-white uppercase backdrop-blur">
                  <DataIcon name={project.icon} size={12} />
                  {project.featured ? "Featured" : `Project ${String(i + 1).padStart(2, "0")}`}
                </span>
                <span className="absolute top-3 right-3 grid size-8 place-items-center rounded-full bg-black/50 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 size={14} />
                </span>
              </button>
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-1.5 font-mono text-xs text-accent">{project.subtitle}</p>
                <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-3 mb-5 flex-1 leading-relaxed text-muted">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <Lightbox image={preview} onClose={() => setPreview(null)} />
    </Section>
  );
}

export function Experience({ experience }) {
  return (
    <Section id="Experience" className="border-t border-line">
      <SectionHeading label="Career" title="Where I've" highlight="worked." description="Five-plus years across product companies and international clients." />
      <ol className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[23px] before:w-px before:bg-gradient-to-b before:from-accent before:via-line before:to-transparent sm:before:left-[27px]">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company} delay={0.04 * i} className="relative grid grid-cols-[48px_1fr] gap-4 sm:grid-cols-[56px_1fr] sm:gap-6">
            <div className="relative z-10 size-12 overflow-hidden rounded-xl border border-line bg-white p-1 shadow-sm sm:size-14">
              <img src={job.logo} alt={`${job.company} logo`} loading="lazy" className="size-full object-contain" />
            </div>
            <SpotlightCard className="p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold tracking-tight">{job.company}</h3>
                <p className="text-sm text-subtle">{job.location}</p>
              </div>
              <div className="mt-4 space-y-5">
                {job.roles.map(role => (
                  <div key={role.title} className={job.roles.length > 1 ? "border-l-2 border-line pl-4" : ""}>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-fg">{role.title}</p>
                      {role.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2 py-0.5 text-[11px] font-medium text-green-600 dark:text-green-400">
                          <span className="size-1.5 rounded-full bg-green-500" /> Current
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-subtle">{role.period}</p>
                    <ul className="mt-3 space-y-1.5">
                      {role.points.map(point => (
                        <li key={point} className="flex gap-2.5 text-muted">
                          <span className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

export function Achievements({ achievements, certifications }) {
  return (
    <Section id="Achievements" className="border-t border-line">
      <SectionHeading label="Recognition" title="Awards &" highlight="credentials." />
      <div className="grid gap-4 sm:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={0.05 * i}>
            <SpotlightCard className="flex h-full items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-400/15 text-accent">
                <DataIcon name={a.icon} size={22} />
              </span>
              <div>
                <p className="font-medium">{a.title}</p>
                <p className="text-sm text-muted">{a.subtitle}</p>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-subtle uppercase">Certifications</p>
        <div className="flex flex-wrap gap-3">
          {certifications.map(c => (
            <div key={c.name} className="inline-flex items-center gap-3 rounded-xl border border-line bg-surface py-2.5 pr-4 pl-3">
              <BadgeCheck size={20} className="text-accent-2" />
              <div>
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-subtle">{c.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

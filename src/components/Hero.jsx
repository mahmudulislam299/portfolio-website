import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { BootTerminal, Oscilloscope, PcbTraces } from "./Hardware";

const EASE = [0.16, 1, 0.3, 1];

const toCommand = word => word.toLowerCase().replace(/[^a-z0-9.]+/g, "_");

function RotatingRole({ words, interval = 2600 }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="relative inline-grid h-[1.5em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
          className="glow whitespace-nowrap text-accent"
        >
          {toCommand(words[index])}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: i => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.08, duration: 0.8, ease: EASE } }),
};

function CameraFeed({ src, alt }) {
  return (
    <div className="relative overflow-hidden rounded-md border border-line bg-surface-2">
      <img src={src} alt={alt} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top" />
      <div aria-hidden="true" className="scanlines pointer-events-none absolute inset-0 opacity-40 dark:opacity-60" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
      <div aria-hidden="true" className="hud pointer-events-none absolute inset-3 [--l:22px]" />
      <div className="absolute top-5 right-6 left-6 flex justify-between font-mono text-[10px] tracking-wider text-white/85 uppercase">
        <span className="flex items-center gap-1.5"><span className="size-2 animate-blink rounded-full bg-red-500" />Rec · cam0</span>
        <span>IMX327 · 1080p</span>
      </div>
    </div>
  );
}

export default function Hero({ person, hero, socialLinks, user, current }) {
  const linkedin = socialLinks.find(link => link.label === "LinkedIn");
  const github = socialLinks.find(link => link.label === "GitHub");

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <PcbTraces />
      <div aria-hidden="true" className="absolute top-0 left-1/2 -z-10 h-[460px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <motion.p custom={0} variants={item} initial="hidden" animate="show" className="mb-7 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[4px] border border-line bg-surface/70 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur">
            <span className="flex items-center gap-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              SYS ONLINE
            </span>
            <span className="text-subtle">|</span>
            <span>{person.availability.toLowerCase()}</span>
            <span className="text-subtle">|</span>
            <span className="flex items-center gap-1"><MapPin size={12} />{person.location}</span>
          </motion.p>

          <motion.h1 custom={1} variants={item} initial="hidden" animate="show" className="text-[clamp(2.75rem,8vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.04em]">
            {person.fullName.split(" ").map((part, i) => (
              <span key={part} className="block">
                {part}
                {i === 1 && <span className="glow text-accent">.</span>}
              </span>
            ))}
          </motion.h1>

          <motion.p custom={2} variants={item} initial="hidden" animate="show" className="mt-6 font-mono text-lg sm:text-xl">
            <span className="text-subtle">&gt; </span>
            <RotatingRole words={hero.typingStrings} />
            <span className="ml-1 inline-block h-5 w-2.5 translate-y-1 animate-blink bg-accent" />
          </motion.p>

          <motion.p custom={3} variants={item} initial="hidden" animate="show" className="mt-6 max-w-lg text-muted sm:text-[17px]">
            {person.introduction}
          </motion.p>

          {current && (
            <motion.p custom={3} variants={item} initial="hidden" animate="show" className="mt-5 font-mono text-[13px] text-subtle">
              <span className="text-accent-2">//</span> currently: <span className="text-fg">{current.title}</span> @ <span className="text-accent">{current.company}</span>
            </motion.p>
          )}

          <motion.div custom={4} variants={item} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#Projects" className="group inline-flex items-center gap-2 rounded-[4px] bg-accent px-5 py-3 font-mono text-sm font-semibold text-on-accent shadow-[0_0_30px_-6px_var(--color-accent)] transition hover:brightness-110">
              ./view_projects <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            {person.cv && (
              <a href={person.cv} download className="inline-flex items-center gap-2 rounded-[4px] border border-line bg-surface/70 px-5 py-3 font-mono text-sm backdrop-blur transition-colors hover:border-accent/60 hover:text-accent">
                <Download size={15} /> cv.pdf
              </a>
            )}
            <div className="flex items-center gap-1">
              {[{ link: linkedin, Icon: LinkedinIcon }, { link: github, Icon: GithubIcon }].map(({ link, Icon }) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="grid size-11 place-items-center rounded-[4px] text-muted transition-colors hover:bg-surface-2 hover:text-accent">
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-[420px] lg:justify-self-end"
        >
          <CameraFeed src={person.photo} alt={person.fullName} />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
        className="mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-5 px-5 sm:px-8 lg:grid-cols-2"
      >
        <BootTerminal
          title={`root@${user}: ~`}
          lines={hero.bootLines}
          command={hero.bootCommand}
          output={`${person.fullName.toLowerCase()} — ${person.headline.toLowerCase()}`}
        />
        <div className="flex flex-col overflow-hidden rounded-md border border-line bg-surface/70 backdrop-blur">
          <dl className="grid flex-1 grid-cols-2 gap-px bg-line">
            {hero.stats.map(stat => (
              <div key={stat.label} className="flex flex-col-reverse justify-end gap-1 bg-surface p-5">
                <dt className="font-mono text-xs text-subtle">{stat.label}</dt>
                <dd className="glow font-mono text-3xl font-semibold text-accent sm:text-4xl">{stat.value}</dd>
              </div>
            ))}
          </dl>
          <Oscilloscope text={hero.scopeText} />
        </div>
      </motion.div>
    </section>
  );
}

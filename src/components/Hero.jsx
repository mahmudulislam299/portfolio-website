import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";

const EASE = [0.16, 1, 0.3, 1];

function RotatingWord({ words, interval = 2600 }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);
  return (
    <span className="relative inline-grid h-[1.3em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-gradient whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: i => ({ opacity: 1, y: 0, transition: { delay: 0.1 + i * 0.08, duration: 0.8, ease: EASE } }),
};

export default function Hero({ person, hero, socialLinks, techStack, currentCompany }) {
  const linkedin = socialLinks.find(link => link.label === "LinkedIn");
  const github = socialLinks.find(link => link.label === "GitHub");

  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -z-10 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/25 via-fuchsia-500/15 to-cyan-400/20 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <motion.div custom={0} variants={item} initial="hidden" animate="show" className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-xs text-muted backdrop-blur">
            <span className="size-2 animate-pulse-dot rounded-full bg-green-500" />
            {person.availability}
            <span className="text-line">|</span>
            <MapPin size={12} /> {person.location}
          </motion.div>

          <motion.h1 custom={1} variants={item} initial="hidden" animate="show" className="text-5xl font-semibold tracking-tighter text-balance sm:text-6xl lg:text-7xl">
            {person.fullName}
            <span className="ml-3 align-middle font-mono text-base font-normal tracking-normal text-subtle sm:text-lg">aka {person.nickname}</span>
          </motion.h1>

          <motion.p custom={2} variants={item} initial="hidden" animate="show" className="mt-5 text-2xl font-medium tracking-tight text-muted sm:text-3xl">
            <RotatingWord words={hero.typingStrings} />
          </motion.p>

          <motion.p custom={3} variants={item} initial="hidden" animate="show" className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            {person.introduction}
          </motion.p>

          <motion.div custom={4} variants={item} initial="hidden" animate="show" className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#Projects" className="group inline-flex items-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
              View my work <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={person.cv} download className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/60 px-5 py-3 text-sm font-medium backdrop-blur transition-colors hover:border-accent/50">
              <Download size={16} /> Download CV
            </a>
            <div className="flex items-center gap-1 pl-1">
              {[{ link: linkedin, Icon: LinkedinIcon }, { link: github, Icon: GithubIcon }].map(({ link, Icon }) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="grid size-11 place-items-center rounded-xl text-muted transition-colors hover:bg-surface-2 hover:text-fg">
                  <Icon size={19} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div aria-hidden="true" className="absolute inset-6 rounded-[2rem] bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 opacity-40 blur-3xl" />
          <div className="relative rounded-[2rem] bg-gradient-to-br from-violet-500/60 via-fuchsia-500/30 to-cyan-400/60 p-px">
            <div className="relative overflow-hidden rounded-[calc(2rem-1px)] bg-gradient-to-b from-surface-2 to-surface">
              <img src={person.photo} alt={person.fullName} fetchPriority="high" className="aspect-[4/5] w-full object-cover object-top" />
              <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/10 bg-black/45 p-4 text-white backdrop-blur-md">
                <p className="font-mono text-[11px] uppercase tracking-widest text-white/60">Currently</p>
                <p className="mt-1 text-sm font-medium">{person.headline}</p>
                <p className="text-sm text-white/70">{currentCompany} · {person.education}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="px-5 sm:px-8">
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
          className="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
        >
          {hero.stats.map(stat => (
            <div key={stat.label} className="flex flex-col-reverse bg-bg p-6">
              <dt className="mt-1 text-sm text-muted">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={i} className="chip whitespace-nowrap text-xs">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

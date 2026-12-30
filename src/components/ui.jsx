import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fades its children in when they scroll into view. The markup is always
// visible: only blocks that start below the fold are hidden (before first
// paint) and the reveal fires as soon as any part of them enters the viewport.
// 300ms, with any stagger capped at 150ms; skipped under reduced motion.
// The CSS lives in index.css ([data-reveal]).
export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof window.IntersectionObserver !== "function" || reducedMotion()) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    // Hide only once the observer that will reveal the block is running.
    let observer;
    try {
      observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        observer.disconnect();
      });
      observer.observe(el);
    } catch {
      return;
    }
    el.style.setProperty("--reveal-delay", `${Math.min(delay, 0.15)}s`);
    el.dataset.reveal = "pending";
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, [delay]);
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

// True once the element has entered the viewport. Falls back to true when
// IntersectionObserver is missing or fails, so nothing waits on it forever.
export function useInViewOnce(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    try {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) { setSeen(true); observer.disconnect(); }
      });
      observer.observe(el);
      return () => observer.disconnect();
    } catch {
      setSeen(true);
    }
  }, [ref, seen]);
  return seen;
}

// Scrolls to an in-page anchor in at most 450ms (instantly under reduced
// motion). The browser's own smooth scroll took up to 1.7s on long jumps.
export function scrollToHash(hash, { smooth = true } = {}) {
  const el = hash === "#top" ? document.body : document.getElementById(decodeURIComponent(hash.slice(1)));
  if (!el) return false;
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const target = hash === "#top" ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad);
  const start = window.scrollY;
  const distance = target - start;
  if (!smooth || reducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo(0, target);
    return true;
  }
  const duration = Math.min(450, 200 + Math.abs(distance) / 25);
  const t0 = performance.now();
  const step = now => {
    const t = Math.min(1, (now - t0) / duration);
    window.scrollTo(0, start + distance * (1 - (1 - t) ** 3));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return true;
}

// Routes every same-page "#id" link through scrollToHash, and honours a hash in
// the URL on first load (the sections only exist once React has rendered).
export function useAnchorScroll() {
  useEffect(() => {
    if (window.location.hash) scrollToHash(window.location.hash, { smooth: false });
    const onClick = e => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (hash.length < 2 || !scrollToHash(hash)) return;
      e.preventDefault();
      if (window.location.hash !== hash) history.pushState(null, "", hash === "#top" ? window.location.pathname : hash);
    };
    const onPop = () => scrollToHash(window.location.hash || "#top", { smooth: false });
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
    };
  }, []);
}

// IC-package card: pins on both edges, a cursor-following glow, and corner
// brackets that appear on hover. Pass `pins={false}` for a plain panel.
// `className` styles the outer shell (padding, margin); `innerClassName` lays
// out the children (flex, gap).
export function ChipCard({ children, className = "", innerClassName = "", pins = true, ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(380px circle at ${x}px ${y}px, color-mix(in oklab, var(--color-accent) 11%, transparent), transparent 70%)`;

  const onMove = e => {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(-400); y.set(-400); }}
      className={`group relative h-full min-w-0 rounded-md border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-accent/50 ${pins ? "ic" : ""} ${className}`}
      {...props}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-md" style={{ background }} />
      <div aria-hidden="true" className="hud pointer-events-none absolute -inset-px rounded-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className={`relative h-full min-w-0 ${innerClassName}`}>{children}</div>
    </div>
  );
}

// Terminal window chrome with a title bar.
export function TerminalWindow({ title, children, className = "", bodyClassName = "" }) {
  return (
    <div className={`overflow-hidden rounded-md border border-line bg-surface/90 shadow-2xl shadow-black/20 backdrop-blur-md ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-surface-2/60 px-3.5 py-2.5">
        <span className="size-2.5 rounded-full bg-red-500/80" />
        <span className="size-2.5 rounded-full bg-yellow-500/80" />
        <span className="size-2.5 rounded-full bg-green-500/80" />
        <span className="ml-2 truncate font-mono text-xs text-subtle">{title}</span>
      </div>
      <div className={`p-4 font-mono text-[13px] leading-6 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

export function SectionHeading({ index, label, title, highlight, description }) {
  return (
    <Reveal className="mb-12 sm:mb-14">
      <p className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-accent uppercase">
        <span>0x{String(index).padStart(2, "0")}</span>
        <span className="text-subtle">//</span>
        <span>{label}</span>
        <span className="h-px max-w-40 flex-1 bg-gradient-to-r from-accent/60 to-transparent" />
      </p>
      <h2 className="max-w-3xl text-3xl font-semibold text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      {description && <p className="mt-4 max-w-2xl font-mono text-sm text-subtle"># {description}</p>}
    </Reveal>
  );
}

// A 3-bit bus that branches off the section's top trace at 45°, with evenly
// spaced lanes, staggered vias and an SMD resistor sitting on the main trace.
const BUS = [
  { d: "M20 0 L41 21 H112", end: [112, 21] },
  { d: "M30 0 L44 14 H156", end: [156, 14] },
  { d: "M40 0 L47 7 H200", end: [200, 7] },
];

function SectionBus({ id }) {
  return (
    <svg className="absolute top-0 left-5 h-8 w-[300px] overflow-visible sm:left-8" viewBox="0 0 300 32" fill="none">
      {BUS.map((b, i) => (
        <g key={b.d}>
          <path d={b.d} stroke="var(--color-line)" strokeWidth="2" strokeLinejoin="round" />
          {i === 1 && <path d={b.d} pathLength="100" className="pcb-pulse" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" style={{ "--dur": "9s" }} />}
          <circle cx={b.end[0]} cy={b.end[1]} r="3" stroke="var(--color-accent)" strokeOpacity="0.5" strokeWidth="1.6" fill="var(--color-bg)" />
        </g>
      ))}
      <text x="206" y="10" className="hidden fill-subtle sm:block font-mono" fontSize="8" opacity="0.7">{id.slice(0, 4).toUpperCase()}[2:0]</text>
      {/* SMD resistor on the main trace. */}
      <g transform="translate(262 0)" className="hidden sm:block">
        <rect x="-11" y="-4" width="7" height="8" rx="1" fill="var(--color-line)" />
        <rect x="4" y="-4" width="7" height="8" rx="1" fill="var(--color-line)" />
        <rect x="-4" y="-2.5" width="8" height="5" fill="var(--color-surface-2)" />
        <text y="16" textAnchor="middle" className="fill-subtle font-mono" fontSize="7" opacity="0.7">R{id.length}</text>
      </g>
    </svg>
  );
}

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative border-t border-line py-20 sm:py-28 ${className}`}>
      {/* The top border doubles as a PCB trace: a signal sweeps along it into a labelled via. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-px h-px overflow-hidden">
        <span className="trace-sweep absolute inset-y-0 w-56 bg-gradient-to-r from-transparent via-accent to-transparent" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-6xl px-5 sm:px-8">
        <SectionBus id={id} />
        <span className="absolute right-5 -translate-y-1/2 flex items-center gap-2 bg-bg pl-2 font-mono text-[10px] tracking-wider text-subtle sm:right-8">
          NET_{id.toUpperCase()}
          <span className="size-[9px] rounded-full border-2 border-accent/60 bg-bg" />
        </span>
      </div>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

// SD card outline: a cut top-right corner. Two stacked layers make the border.
const SD_SHAPE = "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)";

// SD card shell: gold contacts along the top, a write-protect switch on the
// left edge (LOCK when `locked`, R/W otherwise) and the children as the label.
export function SdShell({ children, locked = false, pins = 9, className = "" }) {
  return (
    <div className={`group relative h-full min-w-0 pl-2 ${className}`}>
      <span aria-hidden="true" className="absolute top-12 left-0 flex h-11 w-2.5 flex-col rounded-l-[3px] border border-r-0 border-line bg-surface-2 py-0.5">
        <span className={`mx-auto h-4 w-1.5 rounded-[1px] transition-transform ${locked ? "translate-y-5 bg-subtle/60" : "bg-accent/80"}`} />
      </span>
      <div className="h-full bg-line p-px transition-colors duration-300 group-hover:bg-accent/60" style={{ clipPath: SD_SHAPE, borderRadius: 6 }}>
        <div className="relative flex h-full flex-col bg-surface" style={{ clipPath: SD_SHAPE, borderRadius: 5 }}>
          <div aria-hidden="true" className="flex items-start gap-1.5 pr-9 pl-4">
            {Array.from({ length: pins }, (_, p) => (
              <span key={p} className={`w-2.5 rounded-b-[2px] bg-amber-400/25 dark:bg-amber-300/15 ${p === 0 ? "h-3" : "h-4"}`} />
            ))}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

// Fades and lifts its children into view once, when scrolled to.
export function Reveal({ children, delay = 0, className = "", as = "div" }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </Component>
  );
}

// Card with a soft radial highlight that follows the cursor.
export function SpotlightCard({ children, className = "", ...props }) {
  const ref = useRef(null);
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, color-mix(in oklab, var(--color-accent) 14%, transparent), transparent 70%)`;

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
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-accent/40 ${className}`}
      {...props}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

export function SectionHeading({ label, title, highlight, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        <span className="h-px w-6 bg-accent" />
        {label}
      </p>
      <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title} <span className="text-gradient">{highlight}</span>
      </h2>
      {description && <p className="mt-4 text-lg text-muted">{description}</p>}
    </Reveal>
  );
}

export function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative py-24 sm:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

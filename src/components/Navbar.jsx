import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Palette, Sun, X } from "lucide-react";

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    let observer;
    try {
      observer = new IntersectionObserver(
        entries => entries.forEach(entry => {
          const id = entry.target.id;
          // Clear the highlight when the active section leaves (e.g. back at the hero).
          setActive(current => (entry.isIntersecting ? id : current === id ? null : current));
        }),
        { rootMargin: "-45% 0px -50% 0px" }
      );
    } catch {
      return; // No active-link highlight without IntersectionObserver.
    }
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

// Theme and skin start from the defaults (dark, blueprint) so the prerendered
// HTML and the first client render match, then sync with the classes the
// pre-paint script in index.html already put on <html>.
function useTheme() {
  const [dark, setDark] = useState(true);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  };
  return [dark, toggle];
}

// Colour skins. "pcb" is the base palette (no class); the others add
// .theme-<id> to <html>. "blueprint" is the default for new visitors (set by
// the pre-paint script in index.html when nothing is saved).
// Keep the ids in step with the pre-paint script in index.html.
const SKINS = [
  { id: "blueprint", label: "blueprint", note: "flat blue · default", dots: ["#4cc3ff", "#a78bfa"] },
  { id: "pcb", label: "pcb", note: "green circuit board", dots: ["#3dff9a", "#22d3ee"] },
  { id: "neo", label: "neo · holo", note: "holographic HUD", dots: ["#00e5ff", "#ff4fd8"] },
  { id: "phosphor", label: "phosphor", note: "amber CRT", dots: ["#ffb000", "#ff7a3d"] },
];

function useSkin() {
  const [skin, setSkin] = useState("blueprint");
  useEffect(() => setSkin(SKINS.find(s => document.documentElement.classList.contains(`theme-${s.id}`))?.id ?? "pcb"), []);
  const choose = id => {
    const root = document.documentElement;
    SKINS.forEach(s => root.classList.remove(`theme-${s.id}`));
    if (id !== "pcb") root.classList.add(`theme-${id}`);
    try { localStorage.setItem("skin", id); } catch {}
    setSkin(id);
  };
  return [skin, choose];
}

// Palette button with a small menu listing every skin.
function SkinMenu() {
  const [skin, choose] = useSkin();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onDown = e => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = e => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);
  const current = SKINS.find(s => s.id === skin);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Colour theme: ${current.label}. Change theme`}
        className="flex h-9 items-center gap-1.5 rounded-[4px] border border-line px-2 font-mono text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-accent"
      >
        <Palette size={15} />
        <span className="hidden sm:inline xl:hidden 2xl:inline">{current.label}</span>
        <span aria-hidden="true" className="size-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-56 overflow-hidden rounded-md border border-line bg-bg/95 p-1 font-mono text-xs shadow-2xl shadow-black/30 backdrop-blur-xl"
          >
            <li className="px-2.5 pt-1.5 pb-2 text-[10px] tracking-widest text-subtle uppercase">// colour theme</li>
            {SKINS.map(s => (
              <li key={s.id}>
                <button
                  role="menuitemradio"
                  aria-checked={skin === s.id}
                  onClick={() => { choose(s.id); setOpen(false); }}
                  className={`flex w-full items-center gap-3 rounded-[4px] px-2.5 py-2 text-left transition-colors hover:bg-surface-2 ${skin === s.id ? "text-accent" : "text-muted"}`}
                >
                  <span aria-hidden="true" className="flex shrink-0 -space-x-1">
                    {s.dots.map(d => <span key={d} className="size-3 rounded-full border border-black/30" style={{ background: d, boxShadow: `0 0 6px ${d}` }} />)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block">{s.label}</span>
                    <span className="block text-[10px] text-subtle">{s.note}</span>
                  </span>
                  {skin === s.id && <span aria-hidden="true">●</span>}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar({ person, navigation }) {
  const active = useActiveSection(navigation);
  const [dark, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open ? "border-line bg-bg/80 backdrop-blur-xl" : "border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-1 font-mono text-sm">
          <span className="text-accent">{person.firstName.toLowerCase()}<span className="hidden sm:inline xl:hidden 2xl:inline">@portfolio</span></span>
          <span className="text-subtle">:~$</span>
          <span className="ml-1 inline-block h-4 w-2 animate-blink bg-accent" />
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navigation.map(id => (
            <li key={id} className="relative">
              <a href={`#${id}`} className={`block px-2 py-2 font-mono text-[13px] 2xl:px-3 transition-colors ${active === id ? "text-accent" : "text-muted hover:text-fg"}`}>
                <span className="text-subtle">./</span>{id.toLowerCase()}
              </a>
              {active === id && (
                <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-px 2xl:inset-x-3 h-px bg-accent shadow-[0_0_10px_var(--color-accent)]" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <SkinMenu />
          <button
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-9 place-items-center rounded-[4px] text-muted transition-colors hover:bg-surface-2 hover:text-accent"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={dark ? "sun" : "moon"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {dark ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid size-9 place-items-center rounded-[4px] text-muted hover:bg-surface-2 hover:text-fg xl:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent shadow-[0_0_8px_var(--color-accent)]" />

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-line px-5 xl:hidden"
          >
            {navigation.map(id => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className={`block py-3 font-mono text-sm ${active === id ? "text-accent" : "text-muted"}`}>
                  <span className="text-subtle">$ cd </span>{id.toLowerCase()}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

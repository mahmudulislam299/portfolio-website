import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Palette, Sun, X } from "lucide-react";

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        const id = entry.target.id;
        // Clear the highlight when the active section leaves (e.g. back at the hero).
        setActive(current => (entry.isIntersecting ? id : current === id ? null : current));
      }),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
    setDark(next);
  };
  return [dark, toggle];
}

// Colour skin: "pcb" (green) or "neo" (blue, futuristic). Kept alongside the
// light/dark theme so the owner can compare both and choose one later.
function useSkin() {
  const [neo, setNeo] = useState(() => document.documentElement.classList.contains("theme-neo"));
  const toggle = () => {
    const next = !neo;
    document.documentElement.classList.toggle("theme-neo", next);
    try { localStorage.setItem("skin", next ? "neo" : "pcb"); } catch {}
    setNeo(next);
  };
  return [neo, toggle];
}

export default function Navbar({ person, navigation }) {
  const active = useActiveSection(navigation);
  const [dark, toggleTheme] = useTheme();
  const [neo, toggleSkin] = useSkin();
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
          <span className="text-accent">{person.firstName.toLowerCase()}<span className="hidden sm:inline lg:hidden xl:inline">@portfolio</span></span>
          <span className="text-subtle">:~$</span>
          <span className="ml-1 inline-block h-4 w-2 animate-blink bg-accent" />
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navigation.map(id => (
            <li key={id} className="relative">
              <a href={`#${id}`} className={`block px-2 py-2 font-mono text-[13px] xl:px-3 transition-colors ${active === id ? "text-accent" : "text-muted hover:text-fg"}`}>
                <span className="text-subtle">./</span>{id.toLowerCase()}
              </a>
              {active === id && (
                <motion.span layoutId="nav-active" className="absolute inset-x-2 -bottom-px xl:inset-x-3 h-px bg-accent shadow-[0_0_10px_var(--color-accent)]" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleSkin}
            aria-label={neo ? "Switch to the green PCB colour theme" : "Switch to the blue neo colour theme"}
            title={neo ? "Theme: neo (blue). Click for PCB (green)" : "Theme: PCB (green). Click for neo (blue)"}
            className="flex h-9 items-center gap-1.5 rounded-[4px] border border-line px-2 font-mono text-[11px] text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            <Palette size={15} />
            <span className="hidden sm:inline lg:hidden xl:inline">{neo ? "neo" : "pcb"}</span>
            <span aria-hidden="true" className="size-2 rounded-full bg-accent shadow-[0_0_8px_var(--color-accent)]" />
          </button>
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
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid size-9 place-items-center rounded-[4px] text-muted hover:bg-surface-2 hover:text-fg lg:hidden">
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
            className="overflow-hidden border-t border-line px-5 lg:hidden"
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

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";

function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)),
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

  const initials = person.fullName.split(" ").map(part => part[0]).join("");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400" />
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-3 py-2 transition-all duration-300 ${
          scrolled ? "border-line bg-surface/70 shadow-lg shadow-black/5 backdrop-blur-xl" : "border-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-lg px-1.5 py-1">
          <span className="grid size-8 place-items-center rounded-lg bg-gradient-to-br from-violet-600 to-fuchsia-500 font-mono text-xs font-semibold text-white">
            {initials}
          </span>
          <span className="hidden font-semibold tracking-tight sm:block">{person.fullName}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navigation.map(id => (
            <li key={id} className="relative">
              <a href={`#${id}`} className={`relative z-10 block rounded-lg px-3 py-1.5 text-sm transition-colors ${active === id ? "text-fg" : "text-muted hover:text-fg"}`}>
                {id}
              </a>
              {active === id && (
                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-lg bg-surface-2" transition={{ type: "spring", stiffness: 400, damping: 35 }} />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={dark ? "sun" : "moon"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {dark ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href="#Contact" className="hidden rounded-lg bg-fg px-3.5 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85 sm:block">
            Let's talk
          </a>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="grid size-9 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg md:hidden">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 grid max-w-6xl gap-1 rounded-2xl border border-line bg-surface/95 p-2 shadow-xl backdrop-blur-xl md:hidden"
          >
            {navigation.map(id => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)} className={`block rounded-lg px-3 py-2.5 text-sm ${active === id ? "bg-surface-2 text-fg" : "text-muted"}`}>
                  {id}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

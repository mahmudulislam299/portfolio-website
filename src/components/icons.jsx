import {
  Award, BatteryCharging, BrainCircuit, Briefcase, Camera, CircuitBoard, Cloud, Cpu, FileText,
  Globe, GraduationCap, Languages, Lock, MapPin, Medal, Network, Radar, Radio, Router, ScanEye, ShieldCheck, Terminal,
  Trophy, Users,
} from "lucide-react";

// Names used by the `icon` fields in portfolioData.js.
const ICONS = {
  firmware: Cpu,
  linux: Terminal,
  network: Network,
  hardware: CircuitBoard,
  ai: BrainCircuit,
  cloud: Cloud,
  camera: Camera,
  vision: ScanEye,
  battery: BatteryCharging,
  router: Router,
  sensor: Radio,
  trophy: Trophy,
  medal: Medal,
  globe: Globe,
  publication: FileText,
  education: GraduationCap,
  location: MapPin,
  experience: Briefcase,
  clients: Users,
  language: Languages,
  lock: Lock,
  radar: Radar,
  security: ShieldCheck,
  award: Award,
};

export function DataIcon({ name, ...props }) {
  const Component = ICONS[name] ?? Award;
  return <Component {...props} />;
}

// Lucide no longer ships brand marks, so these two are inlined.
export function GithubIcon({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.2-3.4-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-4.8 0-1.1.4-1.9 1-2.6-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.5 1 2.6 0 3.7-2.3 4.5-4.6 4.8.4.3.7 1 .7 2v2.9c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  );
}

export function YoutubeIcon({ size = 18, ...props }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

// Small country flags (3:2), drawn as SVG because Windows doesn't render flag
// emoji. Simplified, but recognisable at 20px.
const FLAGS = {
  BD: (
    <>
      <rect width="30" height="20" fill="#006a4e" />
      <circle cx="13.5" cy="10" r="6" fill="#f42a41" />
    </>
  ),
  US: (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map(n => <rect key={n} y={(n * 20) / 13} width="30" height={20 / 13} fill="#b22234" />)}
      <rect width="13" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[[2.5, 2], [6.5, 2], [10.5, 2], [4.5, 4.8], [8.5, 4.8], [2.5, 7.6], [6.5, 7.6], [10.5, 7.6]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#fff" />)}
    </>
  ),
  FI: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect x="8" width="5" height="20" fill="#002f6c" />
      <rect y="7.5" width="30" height="5" fill="#002f6c" />
    </>
  ),
  HK: (
    <>
      <rect width="30" height="20" fill="#de2910" />
      {[0, 72, 144, 216, 288].map(a => (
        <ellipse key={a} cx="15" cy="6.4" rx="1.9" ry="3.6" fill="#fff" transform={`rotate(${a} 15 10)`} />
      ))}
    </>
  ),
};

export function Flag({ code, className = "" }) {
  const flag = FLAGS[code];
  if (!flag) return null;
  return (
    <svg viewBox="0 0 30 20" aria-hidden="true" className={`h-[15px] w-[22px] shrink-0 overflow-hidden rounded-[2px] shadow-[0_0_0_1px_rgba(0,0,0,0.18)] ${className}`}>
      {flag}
    </svg>
  );
}

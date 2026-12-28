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

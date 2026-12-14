import { useEffect, useMemo, useState } from "react";
import { TerminalWindow } from "./ui";

// Orthogonal traces with 45° bends, routed around the edges of the hero.
const TRACES = [
  "M0 120 H260 L320 180 H520",
  "M0 300 H140 L200 240 H420 L460 200 H640",
  "M1440 90 H1180 L1120 150 H980",
  "M1440 260 H1300 L1240 320 H1060 L1020 360 H920",
  "M0 640 H220 L280 580 H480",
  "M1440 660 H1220 L1160 720 H940",
  "M620 800 V720 L660 680 H800",
  "M1000 0 V70 L1040 110 H1180",
  "M300 0 V60 L340 100 H470",
  "M1440 470 H1320 L1280 430 H1140",
  "M0 460 H90 L130 500 H300",
];

const endPoints = d => {
  const nums = d.match(/-?\d+(\.\d+)?/g).map(Number);
  const start = [nums[0], nums[1]];
  // Walk the path to find the final point (H/V commands only change one axis).
  let x = start[0], y = start[1];
  for (const [, cmd, a, b] of d.matchAll(/([HVL])\s*(-?\d+)(?:\s+(-?\d+))?/g)) {
    if (cmd === "H") x = +a;
    else if (cmd === "V") y = +a;
    else { x = +a; y = +b; }
  }
  return [start, [x, y]];
};

export function PcbTraces() {
  return (
    <svg aria-hidden="true" className="absolute inset-0 -z-10 size-full" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" fill="none">
      <defs>
        <filter id="pcb-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {TRACES.map((d, i) => {
        const [, end] = endPoints(d);
        return (
          <g key={d}>
            <path d={d} stroke="var(--color-line)" strokeWidth="2" />
            <path
              d={d}
              pathLength="100"
              className="pcb-pulse"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#pcb-glow)"
              style={{ "--dur": `${5 + (i % 4) * 1.5}s`, "--delay": `${-i * 1.3}s` }}
            />
            <circle cx={end[0]} cy={end[1]} r="5" stroke="var(--color-line)" strokeWidth="2" fill="var(--color-bg)" />
          </g>
        );
      })}
    </svg>
  );
}

// Builds an SVG path of 8N1 UART frames for `text`: idle high, start bit low,
// 8 data bits LSB-first, stop bit high.
function uartPath(text, bit = 12, high = 14, low = 50) {
  let x = 0;
  let level = high;
  let d = `M0 ${high}`;
  const push = value => {
    const y = value ? high : low;
    if (y !== level) { d += ` V${y}`; level = y; }
    x += bit;
    d += ` H${x}`;
  };
  for (let i = 0; i < 3; i++) push(1);
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    push(0);
    for (let b = 0; b < 8; b++) push((code >> b) & 1);
    push(1);
    push(1);
  }
  for (let i = 0; i < 4; i++) push(1);
  return { d, width: x };
}

export function Oscilloscope({ text }) {
  const { d, width } = useMemo(() => uartPath(text), [text]);
  // Enough copies to cover wide screens; the animation shifts by exactly one frame.
  const frames = Array.from({ length: Math.ceil(2400 / width) + 1 }, (_, i) => i * width);

  return (
    <div className="relative overflow-hidden border-t border-line bg-surface/60">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2 font-mono text-[11px] text-subtle">
        <span><span className="text-accent">CH1</span> UART_TX · 115200 8N1 · "{text}"</span>
        <span className="hidden sm:inline">2V/div · 50µs/div · <span className="text-accent-2">TRIG ↑</span></span>
      </div>
      <div className="scope-grid relative h-16">
        <svg aria-hidden="true" className="absolute top-0 left-0 h-16 animate-scope" width={width * frames.length} height="64" viewBox={`0 0 ${width * frames.length} 64`} style={{ "--frame": `${width}px` }}>
          {frames.map(offset => (
            <path key={offset} d={d} transform={`translate(${offset} 0)`} fill="none" stroke="var(--color-accent)" strokeWidth="2" className="drop-shadow-[0_0_4px_var(--color-accent)]" />
          ))}
        </svg>
      </div>
    </div>
  );
}

export function BootTerminal({ lines, command, output }) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [shown, setShown] = useState(reduced ? lines.length : 0);
  const [typed, setTyped] = useState(reduced ? command.length : 0);

  useEffect(() => {
    if (shown < lines.length) {
      const id = setTimeout(() => setShown(n => n + 1), shown === 0 ? 500 : 280);
      return () => clearTimeout(id);
    }
    if (typed < command.length) {
      const id = setTimeout(() => setTyped(n => n + 1), 110);
      return () => clearTimeout(id);
    }
  }, [shown, typed, lines.length, command.length]);

  const done = shown === lines.length && typed === command.length;

  return (
    <TerminalWindow title="root@robince: ~" bodyClassName="min-h-[236px] text-[12px] sm:text-[13px]">
      {lines.slice(0, shown).map(line => {
        const ok = line.includes("[  OK  ]");
        return (
          <p key={line} className="truncate whitespace-pre text-muted">
            {ok ? <><span className="text-subtle">[</span><span className="text-accent">  OK  </span><span className="text-subtle">]</span>{line.slice(8)}</> : line}
          </p>
        );
      })}
      {shown === lines.length && (
        <p className="mt-1">
          <span className="text-accent-2">$</span> {command.slice(0, typed)}
          {!done && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />}
        </p>
      )}
      {done && (
        <p className="text-fg">
          {output}
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
        </p>
      )}
    </TerminalWindow>
  );
}

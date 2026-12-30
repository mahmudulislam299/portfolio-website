import { useEffect, useMemo, useRef, useState } from "react";
import { TerminalWindow, useInViewOnce } from "./ui";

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

// "~6" -> counts 0..6 keeping the "~"; "10+" -> 0..10 keeping the "+".
function CountUp({ value, run }) {
  const match = String(value).match(/^(\D*)(\d+)(.*)$/);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!match || !run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    let frame;
    const start = performance.now();
    const tick = now => {
      const t = Math.min(1, (now - start) / 2000);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [run, target]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!match) return value;
  return <>{match[1]}{n}{match[3]}</>;
}

// A bench oscilloscope: the UART trace of `text` scrolls across a graticule
// screen, and `measurements` ({ label, value }) show as on-screen readouts M1..Mn.
export function Oscilloscope({ text, measurements = [] }) {
  const { d, width } = useMemo(() => uartPath(text), [text]);
  // Enough copies to cover wide screens; the animation shifts by exactly one frame.
  const frames = Array.from({ length: Math.ceil(2400 / width) + 1 }, (_, i) => i * width);
  const [running, setRunning] = useState(true);
  const ref = useRef(null);
  const inView = useInViewOnce(ref);

  return (
    <div ref={ref} className="flex h-full min-w-0 flex-col overflow-hidden rounded-md border border-line bg-surface/70 font-mono backdrop-blur">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 text-[11px] text-subtle">
        <span className="flex min-w-0 items-center gap-2">
          <span className="rounded-[3px] bg-accent px-1.5 py-px text-[10px] font-semibold text-on-accent">CH1</span>
          <span className="truncate">UART_TX · 115200 8N1 · "{text}"</span>
        </span>
        <button
          type="button"
          onClick={() => setRunning(r => !r)}
          aria-pressed={!running}
          title={running ? "Stop the acquisition" : "Resume the acquisition"}
          className={`flex shrink-0 items-center gap-1.5 rounded-[3px] border px-2 py-0.5 font-semibold transition-colors ${running ? "border-accent/50 text-accent hover:bg-accent/10" : "border-red-500/60 bg-red-500/10 text-red-600 dark:text-red-400"}`}
        >
          <span className={`size-1.5 rounded-full ${running ? "animate-pulse bg-accent shadow-[0_0_8px_var(--color-accent)]" : "bg-red-500"}`} />
          {running ? "RUN" : "STOP"}
        </button>
      </div>

      <div className="relative flex flex-1 flex-col bg-bg/60">
        {/* Graticule: 10 x 8 divisions with a dashed centre cross. */}
        <div aria-hidden="true" className="scope-graticule absolute inset-0" />
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 border-t border-dashed border-accent/20" />
        <div aria-hidden="true" className="absolute inset-y-0 left-1/2 border-l border-dashed border-accent/20" />

        <div className="relative flex min-h-[96px] flex-1 items-center sm:min-h-[120px] lg:min-h-[88px]">
          <span aria-hidden="true" className="absolute left-0 z-10 bg-accent px-1 text-[9px] leading-4 font-bold text-on-accent">1▸</span>
          <span aria-hidden="true" className="absolute right-0 z-10 bg-accent-2 px-1 text-[9px] leading-4 font-bold text-bg">◂T</span>
          <div className="relative h-16 w-full overflow-hidden">
            <svg aria-hidden="true" className="absolute top-0 left-0 h-16 animate-scope" width={width * frames.length} height="64" viewBox={`0 0 ${width * frames.length} 64`} style={{ "--frame": `${width}px`, animationPlayState: running ? "running" : "paused" }}>
              {frames.map(offset => (
                <path key={offset} d={d} transform={`translate(${offset} 0)`} fill="none" stroke="var(--color-accent)" strokeWidth="2" className="drop-shadow-[0_0_4px_var(--color-accent)]" />
              ))}
            </svg>
          </div>
        </div>

        {measurements.length > 0 && (
          <dl className="relative grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4 lg:grid-cols-2">
            {measurements.map((m, i) => (
              <div key={m.label} className="flex min-w-0 flex-col-reverse gap-0.5 bg-surface/95 px-3 py-2.5">
                <dt className="truncate text-[10px] text-subtle">
                  <span className="text-accent-2">M{i + 1}</span> {m.label}
                </dt>
                <dd className="glow text-2xl font-semibold text-accent tabular-nums"><CountUp value={m.value} run={inView} /></dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2 text-[11px] text-subtle">
        <span>2V/div · 50µs/div</span>
        <button
          type="button"
          onClick={() => setRunning(r => !r)}
          className="rounded-[3px] border border-line px-2 py-0.5 transition-colors hover:border-accent-2/70 hover:text-fg"
          title="Single trigger: freeze or resume the trace"
        >
          TRIG <span className="text-accent-2">↑ 1.6V</span> · {running ? "AUTO" : "HOLD"}
        </button>
      </div>
    </div>
  );
}

// "[  OK  ] stage   detail": the stage name gets its own colour.
function OkLine({ rest }) {
  const [, gap, stage, tail] = rest.match(/^(\s*)(\S+)(.*)$/) ?? [null, "", "", rest];
  // Phones: the detail wraps onto its own indented line instead of being cut off.
  return (
    <>
      <span className="text-subtle">[</span><span className="text-accent">  OK  </span><span className="text-subtle">]</span>{gap}<span className="text-accent-2">{stage}</span>
      <span className="hidden sm:inline">{tail}</span>
      <span className="block pl-[4ch] whitespace-normal text-muted sm:hidden">{tail.trim()}</span>
    </>
  );
}

export function BootTerminal({ title, lines, command, output }) {
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);
  // Under reduced motion, show the whole log at once instead of typing it.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShown(lines.length);
    setTyped(command.length);
  }, [lines.length, command.length]);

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
    <TerminalWindow title={title} bodyClassName="min-h-[236px] text-[12px] sm:text-[13px] lg:text-[12px] xl:text-[13px]">
      {lines.slice(0, shown).map(line => {
        const ok = line.includes("[  OK  ]");
        return (
          <p key={line} className="text-muted sm:truncate sm:whitespace-pre">
            {ok ? <OkLine rest={line.slice(8)} /> : <span className="text-subtle">{line}</span>}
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

// ---------------------------------------------------------------------------
// Opcode rails: copper tracks fixed to both page margins. Wide screens get the
// full board (vias, SMD pads, disassembly silkscreen and slow-moving packets
// labelled with everyday bus names); narrower screens get a slim two-trace
// rail in the edge padding, with no labels, so nothing competes with the text.
// The full rail is drawn for the left side in a 180 x 900 box; the right mirrors x.

const RAIL_W = 180;
// `pulse` marks the few traces that carry a moving signal; `packets` are the
// bus names that travel along a trace (kept few, slow and faint).
const RAIL_TRACES = [
  { d: "M10 0 V900" },
  { d: "M24 0 V180 L60 216 V380 L24 416 V900", pulse: true, packets: [["UART", 28, 0]] },
  { d: "M38 0 V120 L96 178 H150", via: true },
  { d: "M66 260 V330 L120 384 V520", via: true, start: true, packets: [["SPI", 22, -5]] },
  { d: "M52 900 V640 L110 582 V470 L140 440 H170", via: true, pulse: true, packets: [["GPIO", 32, -14]] },
  { d: "M38 900 V760 L80 718 H130", via: true },
];
const RAIL_PADS = [[118, 640, "R12"], [96, 820, "C4"], [128, 300, "U3"]];
const RAIL_SILK = [
  { x: 31, y: 440, text: "08000400  PUSH {R4, LR}" },
  { x: 64, y: 770, text: "08000402  LDR R0, [R1]" },
  { x: 48, y: 40, text: "0xE59F1004" },
];
const RIGHT_OPS = { UART: "USB", SPI: "ADC", GPIO: "PWM" };
const RIGHT_SILK = ["08000404  CMP R0, #0", "08000406  BNE loop", "0x4770BD10"];


const mirrorPath = (d, w) => d.replace(/([MHL])\s*(-?\d+)/g, (_, cmd, x) => `${cmd}${w - Number(x)}`);

function lastPoint(d) {
  let x = 0, y = 0;
  for (const [, cmd, a, b] of d.matchAll(/([MHVL])\s*(-?\d+)(?:\s+(-?\d+))?/g)) {
    if (cmd === "H") x = +a;
    else if (cmd === "V") y = +a;
    else { x = +a; y = +b; }
  }
  return [x, y];
}
const firstPoint = d => d.match(/M\s*(-?\d+)\s+(-?\d+)/).slice(1).map(Number);

const Via = ({ x, y, r = 4.5 }) => <circle cx={x} cy={y} r={r} stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="2" fill="var(--color-bg)" />;

// Slim rail for narrow screens: two traces (one with a short jog) and a few
// vias, drawn in pixels across `width` and percentages down the screen, so it
// always stays inside the page's edge padding whatever the viewport height.
function SlimRail({ side, width }) {
  const fx = f => (side === "right" ? width * (1 - f) : width * f);
  const a = fx(0.3), b = fx(0.62), c = fx(0.85);
  const r = Math.min(3, width * 0.15 - 0.5);
  const trace = { stroke: "var(--color-line)", strokeWidth: 2 };
  return (
    <svg className={`absolute top-0 h-full ${side === "right" ? "right-0" : "left-0"}`} style={{ width }} fill="none">
      <line x1={a} y1="0" x2={a} y2="100%" {...trace} />
      <line x1={a} y1="0" x2={a} y2="100%" pathLength="100" className="pcb-pulse" stroke="var(--color-accent)" strokeWidth="1.6" strokeLinecap="round" opacity="0.4" style={{ "--dur": "18s" }} />
      <line x1={b} y1="0" x2={b} y2="27%" {...trace} />
      <line x1={b} y1="27%" x2={c} y2="28%" {...trace} />
      <line x1={c} y1="28%" x2={c} y2="67%" {...trace} />
      <line x1={c} y1="67%" x2={b} y2="68%" {...trace} />
      <line x1={b} y1="68%" x2={b} y2="100%" {...trace} />
      {[[c, "44%"], [a, "17%"], [a, "80%"]].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r={r} stroke="var(--color-accent)" strokeOpacity="0.4" strokeWidth="1.5" fill="var(--color-bg)" />
      ))}
    </svg>
  );
}

function Rail({ side, width, animate }) {
  const right = side === "right";
  const traces = RAIL_TRACES.map(t => ({ ...t, d: right ? mirrorPath(t.d, RAIL_W) : t.d }));
  const fx = x => (right ? RAIL_W - x : x);

  return (
    <svg
      viewBox={`0 0 ${RAIL_W} 900`}
      preserveAspectRatio={right ? "xMaxYMid slice" : "xMinYMid slice"}
      className={`absolute top-0 h-full ${right ? "right-0" : "left-0"}`}
      style={{ width }}
      fill="none"
    >
      {traces.map((t, i) => (
        <g key={i}>
          <path id={`rail-${side}-${i}`} d={t.d} stroke="var(--color-line)" strokeWidth="2.5" strokeLinejoin="round" />
          {t.pulse && <path d={t.d} pathLength="100" className="pcb-pulse" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity="0.5" style={{ "--dur": `${14 + i * 2}s`, "--delay": `${-i * 2.5}s` }} />}
          {t.via && <Via x={lastPoint(t.d)[0]} y={lastPoint(t.d)[1]} />}
          {t.start && <Via x={firstPoint(t.d)[0]} y={firstPoint(t.d)[1]} />}
        </g>
      ))}

      {RAIL_PADS.map(([x, y, ref]) => (
        <g key={ref} transform={`translate(${fx(x)} ${y})`}>
          <rect x="-9" y="-4" width="6" height="8" rx="1" fill="var(--color-line)" />
          <rect x="3" y="-4" width="6" height="8" rx="1" fill="var(--color-line)" />
          <text y="-9" textAnchor="middle" className="fill-subtle font-mono" fontSize="7" opacity="0.6">{ref}</text>
        </g>
      ))}

      {RAIL_SILK.map((s, i) => (
        <text key={i} transform={`translate(${fx(s.x)} ${s.y}) rotate(90)`} className="fill-subtle font-mono" fontSize="8" opacity="0.4" letterSpacing="0.5">
          {right ? RIGHT_SILK[i] : s.text}
        </text>
      ))}

      {/* Packets: slow, faint and glow-free so they stay in the background. */}
      {animate && (
        <g opacity="0.45">
          {traces.flatMap((t, i) =>
            (t.packets ?? []).map(([op, dur, begin]) => {
              const label = right ? RIGHT_OPS[op] : op;
              const w = label.length * 5 + 10;
              return (
                <g key={`${i}-${op}`}>
                  <rect x={-w / 2} y="-6.5" width={w} height="13" rx="2" fill="var(--color-bg)" stroke="var(--color-accent)" strokeOpacity="0.7" strokeWidth="1" />
                  <text textAnchor="middle" y="3" fontSize="8" className="fill-accent font-mono" fontWeight="600">{label}</text>
                  <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" keyPoints={right ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear">
                    <mpath href={`#rail-${side}-${i}`} />
                  </animateMotion>
                </g>
              );
            }),
          )}
        </g>
      )}
    </svg>
  );
}

// Free margin beside the 72rem (1152px) content column, minus a small gap.
const marginWidth = vw => Math.min(210, Math.max(0, (vw - 1152) / 2 - 8));

export function OpcodeRails() {
  const [animate, setAnimate] = useState(false);
  // null until mounted: the rails depend on the real viewport, so they aren't prerendered.
  const [vw, setVw] = useState(null);
  useEffect(() => {
    setAnimate(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const onResize = () => setVw(document.documentElement.clientWidth);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (vw === null) return null;
  const margin = marginWidth(vw);
  // Full board once there's room for it; otherwise a slim rail inside the
  // page's edge padding (20px on phones, 32px from 640px).
  const full = margin >= 96;
  const width = full ? margin : Math.min(Math.max(margin, vw >= 640 ? 22 : 13), 40);
  const RailKind = full ? Rail : SlimRail;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-50">
      <RailKind side="left" width={width} animate={animate} />
      <RailKind side="right" width={width} animate={animate} />
    </div>
  );
}

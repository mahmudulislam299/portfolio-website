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

const Via = ({ x, y, r = 4.5 }) => <circle cx={x} cy={y} r={r} stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="2" fill="var(--color-bg)" />;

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
        <circle key={y} cx={x} cy={y} r={r} stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.5" fill="var(--color-bg)" />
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
          <path id={`rail-${side}-${i}`} d={t.d} stroke="var(--color-trace)" strokeWidth="2.5" strokeLinejoin="round" />
          {t.pulse && <path d={t.d} pathLength="100" className="pcb-pulse" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity="0.5" style={{ "--dur": `${14 + i * 2}s`, "--delay": `${-i * 2.5}s` }} />}
          {t.via && <Via x={lastPoint(t.d)[0]} y={lastPoint(t.d)[1]} />}
          {t.start && <Via x={firstPoint(t.d)[0]} y={firstPoint(t.d)[1]} />}
        </g>
      ))}

      {RAIL_PADS.map(([x, y, ref]) => (
        <g key={ref} transform={`translate(${fx(x)} ${y})`}>
          <rect x="-9" y="-4" width="6" height="8" rx="1" fill="var(--color-trace)" />
          <rect x="3" y="-4" width="6" height="8" rx="1" fill="var(--color-trace)" />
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

// Rail layout for a viewport width: the full board once there's room for it,
// otherwise a slim rail inside the page's edge padding (20px on phones, 32px from 640px).
function railLayout(vw) {
  const margin = marginWidth(vw);
  const full = margin >= 96;
  return { full, width: full ? margin : Math.min(Math.max(margin, vw >= 640 ? 22 : 13), 40) };
}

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
  const { full, width } = railLayout(vw);
  const RailKind = full ? Rail : SlimRail;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 opacity-60">
      <RailKind side="left" width={width} animate={animate} />
      <RailKind side="right" width={width} animate={animate} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Trace field: copper tracks across the whole page, routed through the empty
// space between and around the content, never under it. Once the layout has
// settled it measures every line of text, image, control and card, then grows
// traces on a 24px grid (16px on phones) through the cells that stay clear of them: straight
// runs with 45° bends, vias and pads at the ends, the odd fine-pitch bus and a
// few slow pulses. Browser-only (nothing is prerendered); it redraws when the
// layout changes, and traces near the top stay put when content below changes.

const LANE = 8; // bus lane pitch in px
const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];

function seeded(a) {
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const painted = colour => colour !== "transparent" && !/[,/]\s*0\)$/.test(colour);

// Page-space rectangles of everything a trace must keep clear of. One walk over
// the page: a card, image or other filled box is recorded whole and its insides
// skipped (they're already covered), so only loose text is measured line by line.
function measureObstacles(skip) {
  const sx = window.scrollX, sy = window.scrollY, out = [];
  // A reveal block is drawn up to 12px low while it waits or slides in
  // (translateY in index.css), so its boxes are recorded where it will end up:
  // its current offset is read from the transform, once per block.
  const offsets = new Map();
  const offsetOf = node => {
    const host = node.closest("[data-reveal]");
    if (!host) return 0;
    if (!offsets.has(host)) {
      const tf = getComputedStyle(host).transform;
      offsets.set(host, tf && tf !== "none" ? new DOMMatrixReadOnly(tf).m42 : 0);
    }
    return offsets.get(host);
  };
  let shift = 0;
  const add = (l, t, r, b) => { if (r > l && b > t) out.push([l + sx, t + sy - shift, r + sx, b + sy - shift]); };
  const bigArea = window.innerWidth * window.innerHeight * 0.6;
  const range = document.createRange();
  const { FILTER_REJECT: REJECT, FILTER_SKIP: SKIP } = NodeFilter;

  const visit = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue.trim()) {
        shift = offsetOf(node.parentElement);
        range.selectNodeContents(node);
        for (const r of range.getClientRects()) add(r.left, r.top, r.right, r.bottom);
      }
      return SKIP;
    }
    const el = node;
    if (el === skip || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) return REJECT;
    const cs = getComputedStyle(el);
    // The navbar and the rails are fixed: they don't scroll with the traces.
    if (cs.display === "none" || cs.position === "fixed") return REJECT;
    const r = el.getBoundingClientRect();
    // Blurred glows are soft background light, not content.
    if (!r.width || !r.height || cs.visibility === "hidden" || cs.filter.includes("blur")) return SKIP;
    shift = offsetOf(el);
    if (/^(IMG|svg|VIDEO|CANVAS|INPUT|TEXTAREA|SELECT|BUTTON|IFRAME|PICTURE)$/.test(el.tagName) && cs.display !== "contents") { add(r.left, r.top, r.right, r.bottom); return REJECT; }
    const side = k => parseFloat(cs[`border${k}Width`]) > 0 && painted(cs[`border${k}Color`]);
    const [t, rt, b, l] = ["Top", "Right", "Bottom", "Left"].map(side);
    const fill = painted(cs.backgroundColor) || cs.backgroundImage !== "none";
    if ((t && rt && b && l) || (fill && r.width * r.height < bigArea)) { add(r.left, r.top, r.right, r.bottom); return REJECT; }
    if (t) add(r.left, r.top, r.right, r.top + 1);
    if (b) add(r.left, r.bottom - 1, r.right, r.bottom);
    if (l) add(r.left, r.top, r.left + 1, r.bottom);
    if (rt) add(r.right - 1, r.top, r.right, r.bottom);
    return SKIP;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, { acceptNode: visit });
  while (walker.nextNode());
  return out;
}

// Miter offset of a polyline made of 45° segments.
function offsetLine(p, d) {
  const normal = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); return [-dy / len, dx / len]; };
  return p.map((pt, i) => {
    const n1 = i > 0 ? normal(p[i - 1], pt) : null;
    const n2 = i < p.length - 1 ? normal(pt, p[i + 1]) : null;
    const [a, b] = !n1 ? [n2, n2] : !n2 ? [n1, n1] : [n1, n2];
    const k = d / (1 + a[0] * b[0] + a[1] * b[1]);
    return [pt[0] + (a[0] + b[0]) * k, pt[1] + (a[1] + b[1]) * k];
  });
}

function routeTraces(W, H, obstacles, rail) {
  // Phones get a finer grid, because the free space there is narrow strips between blocks.
  const narrow = W < 640;
  const cell = narrow ? 16 : 24;
  const clear = narrow ? 12 : 16; // minimum gap between a trace's centre line and any content
  const cols = Math.floor(W / cell), rows = Math.ceil(H / cell);
  const ox = (W - cols * cell) / 2;
  const grid = new Uint8Array(cols * rows); // 0 free, 1 near content, 2 taken by a trace
  const wide = new Uint8Array(cols * rows); // 1 = too close to content for a bus
  const mark = (arr, clear, l, t, r, b) => {
    const c0 = Math.max(0, Math.ceil((l - clear - ox) / cell - 0.5)), c1 = Math.min(cols - 1, Math.floor((r + clear - ox) / cell - 0.5));
    const r0 = Math.max(0, Math.ceil((t - clear) / cell - 0.5)), r1 = Math.min(rows - 1, Math.floor((b + clear) / cell - 0.5));
    if (c0 > c1) return;
    for (let y = r0; y <= r1; y++) arr.fill(1, y * cols + c0, y * cols + c1 + 1);
  };
  const blocked = [...obstacles, [0, 0, rail, H], [W - rail, 0, W, H]];
  for (const o of blocked) { mark(grid, clear, ...o); mark(wide, clear + 10, ...o); }

  const free = (c, r) => c >= 0 && r >= 0 && c < cols && r < rows && grid[r * cols + c] === 0;
  const canStep = (c, r, k) => {
    const [dx, dy] = DIRS[k];
    return free(c + dx, r + dy) && (k % 2 === 0 || (free(c + dx, r) && free(c, r + dy)));
  };
  const px = ([c, r]) => [ox + (c + 0.5) * cell, (r + 0.5) * cell];
  const cellAt = ([x, y]) => {
    const c = Math.floor((x - ox) / cell), r = Math.floor(y / cell);
    return c >= 0 && r >= 0 && c < cols && r < rows ? r * cols + c : -1;
  };

  function grow(c, r, rand) {
    // Mostly horizontal starts on phones, where the gaps run across the page.
    let d = narrow && rand() < 0.8 ? (rand() < 0.5 ? 0 : 4) : 2 * Math.floor(rand() * 4);
    const target = 6 + Math.floor(rand() * 30);
    const cells = [r * cols + c];
    grid[cells[0]] = 2;
    const pts = [[c, r]];
    let run = 0;
    for (let i = 0; i < target; i++) {
      let nd = d;
      if (d % 2) { if (run >= 1 + Math.floor(rand() * 2)) nd = (d + (rand() < 0.5 ? 1 : 7)) % 8; }
      else if (run >= 3 && rand() < 0.15) nd = (d + (rand() < 0.5 ? 1 : 7)) % 8;
      if (!canStep(c, r, nd)) {
        const turns = [(d + 1) % 8, (d + 7) % 8].filter(k => canStep(c, r, k));
        if (nd !== d || !turns.length || run < 2) break;
        nd = turns[Math.floor(rand() * turns.length)];
      }
      if (nd !== d) { if (run) pts.push([c, r]); d = nd; run = 0; }
      c += DIRS[d][0]; r += DIRS[d][1]; run++;
      const k = r * cols + c;
      grid[k] = 2;
      cells.push(k);
    }
    pts.push([c, r]);
    if (cells.length < 5) { for (const k of cells) grid[k] = 0; return null; }

    const line = pts.map(px);
    const lanes = [line];
    if (cells.length >= 8 && rand() < 0.25 && cells.every(k => !wide[k])) {
      const own = new Set(cells);
      for (const d of [-LANE, LANE]) {
        const lane = offsetLine(line, d);
        const hits = [];
        let clear = true;
        for (let i = 1; i < lane.length && clear; i++) {
          const [a, b] = [lane[i - 1], lane[i]];
          const steps = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6);
          for (let s = 0; s <= steps; s++) {
            const k = cellAt([a[0] + ((b[0] - a[0]) * s) / steps, a[1] + ((b[1] - a[1]) * s) / steps]);
            if (k < 0 || grid[k] === 1 || (grid[k] === 2 && !own.has(k))) { clear = false; break; }
            hits.push(k);
          }
        }
        if (clear) { for (const k of hits) { grid[k] = 2; own.add(k); } lanes.push(lane); }
      }
    }
    const ends = [rand(), rand()].map(v => (lanes.length > 1 ? "pad" : v < 0.6 ? "via" : v < 0.85 ? "pad" : null));
    return { lanes, ends, length: cells.length, y: line[0][1] };
  }

  // One possible trace per 4x4 block, seeded by the block's position and grown
  // top to bottom, so a layout change only reshuffles traces below it.
  const traces = [];
  const BLOCK = 4;
  for (let br = 0; br < rows; br += BLOCK) {
    for (let bc = 0; bc < cols; bc += BLOCK) {
      const rand = seeded(br * 7919 + bc * 104729 + 17);
      if (rand() > 0.75) continue;
      const c = bc + Math.floor(rand() * BLOCK), r = br + Math.floor(rand() * BLOCK);
      if (!free(c, r)) continue;
      const t = grow(c, r, rand);
      if (t) traces.push(t);
    }
  }
  let lastPulse = -Infinity;
  for (const t of traces) {
    if (t.length >= 14 && t.y - lastPulse > 520) { t.pulse = true; lastPulse = t.y; }
  }
  return traces;
}

const pathOf = pts => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

function TraceEnd({ at, kind, small }) {
  const [x, y] = at;
  if (kind === "via") return <circle cx={x} cy={y} r="3.5" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.5" fill="var(--color-bg)" />;
  if (kind === "pad") { const s = small ? 5 : 7; return <rect x={x - s / 2} y={y - s / 2} width={s} height={s} rx="1" fill="var(--color-trace)" />; }
  return null;
}

export function TraceField() {
  const ref = useRef(null);
  const [board, setBoard] = useState(null);

  useEffect(() => {
    const root = document.getElementById("root");
    const pulses = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer, lastW = 0;
    const draw = () => {
      const start = performance.now();
      const W = document.documentElement.clientWidth;
      lastW = W;
      const H = Math.ceil(root.getBoundingClientRect().bottom + window.scrollY);
      const obstacles = measureObstacles(ref.current);
      setBoard({ W, H, pulses, traces: routeTraces(W, H, obstacles, railLayout(W).width) });
      performance.measure("trace-field", { start }); // visible in DevTools > Performance
    };
    // Measuring walks the page, so it waits for a quiet moment: 700ms
    // after the last layout change, then the browser's next idle period.
    const idle = window.requestIdleCallback ? cb => window.requestIdleCallback(cb, { timeout: 2000 }) : cb => setTimeout(cb, 0);
    const schedule = () => { clearTimeout(timer); timer = setTimeout(() => idle(draw), 700); };
    schedule();
    document.fonts?.ready.then(schedule);
    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(schedule) : null;
    observer?.observe(root);
    // Height changes reach the ResizeObserver; a phone's address bar showing
    // or hiding only changes the viewport height, so it needs no redraw.
    const onResize = () => { if (document.documentElement.clientWidth !== lastW) schedule(); };
    window.addEventListener("resize", onResize);
    return () => { clearTimeout(timer); observer?.disconnect(); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 -z-10 overflow-hidden" style={board ? { width: board.W, height: board.H } : undefined}>
      {board && (
        <svg width={board.W} height={board.H} fill="none">
          {board.traces.map((t, i) => (
            <g key={i}>
              {t.lanes.map((lane, j) => (
                <path key={j} d={pathOf(lane)} stroke="var(--color-trace)" strokeWidth={t.lanes.length > 1 ? 1.5 : 2} strokeLinejoin="round" strokeLinecap="round" />
              ))}
              {board.pulses && t.pulse && (
                <path d={pathOf(t.lanes[0])} pathLength="100" className="pcb-pulse" stroke="var(--color-accent)" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" style={{ "--dur": `${12 + (i % 5) * 2}s`, "--delay": `${-(i % 7) * 1.7}s` }} />
              )}
              {t.lanes.map((lane, j) => (
                <g key={`e${j}`}>
                  <TraceEnd at={lane[0]} kind={t.ends[0]} small={t.lanes.length > 1} />
                  <TraceEnd at={lane[lane.length - 1]} kind={t.ends[1]} small={t.lanes.length > 1} />
                </g>
              ))}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

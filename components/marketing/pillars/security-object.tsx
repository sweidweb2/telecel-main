"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

import { RenderDefs, kit } from "./render-kit";

const K = kit("sec");

/* ------------------------------------------------------------------ */
/* Data (names match constants/service-pillars.ts → cybersecurity)     */
/* ------------------------------------------------------------------ */

type Station = {
  key: string;
  name: string;
  body: string;
  actsAt: string;
};

/** Rings, outside in. Penetration testing is the probe, listed last. */
const STATIONS: readonly Station[] = [
  {
    key: "connectivity",
    name: "Secure connectivity",
    body: "Encrypted tunnels and access policy between your sites, clouds and users. It decides who can reach what, and over which path.",
    actsAt: "Links between sites, clouds and remote users",
  },
  {
    key: "prevention",
    name: "Prevention",
    body: "Firewalls, filtering and endpoint controls that block known threats before they reach your systems. Gates on every way in.",
    actsAt: "The network edge and each endpoint",
  },
  {
    key: "monitoring",
    name: "Threat monitoring",
    body: "Logs and traffic from across the estate are watched for signs of attack, and analysts respond to what gets through. Prevention misses things; this layer is for those.",
    actsAt: "Inside the network, on logs and traffic",
  },
  {
    key: "pentest",
    name: "Penetration testing",
    body: "Specialists attack your setup on a schedule or on demand, ring by ring from the outside in, to find gaps before someone else does. Findings come back as a report with fixes.",
    actsAt: "Every layer, tested in turn",
  },
] as const;

const STATION_COUNT = STATIONS.length;
const RING_COUNT = 3;
const PENTEST_INDEX = 3;

/* ------------------------------------------------------------------ */
/* Geometry (SVG user units)                                           */
/* ------------------------------------------------------------------ */

type ViewBox = { x: number; y: number; w: number; h: number };
/** Cropped to the drawing: probe on the left, leader labels on top. */
const VB_DESKTOP: ViewBox = { x: 18, y: 26, w: 612, h: 354 };
/** Phones drop the labels, so the top band is cropped away too. */
const VB_PHONE: ViewBox = { x: 18, y: 104, w: 594, h: 276 };
const LABEL_SIZE = 11;
const LABEL_X = 430;
/** Leaders leave each ring at its back-right shoulder. */
const LEADER_DEG = -75;
const CX = 360;
const CY = 240;
/** Ring radii, outside in. Iso ellipse: ry = r / 2. */
const RADII = [230, 165, 100] as const;
const CORE_R = 40;
const WALL = 12;
const CORE_WALL = 22;
/** Probe tip at rest, just outside the outer ring's left edge. */
const PROBE_REST_TIP = CX - RADII[0] - 16;
const PROBE_LEN = 96;
const PROBE_STEP_MS = 650;

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const MONO_LABEL = "font-mono text-[0.6875rem] uppercase tracking-[0.14em]";

/** ring: index into RADII, or -1 for the core. Stacked top-down, inner first. */
const LABELS = [
  { ring: -1, r: CORE_R, y: 40, text: "YOUR NETWORK" },
  { ring: 2, r: RADII[2], y: 60, text: "03 THREAT MONITORING" },
  { ring: 1, r: RADII[1], y: 80, text: "02 PREVENTION" },
  { ring: 0, r: RADII[0], y: 100, text: "01 SECURE CONNECTIVITY" },
] as const;

function pt(r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  // rounded so server and client render the same attribute strings
  const round = (v: number) => Math.round(v * 100) / 100;
  return {
    x: round(CX + r * Math.cos(a)),
    y: round(CY + (r / 2) * Math.sin(a)),
  };
}

function wallPath(r: number, h: number) {
  const ry = r / 2;
  return `M ${CX - r} ${CY} A ${r} ${ry} 0 0 0 ${CX + r} ${CY} L ${CX + r} ${CY + h} A ${r} ${ry} 0 0 1 ${CX - r} ${CY + h} Z`;
}

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

const PHONE_QUERY = "(max-width: 639px)";

function subscribePhone(callback: () => void) {
  const query = window.matchMedia(PHONE_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useIsPhone() {
  return useSyncExternalStore(
    subscribePhone,
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Ring glyphs: where each layer acts                                  */
/* ------------------------------------------------------------------ */

function ConnectivityGlyphs({ r }: { r: number }) {
  return (
    <>
      {/* Packets riding the encrypted link */}
      <ellipse
        cx={CX}
        cy={CY}
        rx={r}
        ry={r / 2}
        fill="none"
        stroke="white"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="3 21"
        className="secobj-dash"
      />
      {/* Sites on the ring */}
      {[35, 145, 215, 325].map((deg) => {
        const p = pt(r, deg);
        return (
          <rect
            key={deg}
            x={p.x - 5}
            y={p.y - 5}
            width={10}
            height={10}
            fill="var(--night)"
            stroke="white"
            strokeWidth={1.5}
          />
        );
      })}
    </>
  );
}

function PreventionGlyphs({ r }: { r: number }) {
  return (
    <>
      {/* Gates across every way in */}
      {[20, 65, 115, 160, 200, 245, 295, 340].map((deg) => {
        const a = pt(r - 9, deg);
        const b = pt(r + 9, deg);
        return (
          <line
            key={deg}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="white"
            strokeWidth={2}
            strokeLinecap="round"
          />
        );
      })}
      {/* Known-bad traffic stopped at a gate */}
      {[230, 310].map((deg) => {
        const from = pt(r + 52, deg);
        const stop = pt(r + 13, deg);
        return (
          <g key={deg}>
            <line
              x1={from.x}
              y1={from.y}
              x2={stop.x}
              y2={stop.y}
              stroke="white"
              strokeOpacity={0.6}
              strokeWidth={1.25}
              strokeDasharray="3 4"
            />
            <path
              d={`M ${stop.x - 4} ${stop.y - 4} L ${stop.x + 4} ${stop.y + 4} M ${stop.x + 4} ${stop.y - 4} L ${stop.x - 4} ${stop.y + 4}`}
              stroke="var(--brand-on-night)"
              strokeWidth={1.75}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </>
  );
}

function MonitoringGlyphs({ r }: { r: number }) {
  return (
    <>
      {[30, 90, 150, 215, 325].map((deg, i) => {
        const p = pt(r, deg);
        return (
          <g key={deg}>
            <circle
              cx={p.x}
              cy={p.y}
              r={4}
              fill="none"
              stroke="white"
              strokeWidth={1.25}
              className="secobj-ping"
              style={{ animationDelay: `${i * 320}ms` }}
            />
            <circle
              cx={p.x}
              cy={p.y}
              r={3.5}
              fill="white"
              stroke="var(--night)"
              strokeWidth={1}
            />
          </g>
        );
      })}
    </>
  );
}

const GLYPHS = [ConnectivityGlyphs, PreventionGlyphs, MonitoringGlyphs];

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function SecurityObject({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const isPhone = useIsPhone();
  const vb = isPhone ? VB_PHONE : VB_DESKTOP;
  const vbStr = `${vb.x} ${vb.y} ${vb.w} ${vb.h}`;
  const origin = `${((CX - vb.x) / vb.w) * 100}% ${((CY - vb.y) / vb.h) * 100}%`;
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timersRef = useRef<number[]>([]);
  const introStartedRef = useRef(false);

  const [active, setActive] = useState(0);
  /** -1 rest, 0..2 probing ring i, 3 done. */
  const [probeStep, setProbeStep] = useState(-1);
  const [seen, setSeen] = useState(false);
  const [inView, setInView] = useState(false);
  const [introDone, setIntroDone] = useState(false);

  const clearTimers = useCallback(() => {
    const timers = timersRef.current;
    timers.forEach((id) => window.clearTimeout(id));
    timers.length = 0;
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    const timers = timersRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && !introStartedRef.current) {
          introStartedRef.current = true;
          setSeen(true);
          timers.push(window.setTimeout(() => setIntroDone(true), 1000));
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach((id) => window.clearTimeout(id));
      timers.length = 0;
    };
  }, []);

  const select = useCallback(
    (index: number) => {
      clearTimers();
      setActive(index);
      if (index !== PENTEST_INDEX) {
        setProbeStep(-1);
        return;
      }
      if (reduced) {
        setProbeStep(RING_COUNT);
        return;
      }
      setProbeStep(0);
      for (let step = 1; step <= RING_COUNT; step += 1) {
        timersRef.current.push(
          window.setTimeout(() => setProbeStep(step), step * PROBE_STEP_MS),
        );
      }
    },
    [clearTimers, reduced],
  );

  const focusIndex = (index: number) => {
    const next = ((index % STATION_COUNT) + STATION_COUNT) % STATION_COUNT;
    select(next);
    buttonRefs.current[next]?.focus();
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusIndex(index + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusIndex(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusIndex(STATION_COUNT - 1);
    }
  };

  const entered = reduced || seen;
  const isPentest = active === PENTEST_INDEX;
  const running = inView && !reduced;
  const station = STATIONS[active];
  const probeRing = Math.min(Math.max(probeStep, 0), RING_COUNT - 1);
  const probeDx = probeStep >= 0 ? CX - RADII[probeRing] - PROBE_REST_TIP : 0;

  const caption = isPentest
    ? probeStep >= RING_COUNT
      ? "Penetration testing: each layer tested from the outside in. Findings go into a report with fixes."
      : `Penetration testing: probing ${STATIONS[probeRing].name}, ring ${probeRing + 1} of ${RING_COUNT}.`
    : `${station.name}, ring ${active + 1} of ${RING_COUNT} from the outside${
        active > 0 ? ", outer rings peeled back" : ""
      }. Acts at: ${station.actsAt.toLowerCase()}.`;

  const transition = (props: string, delayMs = 0): CSSProperties =>
    reduced
      ? { transition: "none" }
      : {
          transitionProperty: props,
          transitionDuration: "600ms",
          transitionTimingFunction: EASE,
          transitionDelay: introDone ? "0ms" : `${delayMs}ms`,
        };

  const ringLayerStyle = (j: number): CSSProperties => {
    const depth = active - j;
    const peeled = !isPentest && depth > 0;
    let transform = "none";
    let opacity = 1;
    if (!entered) {
      transform = "scale(0.9)";
      opacity = 0;
    } else if (peeled) {
      transform = `translateY(${-6 - 6 * depth}%) scale(${1 + 0.05 * depth})`;
      opacity = depth === 1 ? 0.2 : 0.1;
    }
    return {
      transform,
      opacity,
      transformOrigin: origin,
      ...transition("transform, opacity", 120 + (RING_COUNT - 1 - j) * 110),
    };
  };

  const fade = (on: boolean, delayMs = 0): CSSProperties => ({
    opacity: on ? 1 : 0,
    ...transition("opacity", delayMs),
  });

  const pentestStatus = (j: number) => {
    if (probeStep > j || probeStep >= RING_COUNT) return "tested";
    if (probeStep === j) return "testing";
    return "queued";
  };

  return (
    <div
      ref={rootRef}
      className={cn(
        "secobj relative w-full text-white",
        running && "secobj-run",
        className,
      )}
    >
      <style>{`
        @keyframes secobj-dash { to { stroke-dashoffset: -48; } }
        @keyframes secobj-ping {
          0% { transform: scale(1); opacity: 0.9; }
          100% { transform: scale(3.2); opacity: 0; }
        }
        .secobj .secobj-ping { transform-box: fill-box; transform-origin: center; opacity: 0; }
        .secobj-run .secobj-dash { animation: secobj-dash 1600ms linear infinite; }
        .secobj-run .secobj-ping { animation: secobj-ping 1600ms cubic-bezier(0.22, 1, 0.36, 1) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .secobj .secobj-dash, .secobj .secobj-ping { animation: none !important; }
        }
      `}</style>

      <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
        {/* ---------------- Visual ---------------- */}
        <div className="min-w-0">
          <div
            aria-hidden
            className="relative w-full"
            style={{ aspectRatio: `${vb.w} / ${vb.h}` }}
          >
            {/* Core: your network */}
            <svg
              viewBox={vbStr}
              className="absolute inset-0 h-full w-full overflow-visible"
              style={{
                opacity: entered ? 1 : 0,
                ...transition("opacity", 0),
              }}
            >
              <RenderDefs prefix="sec" />
              {/* ground shadow and light pool under the whole stack */}
              <ellipse
                cx={CX}
                cy={CY + WALL + 22}
                rx={RADII[0] + 18}
                ry={RADII[0] / 2 + 6}
                fill="#000000"
                opacity={0.55}
                style={{ filter: "blur(14px)" }}
              />
              <ellipse
                cx={CX}
                cy={CY}
                rx={RADII[1]}
                ry={RADII[1] / 2}
                fill={K.halo}
              />
              <path
                d={wallPath(CORE_R, CORE_WALL)}
                fill={K.metalV}
                stroke="white"
                strokeOpacity={0.55}
                strokeWidth={1.25}
              />
              <ellipse
                cx={CX}
                cy={CY}
                rx={CORE_R}
                ry={CORE_R / 2}
                fill={K.panel}
                stroke="white"
                strokeWidth={1.5}
                filter={K.softGlow}
              />
              {/* Racks inside the core, with live LEDs */}
              {[-14, 0, 14].map((dx) => (
                <g key={dx}>
                  <rect
                    x={CX + dx - 4}
                    y={CY - 9}
                    width={8}
                    height={12}
                    rx={1}
                    fill={K.metal}
                    stroke="white"
                    strokeOpacity={0.6}
                    strokeWidth={1}
                  />
                  <circle
                    cx={CX + dx}
                    cy={CY - 5}
                    r={1.2}
                    fill="var(--brand)"
                    filter={K.glow}
                  />
                </g>
              ))}
            </svg>

            {/* Rings, inner first so the outer ring paints on top */}
            {[2, 1, 0].map((j) => {
              const r = RADII[j];
              const isActive = active === j;
              const dim = !isPentest && j > active;
              const Glyphs = GLYPHS[j];
              const tested = isPentest && probeStep >= j;
              const contact = { x: CX - r, y: CY };
              return (
                <div
                  key={STATIONS[j].key}
                  className="absolute inset-0"
                  style={ringLayerStyle(j)}
                >
                  <svg
                    viewBox={vbStr}
                    className="h-full w-full overflow-visible"
                  >
                    {/* Wall */}
                    <path
                      d={wallPath(r, WALL)}
                      fill={K.metal}
                      stroke="white"
                      strokeOpacity={dim ? 0.2 : 0.42}
                      strokeWidth={1}
                    />
                    <path
                      d={wallPath(r, WALL)}
                      fill={K.red}
                      fillOpacity={0.85}
                      stroke="none"
                      filter={K.glow}
                      style={fade(isActive)}
                    />
                    {/* Rim: white and red copies crossfade */}
                    <ellipse
                      cx={CX}
                      cy={CY}
                      rx={r}
                      ry={r / 2}
                      fill="none"
                      stroke="white"
                      strokeWidth={1.25}
                      style={{
                        ...fade(!isActive),
                        opacity: isActive ? 0 : dim ? 0.4 : 0.8,
                      }}
                    />
                    <ellipse
                      cx={CX}
                      cy={CY}
                      rx={r}
                      ry={r / 2}
                      fill="none"
                      stroke="var(--brand)"
                      strokeWidth={2.5}
                      filter={K.glow}
                      style={fade(isActive)}
                    />
                    {/* Where it acts */}
                    <g style={fade(isActive, 200)}>
                      <Glyphs r={r} />
                    </g>
                    {/* Pen-test contact mark */}
                    <rect
                      x={contact.x - 5}
                      y={contact.y - 5}
                      width={10}
                      height={10}
                      fill="var(--brand)"
                      stroke="var(--night)"
                      strokeWidth={1.5}
                      transform={`rotate(45 ${contact.x} ${contact.y})`}
                      style={fade(tested)}
                    />
                  </svg>
                </div>
              );
            })}

            {/* Probe: penetration testing */}
            <svg
              viewBox={vbStr}
              className="absolute inset-0 h-full w-full overflow-visible"
              style={{
                opacity: entered ? (isPentest ? 1 : 0.45) : 0,
                ...transition("opacity", 450),
              }}
            >
              <g
                style={{
                  transform: `translateX(${probeDx}px)`,
                  ...(reduced
                    ? { transition: "none" }
                    : {
                        transition: `transform 500ms ${EASE}`,
                      }),
                }}
              >
                <line
                  x1={PROBE_REST_TIP - PROBE_LEN}
                  y1={CY}
                  x2={PROBE_REST_TIP - 9}
                  y2={CY}
                  stroke="white"
                  strokeWidth={1.5}
                  strokeDasharray="5 5"
                  style={fade(!isPentest)}
                />
                <line
                  x1={PROBE_REST_TIP - PROBE_LEN}
                  y1={CY}
                  x2={PROBE_REST_TIP - 9}
                  y2={CY}
                  stroke="var(--brand-on-night)"
                  strokeWidth={1.75}
                  strokeDasharray="5 5"
                  filter={K.glow}
                  style={fade(isPentest)}
                />
                <path
                  d={`M ${PROBE_REST_TIP} ${CY} L ${PROBE_REST_TIP - 11} ${CY - 6} L ${PROBE_REST_TIP - 11} ${CY + 6} Z`}
                  fill={isPentest ? "var(--brand)" : "white"}
                />
                <text
                  x={PROBE_REST_TIP - PROBE_LEN}
                  y={CY - 12}
                  fill={isPentest ? "var(--brand-on-night)" : "white"}
                  fontSize={LABEL_SIZE}
                  letterSpacing="0.14em"
                  className="font-mono max-sm:hidden"
                >
                  PEN TEST
                </text>
              </g>
            </svg>

            {/* Labels on leaders, static so peeled rings never carry them off */}
            <svg
              viewBox={vbStr}
              className="absolute inset-0 h-full w-full overflow-visible max-sm:hidden"
              style={{
                opacity: entered ? 1 : 0,
                ...transition("opacity", 500),
              }}
            >
              {LABELS.map((label) => {
                const isActive = label.ring === active;
                const peeled =
                  !isPentest && label.ring >= 0 && label.ring < active;
                const anchor = pt(label.r, LEADER_DEG);
                const elbowY = label.y - 4;
                return (
                  <g
                    key={label.text}
                    style={{
                      opacity: peeled ? 0.35 : 1,
                      ...transition("opacity"),
                    }}
                  >
                    <path
                      d={`M ${anchor.x} ${anchor.y} L ${anchor.x} ${elbowY} L ${LABEL_X - 6} ${elbowY}`}
                      fill="none"
                      stroke="white"
                      strokeOpacity={0.35}
                      strokeWidth={1}
                    />
                    <circle
                      cx={anchor.x}
                      cy={anchor.y}
                      r={2.5}
                      fill={isActive ? "var(--brand)" : "white"}
                    />
                    <text
                      x={LABEL_X}
                      y={label.y}
                      fill={isActive ? "var(--brand-on-night)" : "white"}
                      fillOpacity={isActive ? 1 : 0.85}
                      stroke="var(--night)"
                      strokeWidth={4}
                      fontSize={LABEL_SIZE}
                      letterSpacing="0.14em"
                      className="font-mono"
                      style={{ paintOrder: "stroke" }}
                    >
                      {label.text}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <p aria-live="polite" className="sr-only">
            {caption}
          </p>
        </div>

        {/* ---------------- Stations + explanation ---------------- */}
        <div className="min-w-0">
          <p className={cn(MONO_LABEL, "text-white/60")}>Peel the perimeter</p>

          <div
            role="group"
            aria-label="Security layers, outside in"
            className="mt-4 border-t border-white/15"
          >
            <ol>
              {STATIONS.map((s, index) => {
                const isActive = index === active;
                return (
                  <li key={s.key} className="border-b border-white/15">
                    <button
                      ref={(node) => {
                        buttonRefs.current[index] = node;
                      }}
                      type="button"
                      aria-pressed={isActive}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => select(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={cn(
                        "flex min-h-12 w-full items-center gap-4 px-1 py-3 text-left transition-colors duration-200",
                        FOCUS_RING,
                        isActive
                          ? "text-white"
                          : "text-white/60 hover:text-white",
                      )}
                    >
                      <span
                        className={cn(
                          MONO_LABEL,
                          isActive
                            ? "text-[var(--brand-on-night)]"
                            : "text-white/45",
                        )}
                      >
                        {`0${index + 1}`}
                      </span>
                      <span className="flex-1 font-heading text-lg tracking-tight">
                        {s.name}
                      </span>
                      <span
                        className={cn(
                          "size-2 shrink-0 bg-[var(--brand)] transition-opacity duration-200",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                    </button>

                    {/* Phones: explanation inline under the selected station */}
                    {isActive ? (
                      <div className="pb-4 pl-10 pr-1 sm:hidden">
                        <p className="text-sm leading-6 text-white/75">
                          {s.body}
                        </p>
                        <p className={cn(MONO_LABEL, "mt-2 text-white/50")}>
                          Acts at: {s.actsAt}
                        </p>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Tablet and up: explanation panel */}
          <div
            key={station.key}
            className="mt-8 hidden min-h-[15rem] sm:block motion-safe:animate-[fade-in-up_300ms_var(--ease-standard)_both]"
          >
            <p className={cn(MONO_LABEL, "text-[var(--brand-on-night)]")}>
              {isPentest ? "Test" : `Ring ${active + 1} of ${RING_COUNT}`}
            </p>
            <h3 className="mt-2 font-heading text-3xl tracking-tight">
              {station.name}
            </h3>
            <p className="mt-3 max-w-md text-base leading-7 text-white/75">
              {station.body}
            </p>
            <p className={cn(MONO_LABEL, "mt-4 text-white/50")}>
              Acts at: {station.actsAt}
            </p>

            {isPentest ? (
              <ul className="mt-5 max-w-md border-t border-white/15">
                {STATIONS.slice(0, RING_COUNT).map((s, j) => {
                  const status = pentestStatus(j);
                  return (
                    <li
                      key={s.key}
                      className="flex items-center justify-between gap-3 border-b border-white/15 py-2"
                    >
                      <span className="text-sm text-white/80">{s.name}</span>
                      <span
                        className={cn(
                          MONO_LABEL,
                          status === "queued"
                            ? "text-white/40"
                            : "text-[var(--brand-on-night)]",
                        )}
                      >
                        {status}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

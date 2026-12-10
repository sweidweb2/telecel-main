"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ChangeEvent,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react";
import {
  AppWindowIcon,
  Building2Icon,
  CableIcon,
  CodeXmlIcon,
  RadioTowerIcon,
  RouteIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  SplitIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { RenderDefs, kit } from "./render-kit";

const K = kit("ivm");

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

/*
 * Station order follows the physical path a message or call takes, not the
 * subServices order in constants/service-pillars.ts. Sub-service names are
 * used as the "Service" tag where one applies.
 */

type Station = {
  key: string;
  name: string;
  /** Sub-service name from constants/service-pillars.ts, when one applies. */
  service?: string;
  icon: LucideIcon;
  text: string;
  /** Copy shown in the spoofed scenario (only up to the firewall). */
  spoofText?: string;
};

type Point = { x: number; y: number };

const VIEW_W = 800;
const VIEW_H = 380;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** How far along the path, past a station, the token rests (view units). */
const REST_OFFSET = 74;

const SMS_STATIONS: Station[] = [
  {
    key: "sender",
    name: "Sender app",
    service: "A2P messaging",
    icon: AppWindowIcon,
    text: "An app or business system writes the message, such as a one-time passcode or a delivery alert, and hands it to its messaging provider.",
    spoofText:
      "Someone writes a message under a forged sender ID, made to look like it comes from a bank or a known brand.",
  },
  {
    key: "api",
    name: "API / SMPP",
    service: "CPaaS",
    icon: CodeXmlIcon,
    text: "The message enters the platform over an HTTP API or an SMPP bind, carrying a sender ID and a destination number.",
    spoofText:
      "The forged message is submitted like any other, carrying a sender ID it has no right to use.",
  },
  {
    key: "firewall",
    name: "SMS Firewall",
    service: "SMS Firewall",
    icon: ShieldCheckIcon,
    text: "The firewall checks sender ID, origin and content against the operator's rules, and lets clean, paid-for traffic through.",
    spoofText:
      "The sender ID does not match where the message came from. The firewall flags it and drops it here, so it never gets a route.",
  },
  {
    key: "routing",
    name: "Routing",
    service: "A2P messaging",
    icon: SplitIcon,
    text: "Routing looks up which network the number belongs to and hands the message to a route that terminates there.",
  },
  {
    key: "operator",
    name: "Destination operator",
    icon: RadioTowerIcon,
    text: "The receiving mobile network takes the message on its SMSC and queues it for the subscriber.",
  },
  {
    key: "handset",
    name: "Handset",
    icon: SmartphoneIcon,
    text: "The message lands on the phone, and a delivery receipt travels back along the same path to the sender.",
  },
];

const VOICE_STATIONS: Station[] = [
  {
    key: "carrier-a",
    name: "Carrier A",
    service: "International voice",
    icon: Building2Icon,
    text: "A carrier has a call for a number abroad and hands it to a wholesale partner rather than building its own route there.",
  },
  {
    key: "interconnect",
    name: "Interconnect",
    service: "International voice",
    icon: CableIcon,
    text: "The call crosses an interconnect, a SIP or TDM link between the two carriers' switches, where it is signalled and rated.",
  },
  {
    key: "route",
    name: "Telecel Global route",
    service: "International voice",
    icon: RouteIcon,
    text: "Telecel Global carries the call on a route picked for that destination and keeps the call records both sides bill from.",
  },
  {
    key: "carrier-b",
    name: "Carrier B",
    service: "International voice",
    icon: RadioTowerIcon,
    text: "The destination carrier takes the call onto its network. This hand-off is called termination.",
  },
  {
    key: "handset",
    name: "Handset",
    icon: SmartphoneIcon,
    text: "The phone rings, and the call holds this path until either side hangs up.",
  },
];

/**
 * Two-row schematic: left to right across the top (labels above), then down
 * and back along the bottom (labels below), so the down-link is clear.
 */
const SMS_POINTS: Point[] = [
  { x: 110, y: 86 },
  { x: 400, y: 86 },
  { x: 690, y: 86 },
  { x: 690, y: 286 },
  { x: 400, y: 286 },
  { x: 110, y: 286 },
];

const VOICE_POINTS: Point[] = SMS_POINTS.slice(0, VOICE_STATIONS.length);
const TOP_ROW_Y = SMS_POINTS[0].y;

const FIREWALL_INDEX = SMS_STATIONS.findIndex((s) => s.key === "firewall");

type Scenario = "sms" | "spoof" | "voice";

const SCENARIOS: Array<{ key: Scenario; label: string; long: string }> = [
  { key: "sms", label: "A2P SMS", long: "A2P SMS" },
  { key: "spoof", label: "Spoofed SMS", long: "Spoofed SMS" },
  { key: "voice", label: "Wholesale voice call", long: "Wholesale voice call" },
];

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

function segmentLengths(points: Point[]) {
  const lengths: number[] = [];
  for (let i = 1; i < points.length; i += 1) {
    lengths.push(
      Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y),
    );
  }
  return lengths;
}

function cumulative(lengths: number[]) {
  const out = [0];
  for (const l of lengths) out.push(out[out.length - 1] + l);
  return out;
}

function pointAtDistance(points: Point[], lengths: number[], d: number) {
  let left = Math.max(0, d);
  for (let i = 0; i < lengths.length; i += 1) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const t = Math.min(1, left / lengths[i]);
      const a = points[i];
      const b = points[i + 1];
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    left -= lengths[i];
  }
  return points[0];
}

function toPath(points: Point[]) {
  return points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
}

/** Close match for cubic-bezier(0.22, 1, 0.36, 1). */
function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 4);
}

/* ------------------------------------------------------------------ */
/* Reduced motion                                                      */
/* ------------------------------------------------------------------ */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type MessagingObjectProps = {
  className?: string;
};

const MONO = "font-mono text-[0.6875rem] uppercase tracking-[0.14em]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * "Traffic sorter": a message (or a wholesale call) moves along a schematic
 * path. Pick a scenario, scrub the range or click a station. The SVG is
 * decorative; the radios, buttons, range and live caption carry meaning.
 */
export function MessagingObject({ className }: MessagingObjectProps) {
  const reduced = useReducedMotion();

  const [scenario, setScenario] = useState<Scenario>("sms");
  /** Where the visitor asked to be (float while scrubbing). */
  const [pos, setPos] = useState(0);
  /** Where the token is drawn right now (tweened). */
  const [display, setDisplay] = useState(0);
  const [inView, setInView] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);
  const displayRef = useRef(0);
  const deskRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const deskRadioRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const mobileRadioRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isVoice = scenario === "voice";
  const isSpoof = scenario === "spoof";
  const stations = isVoice ? VOICE_STATIONS : SMS_STATIONS;
  const points = isVoice ? VOICE_POINTS : SMS_POINTS;
  const count = stations.length;
  /** Last step the token can reach in this scenario. */
  const maxIndex = isSpoof ? FIREWALL_INDEX : count - 1;

  const lengths = segmentLengths(points);
  const cum = cumulative(lengths);
  const totalLength = cum[cum.length - 1];

  /** Token rests just past each station, on the line, never on a node. */
  const restAt = (i: number) =>
    i === count - 1 || (isSpoof && i === FIREWALL_INDEX)
      ? cum[i] - REST_OFFSET
      : cum[i] + REST_OFFSET;

  const clampedDisplay = Math.min(Math.max(display, 0), maxIndex);
  const lo = Math.floor(clampedDisplay);
  const hi = Math.min(lo + 1, maxIndex);
  const frac = clampedDisplay - lo;
  const travelled = restAt(lo) + (restAt(hi) - restAt(lo)) * frac;
  const token = pointAtDistance(points, lengths, travelled);

  const activeIndex = Math.min(Math.max(Math.round(pos), 0), maxIndex);
  const active = stations[activeIndex];
  const stopped = isSpoof && display >= FIREWALL_INDEX - 0.02;
  const settled = Math.abs(display - Math.round(display)) < 0.01;

  /* Intro once, then keep tracking visibility to pause the pulse. */
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const setDisplayNow = useCallback((value: number) => {
    cancelAnimationFrame(rafRef.current);
    displayRef.current = value;
    setDisplay(value);
  }, []);

  const animateTo = useCallback(
    (target: number, from?: number) => {
      cancelAnimationFrame(rafRef.current);
      const start = from ?? displayRef.current;
      if (reduced || start === target) {
        setDisplayNow(target);
        return;
      }
      const duration = Math.min(700, 260 + 110 * Math.abs(target - start));
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const value = start + (target - start) * easeOut(p);
        displayRef.current = value;
        setDisplay(value);
        if (p < 1) rafRef.current = requestAnimationFrame(step);
      };
      displayRef.current = start;
      setDisplay(start);
      rafRef.current = requestAnimationFrame(step);
    },
    [reduced, setDisplayNow],
  );

  const goTo = useCallback(
    (index: number) => {
      const next = Math.min(Math.max(index, 0), maxIndex);
      setPos(next);
      animateTo(next);
    },
    [animateTo, maxIndex],
  );

  const chooseScenario = (next: Scenario) => {
    if (next === scenario) return;
    setScenario(next);
    if (next === "spoof") {
      // One short, visitor-started run from the sender to the firewall.
      setPos(FIREWALL_INDEX);
      animateTo(FIREWALL_INDEX, 0);
      return;
    }
    setPos(0);
    setDisplayNow(0);
  };

  const onRadioKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: RefObject<Array<HTMLButtonElement | null>>,
  ) => {
    const n = SCENARIOS.length;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % n;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + n) % n;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = n - 1;
    if (next === null) return;
    event.preventDefault();
    chooseScenario(SCENARIOS[next].key);
    refs.current[next]?.focus();
  };

  /* Range: free scrub with the pointer, station steps with the keyboard. */
  const onRangeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = Math.min(Number(event.target.value), maxIndex);
    setPos(value);
    setDisplayNow(value);
  };

  const snap = () => {
    const nearest = Math.round(pos);
    if (nearest !== pos) goTo(nearest);
  };

  const onRangeKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: activeIndex + 1,
      ArrowUp: activeIndex + 1,
      PageUp: activeIndex + 1,
      ArrowLeft: activeIndex - 1,
      ArrowDown: activeIndex - 1,
      PageDown: activeIndex - 1,
      Home: 0,
      End: maxIndex,
    };
    if (event.key in keys) {
      event.preventDefault();
      goTo(keys[event.key]);
    }
  };

  const onStationKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: RefObject<Array<HTMLButtonElement | null>>,
  ) => {
    const n = maxIndex + 1;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % n;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = (index - 1 + n) % n;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = maxIndex;
    if (next === null) return;
    event.preventDefault();
    goTo(next);
    refs.current[next]?.focus();
  };

  const pad = (n: number) => String(n).padStart(2, "0");
  const stepLabel = `Step ${pad(activeIndex + 1)} of ${pad(count)}`;
  const scenarioLabel =
    SCENARIOS.find((s) => s.key === scenario)?.long ?? "A2P SMS";
  const copyFor = (s: Station) =>
    isSpoof && s.spoofText ? s.spoofText : s.text;
  const blockedHere = isSpoof && activeIndex === FIREWALL_INDEX;
  const caption = `${scenarioLabel}. ${stepLabel}: ${active.name}. ${copyFor(active)}${
    blockedHere ? " Blocked at SMS Firewall." : ""
  }`;

  const pathSpanLeft = (points[0].x / VIEW_W) * 100;
  const pathSpanRight = (Math.max(...points.map((p) => p.x)) / VIEW_W) * 100;

  return (
    <div
      ref={rootRef}
      data-in={inView ? "" : undefined}
      data-onscreen={onScreen ? "" : undefined}
      className={cn("ivm relative w-full text-white", className)}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          .ivm .ivm-draw { stroke-dashoffset: var(--ivm-len); transition: stroke-dashoffset 700ms ${EASE}; }
          .ivm[data-in] .ivm-draw { stroke-dashoffset: 0; }
          .ivm .ivm-rise { opacity: 0; transform: translateY(8px); transition: opacity 500ms ${EASE}, transform 500ms ${EASE}; transition-delay: var(--ivm-delay, 0ms); }
          .ivm[data-in] .ivm-rise { opacity: 1; transform: none; }
          .ivm .ivm-pulse { transform-box: fill-box; transform-origin: center; animation: ivm-pulse 1600ms ${EASE} infinite; animation-play-state: paused; }
          .ivm[data-onscreen] .ivm-pulse { animation-play-state: running; }
          .ivm .ivm-fade { transition: opacity 300ms ${EASE}; }
          .ivm .ivm-panel { animation: ivm-in 300ms ${EASE} both; }
        }
        @media (min-width: 1024px) {
          .ivm .ivm-grid { grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); align-items: center; }
        }
        .ivm .ivm-label-above { bottom: calc(100% + 10px); }
        .ivm .ivm-label-below { top: calc(100% + 10px); }
        @media (prefers-reduced-motion: reduce) {
          .ivm .ivm-pulse { display: none; }
        }
        @keyframes ivm-pulse {
          0% { opacity: 0.55; transform: scale(1); }
          100% { opacity: 0; transform: scale(1.7); }
        }
        @keyframes ivm-in {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }
      `}</style>

      {/* ---------- Desktop / tablet ---------- */}
      <div className="ivm-grid hidden gap-10 sm:grid lg:gap-14">
        <div className="min-w-0">
          <ScenarioSelector
            scenario={scenario}
            onChoose={chooseScenario}
            onKeyDown={onRadioKeyDown}
            refs={deskRadioRefs}
          />

          <div
            className="relative mt-2 w-full"
            style={{ aspectRatio: `${VIEW_W} / ${VIEW_H}` }}
          >
            <svg
              aria-hidden
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <RenderDefs prefix="ivm" />
              <ellipse
                cx={VIEW_W / 2}
                cy={VIEW_H / 2}
                rx={VIEW_W / 2}
                ry={VIEW_H / 1.6}
                fill={K.halo}
                opacity={0.5}
              />
              <PathArt
                variant={scenario}
                points={points}
                totalLength={totalLength}
                travelled={travelled}
                cutFrom={isSpoof ? cum[FIREWALL_INDEX] : null}
                stopped={stopped}
                token={token}
                showPulse={settled && !stopped}
              />
            </svg>

            {/* Station buttons sit on the path points, above the drawing. */}
            <ul
              className="absolute inset-0"
              aria-label={`${scenarioLabel} path`}
            >
              {stations.map((station, index) => {
                const p = points[index];
                const isActive = index === activeIndex;
                const isBlocked = index > maxIndex;
                const isGate = isSpoof && index === FIREWALL_INDEX;
                const labelAbove = p.y === TOP_ROW_Y;
                const Icon = station.icon;
                return (
                  <li
                    key={`${scenario}-${station.key}`}
                    className="ivm-rise absolute"
                    style={
                      {
                        left: `${(p.x / VIEW_W) * 100}%`,
                        top: `${(p.y / VIEW_H) * 100}%`,
                        "--ivm-delay": `${120 + index * 70}ms`,
                      } as CSSProperties
                    }
                  >
                    <button
                      ref={(node) => {
                        deskRefs.current[index] = node;
                      }}
                      type="button"
                      aria-pressed={isActive}
                      disabled={isBlocked}
                      aria-label={
                        isBlocked
                          ? `${pad(index + 1)} ${station.name}, not reached`
                          : `${pad(index + 1)} ${station.name}`
                      }
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => goTo(index)}
                      onKeyDown={(e) => onStationKeyDown(e, index, deskRefs)}
                      className={cn(
                        "group absolute top-0 left-0 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[14px] border bg-[linear-gradient(180deg,#26262a_0%,#141416_100%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_14px_28px_-14px_rgb(0_0_0/0.95)] transition-[border-color,opacity,box-shadow] duration-200",
                        isBlocked ? "cursor-not-allowed" : "cursor-pointer",
                        isGate
                          ? "border-[var(--brand)] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_0_26px_-4px_rgb(227_37_38/0.75)]"
                          : isActive
                            ? "border-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16),0_0_0_4px_rgb(227_37_38/0.18),0_0_30px_-6px_rgb(227_37_38/0.7)]"
                            : "border-white/15 hover:border-white/40",
                        FOCUS,
                      )}
                      style={{ transitionTimingFunction: EASE }}
                    >
                      <Icon
                        className={cn(
                          "size-6",
                          isBlocked ? "text-white/25" : "text-white/85",
                        )}
                        strokeWidth={1.5}
                        aria-hidden
                      />
                      <span
                        aria-hidden
                        className={cn(
                          MONO,
                          "absolute left-1/2 w-36 -translate-x-1/2 text-center leading-4 transition-colors duration-200",
                          labelAbove ? "ivm-label-above" : "ivm-label-below",
                          isActive ? "text-white" : "text-white/55",
                          isBlocked && "text-white/30",
                        )}
                        style={{ transitionTimingFunction: EASE }}
                      >
                        <span className="text-white/40">{pad(index + 1)} </span>
                        {station.name}
                        {isBlocked ? (
                          <span className="block text-white/30">
                            Not reached
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Scrubber spans exactly the path width, right under it. */}
          <div
            className="relative"
            style={{
              marginLeft: `${pathSpanLeft}%`,
              marginRight: `${100 - pathSpanRight}%`,
            }}
          >
            <input
              type="range"
              min={0}
              max={count - 1}
              step="any"
              value={pos}
              aria-label={`Move the ${isVoice ? "call" : "message"} along the path`}
              aria-valuetext={`${stepLabel}: ${active.name}${
                blockedHere ? ", blocked at SMS Firewall" : ""
              }`}
              onChange={onRangeChange}
              onKeyDown={onRangeKeyDown}
              onPointerUp={snap}
              onBlur={snap}
              className={cn(
                "block h-11 w-full cursor-pointer accent-[var(--brand)]",
                FOCUS,
              )}
            />
            <div
              aria-hidden
              className={cn(MONO, "flex justify-between text-white/40")}
            >
              {stations.map((s, i) => (
                <span
                  key={s.key}
                  className={cn(
                    i === activeIndex && "text-white",
                    i > maxIndex && "text-white/20",
                  )}
                >
                  {pad(i + 1)}
                </span>
              ))}
            </div>
          </div>
        </div>

        <Panel
          key={`${scenario}-${active.key}`}
          stepLabel={stepLabel}
          scenarioLabel={scenarioLabel}
          station={active}
          copy={copyFor(active)}
          blocked={blockedHere}
        />
      </div>

      {/* ---------- Phone ---------- */}
      <div className="flex flex-col gap-6 sm:hidden">
        <ScenarioSelector
          scenario={scenario}
          onChoose={chooseScenario}
          onKeyDown={onRadioKeyDown}
          refs={mobileRadioRefs}
          stacked
        />

        <svg
          aria-hidden
          viewBox="0 0 320 56"
          className="h-14 w-full"
          fill="none"
        >
          <MiniStrip
            count={count}
            tokenPos={clampedDisplay}
            maxIndex={maxIndex}
            isSpoof={isSpoof}
            stopped={stopped}
          />
        </svg>

        <ol className="flex flex-col border-t border-white/15">
          {stations.map((station, index) => {
            const isActive = index === activeIndex;
            const isBlocked = index > maxIndex;
            const isGate = isSpoof && index === FIREWALL_INDEX;
            return (
              <li
                key={`m-${scenario}-${station.key}`}
                className="border-b border-white/15"
              >
                <button
                  ref={(node) => {
                    mobileRefs.current[index] = node;
                  }}
                  type="button"
                  aria-pressed={isActive}
                  disabled={isBlocked}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => goTo(index)}
                  onKeyDown={(e) => onStationKeyDown(e, index, mobileRefs)}
                  className={cn(
                    "flex min-h-12 w-full items-center gap-4 py-3 text-left disabled:cursor-not-allowed",
                    FOCUS,
                  )}
                >
                  <span
                    className={cn(
                      MONO,
                      "w-6 shrink-0",
                      isGate
                        ? "text-[var(--brand-on-night)]"
                        : isActive
                          ? "text-white"
                          : "text-white/40",
                    )}
                  >
                    {pad(index + 1)}
                  </span>
                  <span
                    className={cn(
                      "font-heading text-base",
                      isActive ? "text-white" : "text-white/65",
                      isBlocked && "text-white/30",
                    )}
                  >
                    {station.name}
                  </span>
                  {isBlocked ? (
                    <span className={cn(MONO, "ml-auto text-white/30")}>
                      Not reached
                    </span>
                  ) : null}
                </button>
                {isActive ? (
                  <div className="ivm-panel pb-4 pl-10">
                    <p className="text-sm leading-6 text-white/75">
                      {copyFor(station)}
                    </p>
                    {isGate ? (
                      <p
                        className={cn(
                          MONO,
                          "mt-3 text-[var(--brand-on-night)]",
                        )}
                      >
                        Blocked at SMS Firewall
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>

      <p aria-live="polite" className="sr-only">
        {caption}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function ScenarioSelector({
  scenario,
  onChoose,
  onKeyDown,
  refs,
  stacked = false,
}: {
  scenario: Scenario;
  onChoose: (s: Scenario) => void;
  onKeyDown: (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: RefObject<Array<HTMLButtonElement | null>>,
  ) => void;
  refs: RefObject<Array<HTMLButtonElement | null>>;
  stacked?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Scenario"
      className={cn(
        "flex gap-1 rounded-[14px] border border-white/15 p-1",
        stacked ? "flex-col" : "w-fit flex-row",
      )}
    >
      {SCENARIOS.map((s, index) => {
        const checked = s.key === scenario;
        return (
          <button
            key={s.key}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onChoose(s.key)}
            onKeyDown={(e) => onKeyDown(e, index, refs)}
            className={cn(
              "flex min-h-11 items-center gap-2.5 rounded-[10px] px-4 text-sm transition-colors duration-200",
              checked
                ? "bg-white text-[var(--night)]"
                : "text-white/70 hover:text-white",
              FOCUS,
            )}
            style={{ transitionTimingFunction: EASE }}
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 shrink-0 rounded-full",
                checked
                  ? s.key === "spoof"
                    ? "bg-[var(--brand)]"
                    : "bg-[var(--night)]"
                  : "bg-white/40",
              )}
            />
            {s.label}
          </button>
        );
      })}
    </div>
  );
}

function Panel({
  stepLabel,
  scenarioLabel,
  station,
  copy,
  blocked,
}: {
  stepLabel: string;
  scenarioLabel: string;
  station: Station;
  copy: string;
  blocked: boolean;
}) {
  return (
    <div className="ivm-panel min-w-0 border-t border-white/15 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
      <p className={cn(MONO, "text-white/55")}>
        {scenarioLabel} <span className="text-white/30">/</span> {stepLabel}
      </p>
      <h3 className="mt-4 font-heading text-3xl leading-tight tracking-tight text-white lg:text-4xl">
        {station.name}
      </h3>
      <p className="mt-5 max-w-md text-base leading-7 text-white/75">{copy}</p>
      <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {station.service ? (
          <p className={cn(MONO, "text-white/55")}>
            Service <span className="text-white">{station.service}</span>
          </p>
        ) : null}
        {blocked ? (
          <p className={cn(MONO, "text-[var(--brand-on-night)]")}>
            Blocked at SMS Firewall
          </p>
        ) : null}
      </div>
    </div>
  );
}

function PathArt({
  variant,
  points,
  totalLength,
  travelled,
  cutFrom,
  stopped,
  token,
  showPulse,
}: {
  variant: Scenario;
  points: Point[];
  totalLength: number;
  travelled: number;
  /** Path distance after which the path is closed (spoof), or null. */
  cutFrom: number | null;
  stopped: boolean;
  token: Point;
  showPulse: boolean;
}) {
  const d = toPath(points);
  const afterGate = toPath(points.slice(FIREWALL_INDEX));

  return (
    <g key={variant === "voice" ? "voice" : "sms"}>
      {/* Base path, drawn in once on first view */}
      {/* cable sleeve under the route */}
      <path
        d={d}
        stroke="rgb(255 255 255 / 0.05)"
        strokeWidth={9}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        className="ivm-draw"
        stroke="rgb(255 255 255 / 0.22)"
        strokeWidth={1.5}
        strokeDasharray={totalLength}
        style={{ "--ivm-len": totalLength } as CSSProperties}
      />

      {/* Progress up to the token */}
      <path
        d={d}
        stroke="var(--brand)"
        strokeWidth={2.5}
        strokeLinecap="round"
        filter={K.glow}
        strokeDasharray={totalLength}
        strokeDashoffset={totalLength - travelled}
      />

      {/* Spoof: the rest of the path is closed */}
      {cutFrom !== null ? (
        <path
          d={afterGate}
          stroke="var(--night)"
          strokeWidth={3}
          strokeDasharray="5 7"
        />
      ) : null}

      {/* Token rides the line */}
      <g
        style={{ transform: `translate(${token.x}px, ${token.y}px)` }}
        filter={K.shadow}
      >
        {showPulse ? (
          <circle
            className="ivm-pulse"
            r={28}
            stroke="rgb(255 255 255 / 0.5)"
            strokeWidth={1}
          />
        ) : null}
        {variant === "voice" ? (
          <CallToken />
        ) : variant === "spoof" ? (
          <FlaggedToken />
        ) : (
          <BubbleToken />
        )}

        {/* Stop mark under the halted packet */}
        <g
          className="ivm-fade"
          style={{ opacity: stopped ? 1 : 0 }}
          transform="translate(0 46)"
        >
          <polygon
            points="-7,-17 7,-17 17,-7 17,7 7,17 -7,17 -17,7 -17,-7"
            fill="var(--brand)"
          />
          <rect x={-9} y={-2} width={18} height={4} rx={1} fill="white" />
        </g>
      </g>
    </g>
  );
}

function BubbleToken() {
  return (
    <g>
      <path
        d="M-22 -14 h44 a4 4 0 0 1 4 4 v18 a4 4 0 0 1 -4 4 h-26 l-8 7 v-7 h-10 a4 4 0 0 1 -4 -4 v-18 a4 4 0 0 1 4 -4 z"
        fill="white"
      />
      <rect x={-16} y={-7} width={28} height={3} rx={1.5} fill="var(--night)" />
      <rect x={-16} y={0} width={18} height={3} rx={1.5} fill="var(--night)" />
    </g>
  );
}

function FlaggedToken() {
  return (
    <g>
      <rect x={-18} y={-16} width={36} height={32} rx={3} fill="var(--brand)" />
      {/* folded corner marks a tampered header */}
      <path d="M8 -16 h10 v10 z" fill="var(--night)" />
      <rect x={-2} y={-9} width={4} height={13} rx={1} fill="white" />
      <rect x={-2} y={7} width={4} height={4} rx={1} fill="white" />
    </g>
  );
}

function CallToken() {
  return (
    <g>
      <circle r={19} fill="white" />
      <path
        d="M-7 -8 c-2 0 -3 1.5 -3 3 c0 8 7 15 15 15 c1.5 0 3 -1 3 -3 v-3 l-5 -2 l-2.5 2.5 c-2.5 -1 -4.5 -3 -5.5 -5.5 l2.5 -2.5 l-2 -5 z"
        fill="var(--night)"
      />
      <path
        d="M3 -9 a7 7 0 0 1 6 6 M3 -14 a12 12 0 0 1 11 11"
        stroke="var(--night)"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
    </g>
  );
}

function MiniStrip({
  count,
  tokenPos,
  maxIndex,
  isSpoof,
  stopped,
}: {
  count: number;
  tokenPos: number;
  maxIndex: number;
  isSpoof: boolean;
  stopped: boolean;
}) {
  const x0 = 16;
  const x1 = 304;
  const y = 28;
  const gap = (x1 - x0) / (count - 1);
  const tx = x0 + tokenPos * gap;
  const gateX = x0 + FIREWALL_INDEX * gap;

  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke="rgb(255 255 255 / 0.18)" />
      <line
        x1={x0}
        y1={y}
        x2={tx}
        y2={y}
        stroke="var(--brand)"
        strokeWidth={2}
      />
      {Array.from({ length: count }, (_, i) => (
        <rect
          key={i}
          x={x0 + i * gap - 5}
          y={y - 5}
          width={10}
          height={10}
          rx={2}
          fill="var(--night)"
          stroke={
            i > maxIndex ? "rgb(255 255 255 / 0.15)" : "rgb(255 255 255 / 0.5)"
          }
        />
      ))}
      {isSpoof && stopped ? (
        <rect
          x={gateX + 12}
          y={y - 9}
          width={4}
          height={18}
          rx={1}
          fill="var(--brand)"
        />
      ) : null}
      <g style={{ transform: `translate(${tx}px, ${y}px)` }}>
        {isSpoof ? (
          <rect
            x={-7}
            y={-7}
            width={14}
            height={14}
            rx={2}
            fill="var(--brand)"
          />
        ) : (
          <circle r={7} fill="white" />
        )}
      </g>
    </g>
  );
}

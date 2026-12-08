"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react";
import { RotateCcwIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Stage = {
  part: string;
  name: string;
  owner: string;
  /** What happens at this stage, in one or two plain sentences. */
  body: string;
  /** The document the buyer receives at this stage. */
  doc: string;
  /** Short lines printed on the document glyph (decorative). */
  docLines: readonly string[];
};

const STAGES: readonly Stage[] = [
  {
    part: "ENG-01",
    name: "Scope",
    owner: "Account lead",
    body: "Your first email becomes a written scope: the destinations, services and traffic type you need, agreed before anything is built.",
    doc: "Route and price list",
    docLines: ["Destination", "Route", "Rate"],
  },
  {
    part: "ENG-02",
    name: "Interconnect & contract",
    owner: "Interconnect engineer",
    body: "Technical and commercial terms are settled together: signalling, IP addresses, billing records and the contract that covers them.",
    doc: "Interconnect agreement",
    docLines: ["Parties", "Signalling", "Billing"],
  },
  {
    part: "ENG-03",
    name: "Build & test",
    owner: "Provisioning engineer",
    body: "Ports, trunks and routes are configured on both sides, then test calls and messages are run against a plan you have already seen.",
    doc: "Test plan and results",
    docLines: ["Case", "Expected", "Result"],
  },
  {
    part: "ENG-04",
    name: "Go-live",
    owner: "NOC",
    body: "Traffic is switched on in a planned window, with the NOC watching the first live routes and a named path for escalation.",
    doc: "Go-live checklist",
    docLines: ["Window", "Checks", "Escalation"],
  },
  {
    part: "ENG-05",
    name: "Monthly review",
    owner: "Account lead",
    body: "Each month the same account lead goes through traffic, quality and open tickets with you, and agrees what changes next.",
    doc: "Monthly traffic and quality report",
    docLines: ["Traffic", "Quality", "Tickets"],
  },
];

const STAGE_COUNT = STAGES.length;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/*
 * All layout lives in this scoped stylesheet (prefix `eng-`) rather than
 * Tailwind utilities, so sizing never depends on class generation.
 */
const STYLES = `
.eng-root { position: relative; width: 100%; background: transparent; color: var(--ink); }
.eng-root *, .eng-root *::before, .eng-root *::after { box-sizing: border-box; }
.eng-mono { font-family: var(--font-mono); font-size: 0.6875rem; line-height: 1.4; text-transform: uppercase; letter-spacing: 0.14em; }
.eng-dim { color: var(--muted-foreground); }
.eng-faint { color: color-mix(in oklab, var(--ink) 40%, transparent); }

.eng-desk { display: none; }
.eng-phone { display: block; }
@media (min-width: 640px) {
  .eng-desk { display: block; }
  .eng-phone { display: none; }
}

.eng-head { display: flex; justify-content: space-between; gap: 1rem; margin: 0 0 0.75rem; }

/* ---- Horizontal strip ---- */
.eng-strip { display: flex; border: 1px solid var(--hairline); border-radius: 6px; background: var(--background); }
.eng-cell { position: relative; flex: 1 1 0; min-width: 0; }
.eng-perf { position: absolute; top: 0; bottom: 0; left: 0; z-index: 2; border-left: 1px dashed color-mix(in oklab, var(--ink) 22%, transparent); pointer-events: none; }
.eng-perf::before, .eng-perf::after {
  content: ""; position: absolute; left: 0; width: 18px; height: 18px; border-radius: 9999px;
  background: var(--surface); border: 1px solid var(--hairline); transform: translateX(-50%);
}
.eng-perf::before { top: -10px; }
.eng-perf::after { bottom: -10px; }

.eng-card {
  display: block; width: 100%; margin: 0; padding: 0; border: 0; background: none; color: inherit;
  font: inherit; text-align: left; cursor: pointer; perspective: 1200px;
}
.eng-card:focus-visible { outline: 2px solid var(--ink); outline-offset: -4px; }

.eng-flip { position: relative; height: 25rem; transform-style: preserve-3d; transition: transform 600ms ${EASE}; }
.eng-flip[data-flipped="true"] { transform: rotateY(180deg); }
@media (min-width: 1024px) { .eng-flip { height: 29rem; } }
@media (min-width: 1280px) { .eng-flip { height: 31rem; } }

.eng-face {
  position: absolute; inset: 0; display: flex; flex-direction: column;
  padding: 1.25rem 1rem 1rem; backface-visibility: hidden; -webkit-backface-visibility: hidden;
}
@media (min-width: 1024px) { .eng-face { padding: 1.5rem 1.5rem 1.25rem; } }
.eng-front { transition: background-color 300ms ${EASE}; }
.eng-front[data-active="true"] { background: color-mix(in oklab, var(--ink) 4%, transparent); }
.eng-card:hover .eng-front[data-active="false"] { background: color-mix(in oklab, var(--ink) 2.5%, transparent); }
.eng-back { transform: rotateY(180deg); background: var(--surface); }

.eng-static { display: flex; flex-direction: column; }
.eng-static .eng-face { position: static; }
.eng-static .eng-back { transform: none; border-top: 1px dashed color-mix(in oklab, var(--ink) 22%, transparent); background: transparent; }

.eng-row { display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; }
.eng-num {
  display: block; margin-top: 1.75rem; font-family: var(--font-heading); font-weight: 400;
  font-size: clamp(3rem, 6.4vw, 6.5rem); line-height: 0.9; letter-spacing: -0.02em; color: color-mix(in oklab, var(--ink) 22%, transparent);
  transition: color 300ms ${EASE};
}
.eng-front[data-active="true"] .eng-num { color: var(--ink); }
.eng-name {
  display: block; margin-top: 1rem; font-family: var(--font-heading); font-weight: 500;
  font-size: clamp(1.0625rem, 1.75vw, 1.625rem); line-height: 1.15; text-wrap: balance; overflow-wrap: anywhere;
}
.eng-slot { display: flex; align-items: center; min-height: 2.5rem; margin-top: 1rem; }
.eng-stamp {
  display: inline-block; padding: 0.25rem 0.5rem; border: 2px solid var(--brand); color: var(--brand);
  white-space: nowrap; transform-origin: left center;
  transition: opacity 260ms ${EASE}, transform 360ms ${EASE};
}
.eng-stamp[data-on="true"] { opacity: 1; transform: rotate(-6deg) scale(1); }
.eng-stamp[data-on="false"] { opacity: 0; transform: rotate(-6deg) scale(1.35); }

.eng-foot { margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--hairline); }
.eng-static .eng-foot { margin-top: 1.5rem; }
.eng-owner { display: block; margin-top: 0.375rem; font-size: 0.9375rem; line-height: 1.3; }
.eng-hint { display: flex; align-items: center; gap: 0.375rem; margin-top: 0.875rem; }
.eng-hint svg { width: 0.875rem; height: 0.875rem; flex-shrink: 0; }

.eng-docsvg { display: block; width: clamp(4.5rem, 8vw, 8rem); height: auto; margin-top: 1.75rem; }
.eng-static .eng-docsvg { width: 4rem; margin-top: 1rem; }
.eng-docname {
  display: block; margin-top: 1.25rem; font-family: var(--font-heading); font-weight: 500;
  font-size: clamp(1.0625rem, 1.6vw, 1.5rem); line-height: 1.15; text-wrap: balance; overflow-wrap: anywhere;
}

/* ---- Panel below the strip ---- */
.eng-panel { display: grid; gap: 1.75rem; margin-top: 2rem; padding-top: 1.75rem; border-top: 1px solid var(--hairline); }
@media (min-width: 1024px) { .eng-panel { grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 4rem; margin-top: 2.5rem; } }
.eng-ptitle { margin: 0.75rem 0 0; font-family: var(--font-heading); font-weight: 400; font-size: clamp(1.75rem, 3vw, 2.5rem); line-height: 1.1; }
.eng-pbody { margin: 1rem 0 0; max-width: 52ch; font-size: 1rem; line-height: 1.75; color: var(--muted-foreground); }
.eng-dl { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 1.5rem; row-gap: 0.75rem; margin: 0; }
.eng-dl dt { padding-top: 0.2rem; }
.eng-dl dd { margin: 0; font-size: 1rem; line-height: 1.4; }
.eng-caption { margin: 1.5rem 0 0; min-height: 3rem; color: var(--muted-foreground); }
.eng-keys { margin: 0.5rem 0 0; font-size: 0.75rem; color: color-mix(in oklab, var(--ink) 45%, transparent); }
@media (max-width: 639px) { .eng-keys { display: none; } }

/* ---- Phone: vertical ticket stub ---- */
.eng-ticks { display: block; width: 100%; height: auto; margin-bottom: 1.25rem; }
.eng-stub { margin: 0; padding: 0; list-style: none; border: 1px solid var(--hairline); border-radius: 6px; background: var(--background); }
.eng-li { position: relative; }
.eng-perf-h { position: absolute; left: 0; right: 0; top: 0; z-index: 2; border-top: 1px dashed color-mix(in oklab, var(--ink) 22%, transparent); pointer-events: none; }
.eng-perf-h::before, .eng-perf-h::after {
  content: ""; position: absolute; top: 0; width: 16px; height: 16px; border-radius: 9999px;
  background: var(--surface); border: 1px solid var(--hairline); transform: translateY(-50%);
}
.eng-perf-h::before { left: -9px; }
.eng-perf-h::after { right: -9px; }
.eng-scard { perspective: 800px; min-height: 44px; }
.eng-sflip { position: relative; height: 7.25rem; transform-style: preserve-3d; transition: transform 600ms ${EASE}; }
.eng-sflip[data-flipped="true"] { transform: rotateX(180deg); }
.eng-sface {
  position: absolute; inset: 0; display: flex; align-items: center; gap: 0.875rem; padding: 0.875rem 1rem;
  backface-visibility: hidden; -webkit-backface-visibility: hidden;
}
.eng-sface.eng-front[data-active="true"] { background: color-mix(in oklab, var(--ink) 4%, transparent); }
.eng-sback { transform: rotateX(180deg); background: var(--surface); }
.eng-sstatic .eng-sface { position: static; }
.eng-sstatic .eng-sback { transform: none; background: transparent; border-top: 1px dashed color-mix(in oklab, var(--ink) 18%, transparent); padding-left: 4.625rem; }
.eng-snum { width: 2.75rem; flex-shrink: 0; font-family: var(--font-heading); font-size: 2rem; line-height: 1; color: color-mix(in oklab, var(--ink) 30%, transparent); }
.eng-sface.eng-front[data-active="true"] .eng-snum { color: var(--ink); }
.eng-stext { flex: 1 1 auto; min-width: 0; }
.eng-sname { display: block; margin-top: 0.25rem; font-family: var(--font-heading); font-weight: 500; font-size: 1.125rem; line-height: 1.2; }
.eng-sowner { display: block; margin-top: 0.125rem; font-size: 0.875rem; color: var(--muted-foreground); }
.eng-sdoc { display: block; margin-top: 0.25rem; font-size: 1rem; line-height: 1.3; }
.eng-sglyph { width: 2.5rem; height: auto; flex-shrink: 0; }
.eng-sstamp { flex-shrink: 0; }

.eng-reveal { transition: opacity 500ms ${EASE}, transform 600ms ${EASE}; }

@media (prefers-reduced-motion: reduce) {
  .eng-root .eng-flip, .eng-root .eng-sflip, .eng-root .eng-stamp, .eng-root .eng-reveal,
  .eng-root .eng-front, .eng-root .eng-num { transition: none; }
}
`;

/* ------------------------------------------------------------------ */
/* Hooks and helpers                                                   */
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

function wrap(index: number) {
  return ((index % STAGE_COUNT) + STAGE_COUNT) % STAGE_COUNT;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function stageLabel(stage: Stage, showDoc: boolean) {
  const base = `${stage.part}, ${stage.name}. Owner: ${stage.owner}.`;
  return showDoc ? `${base} You receive: ${stage.doc}.` : base;
}

function captionFor(
  stage: Stage,
  index: number,
  flipped: boolean,
  reduced: boolean,
) {
  const lead = `Stage ${index + 1} of ${STAGE_COUNT}, ${stage.name}, owned by the ${stage.owner}.`;
  if (reduced || flipped) {
    return `${lead} Turned over: you receive the ${stage.doc.toLowerCase()}.`;
  }
  return `${lead} Press Enter to turn the card over.`;
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

/** Decorative document glyph printed on the back of each card. */
function DocGlyph({
  lines,
  className,
}: {
  lines: readonly string[];
  className: string;
}) {
  return (
    <svg aria-hidden viewBox="0 0 96 120" className={className}>
      <path
        d="M6 4h62l22 22v90H6z"
        fill="color-mix(in oklab, var(--ink) 3%, transparent)"
        stroke="color-mix(in oklab, var(--ink) 40%, transparent)"
        strokeWidth={1.25}
      />
      <path
        d="M68 4v22h22"
        fill="none"
        stroke="color-mix(in oklab, var(--ink) 40%, transparent)"
        strokeWidth={1.25}
      />
      <rect x={14} y={14} width={30} height={4} fill="var(--brand)" />
      {lines.map((line, i) => (
        <g key={line}>
          <text
            x={14}
            y={42 + i * 22}
            fill="var(--muted-foreground)"
            fontFamily="var(--font-mono)"
            fontSize={7}
            letterSpacing="0.14em"
          >
            {line.toUpperCase()}
          </text>
          <line
            x1={14}
            x2={82}
            y1={48 + i * 22}
            y2={48 + i * 22}
            stroke="color-mix(in oklab, var(--ink) 18%, transparent)"
            strokeDasharray="2 3"
          />
        </g>
      ))}
    </svg>
  );
}

/** The single red stamp; laid out in flow so it never covers text. */
function Stamp({ on, className }: { on: boolean; className?: string }) {
  return (
    <span
      aria-hidden
      data-on={on}
      className={cn("eng-stamp eng-mono", className)}
    >
      Current
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type EngagementObjectProps = {
  className?: string;
};

/**
 * "An engagement, unrolled": a perforated order-sheet strip that follows one
 * request from first email to steady state. Each stage card names its owner
 * by role; turning it over shows the document the buyer receives.
 */
export function EngagementObject({ className }: EngagementObjectProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const deskRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const phoneRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [flipped, setFlipped] = useState<boolean[]>(() =>
    STAGES.map(() => false),
  );
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shown = entered || reduced;

  const activate = useCallback(
    (index: number) => {
      setActiveIndex(index);
      if (reduced) return;
      setFlipped((prev) =>
        prev.map((value, i) => (i === index ? !value : value)),
      );
    },
    [reduced],
  );

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    refs: RefObject<Array<HTMLButtonElement | null>>,
  ) => {
    const keyMap: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: STAGE_COUNT - 1,
    };
    if (event.key in keyMap) {
      event.preventDefault();
      const next = wrap(keyMap[event.key]);
      setActiveIndex(next);
      refs.current[next]?.focus();
    }
  };

  const active = STAGES[activeIndex];
  const activeFlipped = flipped[activeIndex];

  const intro = (index: number): CSSProperties | undefined =>
    reduced
      ? undefined
      : {
          opacity: shown ? 1 : 0,
          transform: shown ? "translateY(0)" : "translateY(18px)",
          transitionDelay: `${index * 70}ms`,
        };

  return (
    <div ref={rootRef} className={cn("eng-root", className)}>
      <style>{STYLES}</style>

      {/* ---------------- Desktop / tablet: horizontal strip ---------------- */}
      <div className="eng-desk">
        <div className="eng-head eng-mono eng-dim">
          <span>Engagement order · ENG</span>
          <span>First email → steady state</span>
        </div>

        <div role="group" aria-label="Engagement stages" className="eng-strip">
          {STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const isFlipped = !reduced && flipped[index];
            const stampOn = isActive && shown;
            return (
              <div
                key={stage.part}
                className="eng-cell eng-reveal"
                style={intro(index)}
              >
                {index > 0 ? <span aria-hidden className="eng-perf" /> : null}

                <button
                  ref={(node) => {
                    deskRefs.current[index] = node;
                  }}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-current={isActive ? "step" : undefined}
                  aria-pressed={reduced ? undefined : isFlipped}
                  aria-label={stageLabel(stage, reduced || isFlipped)}
                  onClick={() => activate(index)}
                  onKeyDown={(event) => onKeyDown(event, index, deskRefs)}
                  className="eng-card"
                >
                  <div
                    aria-hidden
                    className={reduced ? "eng-static" : "eng-flip"}
                    data-flipped={isFlipped}
                  >
                    <div className="eng-face eng-front" data-active={isActive}>
                      <div className="eng-row eng-mono eng-dim">
                        <span>{stage.part}</span>
                        {!reduced ? <RotateCcwIcon strokeWidth={1.5} /> : null}
                      </div>
                      <span className="eng-num">{pad(index + 1)}</span>
                      <span className="eng-name">{stage.name}</span>
                      <div className="eng-slot">
                        <Stamp on={stampOn} />
                      </div>
                      <div className="eng-foot">
                        <span className="eng-mono eng-dim">Owner</span>
                        <span className="eng-owner">{stage.owner}</span>
                        {!reduced ? (
                          <span className="eng-hint eng-mono eng-faint">
                            <RotateCcwIcon strokeWidth={1.5} />
                            Turn over
                          </span>
                        ) : null}
                      </div>
                    </div>

                    <div className="eng-face eng-back">
                      <span className="eng-mono eng-dim">
                        {reduced
                          ? "You receive"
                          : `${stage.part} · You receive`}
                      </span>
                      <DocGlyph lines={stage.docLines} className="eng-docsvg" />
                      <span className="eng-docname">{stage.doc}</span>
                      {!reduced ? (
                        <>
                          <div className="eng-slot">
                            <Stamp on={stampOn} />
                          </div>
                          <div className="eng-foot eng-mono eng-faint">
                            Issued by {stage.owner}
                          </div>
                        </>
                      ) : null}
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* ---------------- Phone: vertical ticket stub ---------------- */}
      <div className="eng-phone">
        <svg aria-hidden viewBox="0 0 320 40" className="eng-ticks">
          <line
            x1={16}
            x2={304}
            y1={14}
            y2={14}
            stroke="color-mix(in oklab, var(--ink) 22%, transparent)"
            strokeDasharray="3 4"
          />
          {STAGES.map((stage, index) => {
            const cx = 16 + index * 72;
            const isActive = index === activeIndex;
            return (
              <g key={stage.part}>
                <rect
                  x={cx - 7}
                  y={7}
                  width={14}
                  height={14}
                  fill={isActive ? "var(--brand)" : "var(--background)"}
                  stroke={
                    isActive
                      ? "var(--brand)"
                      : "color-mix(in oklab, var(--ink) 40%, transparent)"
                  }
                />
                <text
                  x={cx}
                  y={36}
                  textAnchor="middle"
                  fill="var(--muted-foreground)"
                  fontFamily="var(--font-mono)"
                  fontSize={9}
                  letterSpacing="0.14em"
                >
                  {pad(index + 1)}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="eng-head eng-mono eng-dim">
          <span>Engagement order</span>
          <span>ENG</span>
        </div>

        <ol aria-label="Engagement stages" className="eng-stub">
          {STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const isFlipped = !reduced && flipped[index];
            const stampOn = isActive && shown;
            return (
              <li key={stage.part} className="eng-li">
                {index > 0 ? <span aria-hidden className="eng-perf-h" /> : null}
                <button
                  ref={(node) => {
                    phoneRefs.current[index] = node;
                  }}
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-current={isActive ? "step" : undefined}
                  aria-pressed={reduced ? undefined : isFlipped}
                  aria-label={stageLabel(stage, reduced || isFlipped)}
                  onClick={() => activate(index)}
                  onKeyDown={(event) => onKeyDown(event, index, phoneRefs)}
                  className="eng-card eng-scard"
                >
                  <div
                    aria-hidden
                    className={reduced ? "eng-sstatic" : "eng-sflip"}
                    data-flipped={isFlipped}
                  >
                    <div className="eng-sface eng-front" data-active={isActive}>
                      <span className="eng-snum">{pad(index + 1)}</span>
                      <span className="eng-stext">
                        <span className="eng-mono eng-dim">{stage.part}</span>
                        <span className="eng-sname">{stage.name}</span>
                        <span className="eng-sowner">{stage.owner}</span>
                      </span>
                      <Stamp on={stampOn} className="eng-sstamp" />
                    </div>
                    <div className="eng-sface eng-sback">
                      {!reduced ? (
                        <DocGlyph
                          lines={stage.docLines}
                          className="eng-sglyph"
                        />
                      ) : null}
                      <span className="eng-stext">
                        <span className="eng-mono eng-dim">You receive</span>
                        <span className="eng-sdoc">{stage.doc}</span>
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* ---------------- Explanation panel, below the strip ---------------- */}
      <div className="eng-panel">
        <div>
          <p className="eng-mono eng-dim" style={{ margin: 0 }}>
            {active.part} · Stage {pad(activeIndex + 1)} of {pad(STAGE_COUNT)}
          </p>
          <h3 className="eng-ptitle">{active.name}</h3>
          <p className="eng-pbody">{active.body}</p>
        </div>
        <div>
          <dl className="eng-dl">
            <dt className="eng-mono eng-dim">Owner</dt>
            <dd>{active.owner}</dd>
            <dt className="eng-mono eng-dim">You receive</dt>
            <dd>{active.doc}</dd>
          </dl>
          <p aria-live="polite" className="eng-caption eng-mono">
            {captionFor(active, activeIndex, activeFlipped, reduced)}
          </p>
          {!reduced ? (
            <p className="eng-keys">
              Arrow keys move between stages. Enter turns a card over.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}

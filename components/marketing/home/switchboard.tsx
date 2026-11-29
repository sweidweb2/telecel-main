"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon } from "lucide-react";

import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { SOLUTION_JOURNEYS } from "@/constants/journeys";
import { ROUTES } from "@/constants/routes";
import { AUDIENCE_SHORT, HOME, PILLAR_SHORT } from "@/constants/text-pack";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { cn } from "@/lib/utils";

/**
 * Homepage signature: a carrier patch panel. Buyers are jacks on the left,
 * the five service lines are jacks on the right. Plugging in a buyer draws a
 * red patch cable to the approved priority lines for that audience, and the
 * card beside it shows the approved audience copy and CTA.
 * Hovering or focusing a service jack lights every buyer that uses it.
 * The SVG is decorative; the buttons and the live caption carry the meaning.
 */

const BUYERS = SOLUTION_PAGES;
const LINES = SERVICE_PILLAR_PAGES;

/** Phone-width names; full titles show from sm and in the spec card. */
const SHORT_BUYER = AUDIENCE_SHORT;
const SHORT_LINE = PILLAR_SHORT;

type LineSlug = (typeof LINES)[number]["slug"];
type BuyerSlug = (typeof BUYERS)[number]["slug"];

/** Lines each buyer starts with: the approved "priority routes" per audience. */
const STARTS_WITH: Record<BuyerSlug, readonly LineSlug[]> = Object.fromEntries(
  BUYERS.map((b) => [b.slug, SOLUTION_JOURNEYS[b.slug].pillars]),
) as Record<BuyerSlug, readonly LineSlug[]>;

function servesBuyer(line: LineSlug, buyer: BuyerSlug) {
  return STARTS_WITH[buyer].includes(line);
}

type Box = { w: number; h: number; ys: number[]; zs: number[] };

/** A patch cable in real pixels, from a buyer jack to a service jack. */
function cable(box: Box, from: number, to: number) {
  const y1 = box.ys[from] ?? 0;
  const y2 = box.zs[to] ?? 0;
  const w = box.w;
  return `M 0 ${y1} C ${w * 0.45} ${y1}, ${w * 0.55} ${y2}, ${w} ${y2}`;
}

export function Switchboard({
  initialBuyer,
}: {
  /** Start plugged into this buyer (solution pages). */
  initialBuyer?: (typeof BUYERS)[number]["slug"];
} = {}) {
  const [buyer, setBuyer] = useState(() =>
    Math.max(
      0,
      BUYERS.findIndex((b) => b.slug === initialBuyer),
    ),
  );
  const [probe, setProbe] = useState<number | null>(null);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const jacks = useRef<Array<HTMLAnchorElement | null>>([]);
  const wire = useRef<SVGSVGElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  // measure jack centres against the cable column so cables meet the sockets
  useEffect(() => {
    const svg = wire.current;
    if (!svg) return;
    const measure = () => {
      const r0 = svg.getBoundingClientRect();
      const mid = (el: Element | null) => {
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2 - r0.top;
      };
      setBox({
        w: r0.width,
        h: r0.height,
        ys: refs.current.map(mid),
        zs: jacks.current.map(mid),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(svg);
    return () => ro.disconnect();
  }, []);

  const active = BUYERS[buyer];
  const lit = LINES.map((l) => servesBuyer(l.slug, active.slug));

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const step =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (i + step + BUYERS.length) % BUYERS.length;
    setBuyer(next);
    refs.current[next]?.focus();
  }

  const probeLine = probe === null ? null : LINES[probe];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* the panel */}
      <div className="relative rounded-[28px] border border-white/12 bg-white/[0.02] p-4 sm:p-6 lg:col-span-8">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(2.5rem,0.7fr)_minmax(0,1.15fr)] gap-0 sm:grid-cols-[minmax(0,1fr)_minmax(5rem,0.9fr)_minmax(0,1.3fr)]">
          {/* buyer jacks */}
          <div
            role="radiogroup"
            aria-label="Who is buying"
            className="flex flex-col justify-around gap-2 py-2"
          >
            {BUYERS.map((b, i) => {
              const on = i === buyer;
              const probed =
                probeLine !== null && servesBuyer(probeLine.slug, b.slug);
              return (
                <button
                  key={b.slug}
                  ref={(el) => {
                    refs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setBuyer(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={cn(
                    "group flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-3 text-left text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4 sm:text-base",
                    on
                      ? "border-white/40 bg-white/[0.06] text-white"
                      : probed
                        ? "border-white/25 text-white"
                        : "border-white/10 text-white/60 hover:border-white/25 hover:text-white",
                  )}
                >
                  <span className="leading-tight">
                    <span className="sm:hidden">{SHORT_BUYER[b.slug]}</span>
                    <span className="hidden sm:inline">{b.title}</span>
                  </span>
                  <Jack on={on} />
                </button>
              );
            })}
          </div>

          {/* patch cables */}
          <svg
            ref={wire}
            aria-hidden="true"
            viewBox={box ? `0 0 ${box.w} ${box.h}` : undefined}
            className="h-full w-full overflow-visible"
          >
            {box
              ? BUYERS.map((b, i) =>
                  LINES.map((l, j) =>
                    servesBuyer(l.slug, b.slug) ? (
                      <path
                        key={`${b.slug}-${l.slug}`}
                        d={cable(box, i, j)}
                        fill="none"
                        className="stroke-white/10"
                        strokeWidth="1"
                      />
                    ) : null,
                  ),
                )
              : null}
            {LINES.map((l, j) =>
              box && lit[j] ? (
                <path
                  key={`${active.slug}-${l.slug}`}
                  d={cable(box, buyer, j)}
                  pathLength={1}
                  fill="none"
                  strokeLinecap="round"
                  className={cn(
                    "switch-cable stroke-brand",
                    probe !== null && probe !== j && "opacity-30",
                  )}
                  style={{ animationDelay: `${j * 70}ms` }}
                  strokeWidth="2.5"
                />
              ) : null,
            )}
          </svg>

          {/* service jacks */}
          <ul
            aria-label="Service lines"
            className="flex flex-col justify-around gap-2 py-2"
          >
            {LINES.map((l, j) => (
              <li key={l.slug}>
                <Link
                  ref={(el) => {
                    jacks.current[j] = el;
                  }}
                  href={marketingChildPath(ROUTES.services, l.slug)}
                  onMouseEnter={() => setProbe(j)}
                  onMouseLeave={() => setProbe(null)}
                  onFocus={() => setProbe(j)}
                  onBlur={() => setProbe(null)}
                  className={cn(
                    "flex min-h-12 items-center gap-3 rounded-2xl border px-3 py-1.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-4",
                    lit[j]
                      ? "border-white/30 text-white"
                      : "border-white/10 text-white/45 hover:text-white/80",
                  )}
                >
                  <Jack on={lit[j]} />
                  <span className="font-mono text-[0.6875rem] tracking-[0.14em] uppercase">
                    {SERVICE_PILLARS[l.slug].code}
                  </span>
                  <span className="text-xs leading-snug sm:hidden">
                    {SHORT_LINE[l.slug]}
                  </span>
                  <span className="hidden text-sm leading-snug sm:inline">
                    {l.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* the buyer card: approved audience copy, its lines and CTA */}
      <div className="lg:col-span-4">
        <p
          aria-live="polite"
          className="font-heading text-3xl font-medium tracking-tight text-white sm:text-4xl"
        >
          {active.title}
        </p>
        <p className="mt-4 leading-7 text-white/75">
          {HOME.solutions.items[active.slug].copy}
        </p>
        <ul className="mt-6 border-t border-white/15">
          {LINES.map((l, j) =>
            lit[j] ? (
              <li
                key={l.slug}
                className="flex items-baseline gap-4 border-b border-white/15 py-3"
              >
                <span className="w-9 shrink-0 font-mono text-[0.6875rem] tracking-[0.14em] text-[var(--brand-on-night)]">
                  {SERVICE_PILLARS[l.slug].code}
                </span>
                <span className="text-sm leading-6 text-white/80">
                  {l.title}
                </span>
              </li>
            ) : null,
          )}
        </ul>
        {active.slug === initialBuyer ? null : (
          <Link
            href={marketingChildPath(ROUTES.solutions, active.slug)}
            className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-white underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {HOME.solutions.items[active.slug].cta}
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

/** A panel socket: a ring with a lit core when patched. */
function Jack({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200",
        on ? "border-brand" : "border-white/25",
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full transition-colors duration-200",
          on ? "bg-brand" : "bg-white/20",
        )}
      />
    </span>
  );
}

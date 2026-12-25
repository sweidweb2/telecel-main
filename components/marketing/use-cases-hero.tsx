import { USE_CASE_PAGES } from "@/constants/marketing-pages";
import Link from "next/link";
import { ArrowRight, ArrowDownRight, RadioTower } from "lucide-react";

import { ROUTES } from "@/constants/routes";
import { USE_CASES_HERO } from "@/constants/text-pack";
import { WORLD_DOTS, WORLD_PINS } from "@/constants/world-dots";
import { cn } from "@/lib/utils";

type Pin = keyof typeof WORLD_PINS;

/** Markets marked on the map; hubs get a soft halo. */
const MARKERS: readonly Pin[] = [
  "newYork",
  "mexico",
  "bogota",
  "saoPaulo",
  "london",
  "paris",
  "frankfurt",
  "dakar",
  "monrovia",
  "accra",
  "lagos",
  "kinshasa",
  "cairo",
  "nairobi",
  "harare",
  "johannesburg",
  "dubai",
  "mumbai",
  "singapore",
  "hongKong",
  "sydney",
];
const HUBS: readonly Pin[] = [
  "london",
  "accra",
  "johannesburg",
  "dubai",
  "saoPaulo",
  "singapore",
];

/** One horizontal segment per run; a "0 1" dash turns it into dots. */
const LAND_PATH = WORLD_DOTS.runs
  .flatMap((row, y) =>
    row
      .split(" ")
      .filter(Boolean)
      .map((run) => {
        const [start, length] = run.split("+").map(Number);
        return `M${start + 0.5} ${y + 0.5}h${length - 1}`;
      }),
  )
  .join("");

/** Map viewBox: the dot grid plus room for the anchor line beneath it. */
const VIEW_W = WORLD_DOTS.cols;
const MAP_H = WORLD_DOTS.rows;
const VIEW_H = MAP_H + 14;

function WorldMap() {
  const lineY = MAP_H + 6;
  const mid = VIEW_W / 2;
  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      role="img"
      aria-label="World map marking the markets Telecel Global connects, from Africa to Europe, the Americas, the Middle East and Asia Pacific"
      className="h-auto w-full"
      fill="none"
    >
      <path
        d={LAND_PATH}
        stroke="var(--muted-foreground)"
        strokeOpacity="0.55"
        strokeWidth="0.42"
        strokeLinecap="round"
        strokeDasharray="0 1"
      />
      {HUBS.map((pin) => {
        const [x, y] = WORLD_PINS[pin];
        return (
          <circle
            key={`halo-${pin}`}
            cx={x + 0.5}
            cy={y + 0.5}
            r="2.6"
            fill="var(--brand)"
            fillOpacity="0.18"
            className="origin-center motion-safe:animate-pulse [transform-box:fill-box]"
          />
        );
      })}
      {MARKERS.map((pin) => {
        const [x, y] = WORLD_PINS[pin];
        return (
          <circle
            key={pin}
            cx={x + 0.5}
            cy={y + 0.5}
            r="0.55"
            fill="var(--brand)"
          />
        );
      })}
      {/* anchor line with end ticks */}
      <line
        x1="2"
        y1={lineY}
        x2={VIEW_W - 2}
        y2={lineY}
        stroke="var(--brand)"
        strokeOpacity="0.75"
        strokeWidth="0.25"
        strokeDasharray="0.8 0.8"
      />
      <line
        x1="2"
        y1={lineY - 1.2}
        x2="2"
        y2={lineY + 1.2}
        stroke="var(--brand)"
        strokeWidth="0.3"
      />
      <line
        x1={VIEW_W - 2}
        y1={lineY - 1.2}
        x2={VIEW_W - 2}
        y2={lineY + 1.2}
        stroke="var(--brand)"
        strokeWidth="0.3"
      />
      <rect
        x={mid - 6.5}
        y={lineY - 6.5}
        width="13"
        height="13"
        rx="3.6"
        fill="var(--brand)"
      />
      <RadioTower
        x={mid - 4}
        y={lineY - 4}
        width={8}
        height={8}
        color="var(--brand-foreground)"
        strokeWidth={1.75}
        aria-hidden="true"
      />
    </svg>
  );
}

/**
 * Use Cases hub hero: headline, intro and CTAs beside a dotted world map
 * of connected markets, anchored by the operator tower on a dashed line.
 */
export function UseCasesHero({
  firstSectionId,
  copy = USE_CASES_HERO,
  className,
}: {
  /** Anchor the secondary link scrolls to (first use-case section). */
  firstSectionId: string;
  copy?: Record<keyof typeof USE_CASES_HERO, string>;
  className?: string;
}) {
  return (
    <section
      aria-labelledby="use-cases-title"
      className={cn("border-b border-hairline", className)}
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-4 pt-10 pb-14 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:pt-16 lg:pb-24">
        <div className="lg:col-span-6">
          <p className="signal-label mb-6 uppercase">Use Cases</p>
          <h1
            id="use-cases-title"
            className="max-w-[18ch] font-heading text-[length:clamp(2.375rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.03em] text-balance"
          >
            {copy.title}
          </h1>
          <p className="mt-7 max-w-[52ch] text-lg leading-8 text-ink">
            {copy.body}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link
              href={ROUTES.contact}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-medium text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {copy.primaryCta}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href={`#${firstSectionId}`}
              className="text-sm font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-ink"
            >
              {copy.secondaryCta}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 lg:pl-4">
          <WorldMap />
        </div>
      </div>
      <nav aria-label="Use cases" className="container-site case-directory">
        {USE_CASE_PAGES.map(({ slug, title }, i) => (
          <a key={slug} href={"#" + slug}>
            <span aria-hidden="true">0{i + 1}</span>
            {title}
            <ArrowDownRight aria-hidden="true" size={18} />
          </a>
        ))}
      </nav>
    </section>
  );
}

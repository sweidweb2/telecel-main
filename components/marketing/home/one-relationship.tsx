import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
} from "@/constants/marketing-pages";
import { HOME, PILLAR_ORDER } from "@/constants/text-pack";

/**
 * "One managed relationship": the five service pillars converge into one
 * Telecel Global hub, which reaches each of the four buyer types. On wide
 * screens the hero globe flies into the hub as you scroll (hero-globe.tsx);
 * the hub's own dark disc is the fallback and fades as the globe lands.
 * Decorative; the section copy carries the meaning.
 */

const W = 1184;
const H = 420;
const HUB = { x: 592, y: 210, r: 64 };
const LX = 360;
const RX = 824;

const pillars = PILLAR_ORDER.map(
  (slug) => SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!.title,
);
const audiences = SOLUTION_PAGES.map((page) => page.title);

const left = pillars.map((label, i) => ({ label, y: 50 + i * 80 }));
const right = audiences.map((label, i) => ({ label, y: 75 + i * 90 }));

const RING = HUB.r + 14;

function inPath(y: number) {
  // drawn from the hub outward, so the draw-in starts at the centre
  return `M ${HUB.x - RING} ${HUB.y} C ${HUB.x - RING - 110} ${HUB.y}, ${LX + 120} ${y}, ${LX} ${y}`;
}
function outPath(y: number) {
  return `M ${HUB.x + RING} ${HUB.y} C ${HUB.x + RING + 110} ${HUB.y}, ${RX - 120} ${y}, ${RX} ${y}`;
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

export function OneRelationship({
  eyebrow = HOME.hero.eyebrow,
}: {
  eyebrow?: string;
}) {
  return (
    <>
      <div className="relative hidden md:block" aria-hidden="true">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="one-rel h-auto w-full overflow-visible"
          fill="none"
        >
          {left.map((n) => (
            <g key={n.label}>
              <path
                d={inPath(n.y)}
                className="stroke-ink/15"
                strokeWidth="1.5"
              />
              <path
                d={inPath(n.y)}
                className="one-rel-run stroke-brand"
                strokeWidth="2"
                pathLength={100}
              />
              <circle
                cx={LX}
                cy={n.y}
                r="4.5"
                className="fill-background stroke-ink"
                strokeWidth="1.5"
              />
              <text
                x={LX - 16}
                y={n.y}
                textAnchor="end"
                dominantBaseline="middle"
                className="fill-foreground text-[17px] font-medium"
              >
                {n.label}
              </text>
            </g>
          ))}
          {right.map((n) => (
            <g key={n.label}>
              <path
                d={outPath(n.y)}
                className="stroke-ink/15"
                strokeWidth="1.5"
              />
              <path
                d={outPath(n.y)}
                className="one-rel-run stroke-brand"
                strokeWidth="2"
                pathLength={100}
              />
              <circle
                cx={RX}
                cy={n.y}
                r="4.5"
                className="fill-background stroke-ink"
                strokeWidth="1.5"
              />
              <text
                x={RX + 16}
                y={n.y}
                dominantBaseline="middle"
                className="fill-foreground text-[17px] font-medium"
              >
                {n.label}
              </text>
            </g>
          ))}
          <circle
            cx={HUB.x}
            cy={HUB.y}
            r={RING}
            className="stroke-brand"
            strokeWidth="1.5"
            strokeDasharray="2 5"
          />
          <text
            x={HUB.x}
            y={HUB.y + RING + 28}
            textAnchor="middle"
            className="fill-foreground text-[12px] font-semibold tracking-[0.22em]"
          >
            {eyebrow}
          </text>
        </svg>
        {/* The landing pad: the globe arrives here; its disc is the fallback. */}
        <div
          data-globe-hub
          className="one-rel-hub absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--night)]"
          style={{
            left: pct(HUB.x, W),
            top: pct(HUB.y, H),
            width: pct(HUB.r * 2, W),
          }}
        />
      </div>

      {/* Phones: the same idea, stacked. */}
      <div className="md:hidden" aria-hidden="true">
        <ul className="grid gap-2">
          {pillars.map((label) => (
            <li
              key={label}
              className="flex items-center gap-3 text-[15px] font-medium"
            >
              <span className="size-2 rounded-full border-[1.5px] border-ink" />
              {label}
            </li>
          ))}
        </ul>
        <div className="my-5 flex items-center gap-4 pl-[3px]">
          <span className="one-rel-hub-still size-[72px] rounded-full ring-1 ring-brand/60 ring-offset-4 ring-offset-background" />
          <span className="text-[12px] font-semibold tracking-[0.22em]">
            {eyebrow}
          </span>
        </div>
        <ul className="grid gap-2">
          {audiences.map((label) => (
            <li
              key={label}
              className="flex items-center gap-3 text-[15px] font-medium"
            >
              <span className="size-2 rounded-full bg-brand" />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

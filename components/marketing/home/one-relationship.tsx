import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
} from "@/constants/marketing-pages";
import { PILLAR_ORDER } from "@/constants/text-pack";

/**
 * "One managed relationship": the five service pillars converge into one
 * Telecel Global node, which reaches each of the four buyer types. Red
 * signals run along the paths (CSS, off under reduced motion). Decorative;
 * the section copy carries the meaning.
 */

const W = 900;
const H = 360;
const HUB = { x: 450, y: 180 };
const LX = 312;
const RX = 590;

const left = PILLAR_ORDER.map((slug, i) => ({
  label: SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!.title,
  y: 40 + i * 70,
}));
const right = SOLUTION_PAGES.map((page, i) => ({
  label: page.title,
  y: 60 + i * 80,
}));

function inPath(y: number) {
  return `M ${LX} ${y} C ${LX + 80} ${y}, ${HUB.x - 70} ${HUB.y}, ${HUB.x - 34} ${HUB.y}`;
}
function outPath(y: number) {
  return `M ${HUB.x + 34} ${HUB.y} C ${HUB.x + 70} ${HUB.y}, ${RX - 80} ${y}, ${RX} ${y}`;
}

export function OneRelationship() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      aria-hidden="true"
      className="one-rel h-auto w-full"
      fill="none"
    >
      {left.map((n, i) => (
        <g key={n.label}>
          <path d={inPath(n.y)} className="stroke-ink/20" strokeWidth="1.25" />
          <path
            d={inPath(n.y)}
            className="one-rel-run stroke-brand"
            strokeWidth="2"
            pathLength={100}
            style={{ animationDelay: `${i * 0.45}s` }}
          />
          <circle
            cx={LX}
            cy={n.y}
            r="4"
            className="fill-background stroke-ink"
          />
          <text
            x={LX - 12}
            y={n.y}
            textAnchor="end"
            dominantBaseline="middle"
            className="fill-foreground text-[17px] font-medium"
          >
            {n.label}
          </text>
        </g>
      ))}
      {right.map((n, i) => (
        <g key={n.label}>
          <path d={outPath(n.y)} className="stroke-ink/20" strokeWidth="1.25" />
          <path
            d={outPath(n.y)}
            className="one-rel-run stroke-brand"
            strokeWidth="2"
            pathLength={100}
            style={{ animationDelay: `${1.2 + i * 0.45}s` }}
          />
          <circle
            cx={RX}
            cy={n.y}
            r="4"
            className="fill-background stroke-ink"
          />
          <text
            x={RX + 12}
            y={n.y}
            dominantBaseline="middle"
            className="fill-foreground text-[17px] font-medium"
          >
            {n.label}
          </text>
        </g>
      ))}
      <circle cx={HUB.x} cy={HUB.y} r="52" className="fill-brand/10" />
      <circle cx={HUB.x} cy={HUB.y} r="34" className="fill-brand" />
      <text
        x={HUB.x}
        y={HUB.y - 5}
        textAnchor="middle"
        className="fill-white text-[11px] font-semibold tracking-[0.08em]"
      >
        TELECEL
      </text>
      <text
        x={HUB.x}
        y={HUB.y + 10}
        textAnchor="middle"
        className="fill-white text-[11px] font-semibold tracking-[0.08em]"
      >
        GLOBAL
      </text>
    </svg>
  );
}

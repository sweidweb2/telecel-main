import type { CSSProperties } from "react";

import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type CableLineProcessProps = {
  id?: string;
  className?: string;
};

const VIEW_W = 1280;
const VIEW_H = 760;

const CABLE =
  "M -20 470 C 80 470 120 400 200 400 " +
  "C 300 400 330 540 440 540 " +
  "C 640 540 470 370 560 370 C 620 370 620 400 680 400 " +
  "C 790 400 810 540 920 540 " +
  "C 1030 540 1050 400 1160 400 " +
  "C 1230 400 1260 300 1300 280";

const STEPS = HOME.delivery.steps;

/** Desktop artboard label placement (percent of 1280×760). */
const LABEL_LAYOUT = [
  { left: "7.8%", bottom: "53.7%" },
  { left: "25.8%", top: "77.4%" },
  { left: "44.5%", bottom: "53.7%" },
  { left: "63.3%", top: "77.4%" },
  { left: "81.25%", bottom: "53.7%" },
] as const;

const NODE_CENTERS = [
  { cx: 200, cy: 400 },
  { cx: 440, cy: 540 },
  { cx: 680, cy: 400 },
  { cx: 920, cy: 540 },
  { cx: 1160, cy: 400 },
] as const;

function StepIcon({ index }: { index: number }) {
  /** Filled brand node uses white marks; hollow nodes use ink. */
  const mark = index === 0 ? "#ffffff" : "var(--ink)";

  switch (index) {
    case 0:
      return (
        <path
          d="M192 386v12M208 386v12M188 398h24v6a12 12 0 0 1-24 0zM200 416v8"
          stroke={mark}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      );
    case 1:
      return (
        <>
          <circle cx="440" cy="528" r="5" fill={mark} />
          <circle cx="429" cy="548" r="5" fill={mark} />
          <circle cx="451" cy="548" r="5" fill={mark} />
          <path
            d="M440 528L429 548H451Z"
            stroke={mark}
            strokeWidth="1.5"
            fill="none"
          />
        </>
      );
    case 2:
      return (
        <path
          d="M668 412L692 388M676 388H692V404"
          stroke={mark}
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
      );
    case 3:
      return (
        <>
          <path
            d="M902 540Q920 522 938 540Q920 558 902 540Z"
            stroke={mark}
            strokeWidth="2.5"
            fill="none"
          />
          <circle cx="920" cy="540" r="5" fill={mark} />
        </>
      );
    default:
      return (
        <path
          d="M1148 414v-6M1156 414v-12M1164 414v-18M1172 414v-24"
          stroke={mark}
          strokeWidth="3"
          strokeLinecap="round"
        />
      );
  }
}

function MobileStepGlyph({ index }: { index: number }) {
  const common = cn("size-5", index === 0 ? "text-white" : "text-ink");
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path
            d="M9 4v4M15 4v4M7 10h10v2a5 5 0 0 1-10 0v-2zM12 17v3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <circle cx="12" cy="7" r="2.2" fill="currentColor" />
          <circle cx="7" cy="16" r="2.2" fill="currentColor" />
          <circle cx="17" cy="16" r="2.2" fill="currentColor" />
          <path
            d="M12 7L7 16h10Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path
            d="M6 16L16 6M10 6h6v6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path
            d="M4 12Q12 4 20 12Q12 20 4 12Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
          <path
            d="M6 18V15M10 18V12M14 18V9M18 18V6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

function splitTitle(title: string): [string, string] {
  const marker = "to execution";
  const idx = title.toLowerCase().indexOf(marker);
  if (idx === -1) return [title, ""];
  return [title.slice(0, idx), title.slice(idx)];
}

/**
 * How We Work — Process D cable line: five delivery steps on an animated
 * signal cable over a light grid.
 */
export function CableLineProcess({
  id = "how-we-work",
  className,
}: CableLineProcessProps) {
  const titleId = "platform-how";
  const [beforeAccent, accent] = splitTitle(HOME.delivery.title);

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "cable-line scroll-mt-28 overflow-hidden border-b bg-background text-ink",
        className,
      )}
    >
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="relative z-10 pt-16 lg:absolute lg:inset-x-10 lg:top-16 lg:z-20 lg:pt-0">
          <p className="text-[13px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
            How We Work
          </p>
          <h2
            id={titleId}
            className="mt-3 max-w-[16ch] font-heading text-[length:clamp(2.25rem,5vw,3.5rem)] leading-[1.05] font-medium tracking-[-0.02em] text-balance"
          >
            {beforeAccent}
            <span className="text-brand">{accent}</span>
          </h2>
        </div>

        <div className="relative mt-10 lg:mt-0 lg:aspect-[1280/760]">
          {/* Cable artboard — desktop only */}
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="cable-grid"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
              >
                <path d="M40 0H0V40" fill="none" stroke="var(--hairline)" />
              </pattern>
            </defs>
            <rect width={VIEW_W} height={VIEW_H} fill="url(#cable-grid)" />
            <path
              d={CABLE}
              transform="translate(0 14)"
              fill="none"
              stroke="var(--hairline)"
              strokeWidth="2"
              strokeDasharray="3 7"
            />
            <path
              d={CABLE}
              fill="none"
              stroke="var(--brand)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              className="cable-line-spark"
              d={CABLE}
              fill="none"
              stroke="var(--ink)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="70 2330"
            />
            <circle
              className="cable-line-ping"
              cx="200"
              cy="400"
              r="30"
              fill="none"
              stroke="var(--brand)"
              strokeWidth="2"
            />
            {NODE_CENTERS.map((node, index) => (
              <g key={STEPS[index].key}>
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="30"
                  fill={index === 0 ? "var(--brand)" : "var(--background)"}
                  stroke="var(--brand)"
                  strokeWidth={index === 0 ? 0 : 3}
                />
                <StepIcon index={index} />
              </g>
            ))}
          </svg>

          {/* Mobile vertical rail */}
          <span
            aria-hidden="true"
            className="absolute top-3 bottom-8 left-[23px] w-0.5 bg-brand/80 lg:hidden"
          />
          <span
            aria-hidden="true"
            className="cable-line-spark-vert absolute top-3 bottom-8 left-[23px] w-0.5 lg:hidden"
          />

          <ol className="relative m-0 list-none p-0 pb-16 lg:absolute lg:inset-0 lg:pb-0">
            {STEPS.map((step, index) => {
              const layout = LABEL_LAYOUT[index];
              return (
                <li
                  key={step.key}
                  id={step.key}
                  className="cable-line-step relative flex scroll-mt-28 gap-5 py-5 lg:absolute lg:w-[17.2%] lg:flex-col lg:gap-1.5 lg:py-0 lg:text-center"
                  style={
                    {
                      "--cable-left": layout.left,
                      "--cable-top": "top" in layout ? layout.top : "auto",
                      "--cable-bottom":
                        "bottom" in layout ? layout.bottom : "auto",
                    } as CSSProperties
                  }
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-[3px] border-brand lg:hidden",
                      index === 0 ? "bg-brand" : "bg-background",
                    )}
                  >
                    <MobileStepGlyph index={index} />
                  </span>
                  <div className="min-w-0 pt-1 lg:pt-0">
                    <p className="font-heading text-[13px] text-brand">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-medium tracking-tight lg:mt-0 lg:text-[clamp(1.1rem,1.6vw,1.625rem)]">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[40ch] text-sm leading-relaxed text-muted-foreground lg:mt-0 lg:max-w-none">
                      {step.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

import { SOLUTION_JOURNEYS } from "@/constants/journeys";
import {
  AUDIENCE_SHORT,
  PILLAR_ORDER,
  PILLAR_SHORT,
  type SolutionSlug,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

import { AUDIENCE_ICONS, pad } from "./shared";

/** Row centre on the 0–100 SVG scale (rows share the height equally). */
function rowY(index: number) {
  return ((index + 0.5) / PILLAR_ORDER.length) * 100;
}

/**
 * Solution hero diagram: the audience on the left, the five service lines on
 * the right, and a red route to each of its priority lines, numbered in the
 * approved priority order. Lines it does not start with stay quiet.
 * The SVG is decorative; the list carries the meaning.
 */
export function RouteMap({ slug }: { slug: SolutionSlug }) {
  const priority = SOLUTION_JOURNEYS[slug].pillars;
  const Icon = AUDIENCE_ICONS[slug];

  return (
    <figure className="rounded-[24px] bg-background p-5 ring-1 ring-hairline sm:p-7">
      <figcaption className="flex items-center justify-between gap-4 border-b border-hairline pb-4 text-[13px] font-medium text-muted-foreground">
        <span>Priority routes</span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-5 bg-brand" />
          {priority.length} of {PILLAR_ORDER.length} service lines
        </span>
      </figcaption>

      <div className="mt-5 grid grid-cols-[auto_minmax(2rem,1fr)_minmax(0,1.6fr)] items-stretch">
        {/* the audience node */}
        <div className="flex items-center">
          <span className="flex flex-col items-start gap-3 rounded-2xl bg-ink p-4 text-background">
            <span className="flex size-9 items-center justify-center rounded-lg bg-brand text-brand-foreground">
              <Icon
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={1.75}
              />
            </span>
            <span className="font-heading text-[15px] leading-tight font-medium">
              {AUDIENCE_SHORT[slug]}
            </span>
          </span>
        </div>

        {/* routes; non-scaling strokes keep a 1.5px line at any size */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="h-full w-full overflow-visible"
          fill="none"
        >
          {PILLAR_ORDER.map((pillar, i) => {
            const on = priority.includes(pillar);
            const y = rowY(i);
            return (
              <path
                key={pillar}
                d={`M0 50 C 50 50, 50 ${y}, 100 ${y}`}
                stroke={on ? "var(--brand)" : "var(--hairline)"}
                strokeWidth={on ? 1.5 : 1}
                strokeDasharray={on ? undefined : "3 4"}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>

        {/* equal rows with the spacing inside them, so each row's centre
            matches rowY() exactly */}
        <ol className="flex flex-col">
          {PILLAR_ORDER.map((pillar) => {
            const rank = priority.indexOf(pillar);
            const on = rank >= 0;
            return (
              <li key={pillar} className="flex flex-1 py-1">
                <span
                  className={cn(
                    "flex min-h-12 flex-1 items-center gap-3 rounded-xl border px-3 text-[14px] leading-tight sm:px-4 sm:text-[15px]",
                    on
                      ? "border-ink/15 bg-surface font-medium text-ink"
                      : "border-dashed border-hairline text-muted-foreground/70",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "w-5 shrink-0 font-mono text-xs",
                      on ? "text-brand" : "text-transparent",
                    )}
                  >
                    {on ? pad(rank + 1) : "··"}
                  </span>
                  {PILLAR_SHORT[pillar]}
                  <span className="sr-only">
                    {on ? `, priority ${rank + 1}` : ", not a priority route"}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </figure>
  );
}

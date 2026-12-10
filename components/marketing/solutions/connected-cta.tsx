"use client";

import Link from "next/link";
import { useState } from "react";

import { SITE_CTAS } from "@/constants/site-nav";
import { cn } from "@/lib/utils";

const FOCUS =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink";

/** Line ends (SVG y) for each action: where the bundle converges. */
const TARGET = { sales: 172, demo: 268 } as const;
const LINES = 11;
/** The always-red line, and the two that carry a travelling pulse. */
const RED = 5;
const PULSES = [2, 8] as const;

/** Eleven cables fan in from the left edge and converge on the action. */
function cablePath(i: number, target: number) {
  const y = 20 + i * 40;
  const e = target + (i - 5) * 5;
  return `M0 ${y} C150 ${y} 130 ${e} 300 ${e}`;
}

function Arrow({ strokeWidth }: { strokeWidth: number }) {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
    >
      <path d="M2 11h17M12 4l7 7-7 7" />
    </svg>
  );
}

/**
 * Closing CTA with connected lines (design reference "CTA, connected
 * lines"): copy on the left, a bundle of cables in the middle that
 * converges on Talk to Sales, and re-routes to Request a Demo while that
 * action is hovered or focused. The cables hide below 1180px.
 */
export function ConnectedCta({
  title,
  body,
  salesHref = SITE_CTAS.talkToSales.href,
  className,
}: {
  title: string;
  body: string;
  /** Talk to Sales target, e.g. pre-filled with a service area. */
  salesHref?: string;
  className?: string;
}) {
  const [demo, setDemo] = useState(false);
  const target = demo ? TARGET.demo : TARGET.sales;
  const toDemo = () => setDemo(true);
  const toSales = () => setDemo(false);

  return (
    <div className={cn("px-[clamp(16px,3.6vw,52px)] py-[52px]", className)}>
      <section
        id="cta"
        aria-labelledby="cta-title"
        className="mx-auto flex max-w-[1336px] flex-wrap overflow-hidden rounded-[12px] border border-[#dededa] bg-surface text-ink dark:border-hairline"
      >
        <div className="flex min-h-[440px] min-w-0 flex-[0_1_640px] max-[1180px]:min-h-0 flex-col justify-between gap-10 py-[clamp(32px,4.2vw,60px)] pl-[clamp(28px,4.2vw,60px)] max-[1180px]:pr-[clamp(28px,4.2vw,60px)]">
          <div className="flex flex-col gap-5">
            <p className="m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand">
              Let’s talk
            </p>
            <h2
              id="cta-title"
              className="m-0 max-w-[10.5em] font-heading text-[length:clamp(36px,4.3vw,60px)] leading-[1.08] font-medium tracking-[-0.02em] text-balance"
            >
              {title}
            </h2>
          </div>
          <p className="m-0 max-w-[480px] text-[18px] leading-[1.6] text-[#4f4f4d] dark:text-muted-foreground">
            {body}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="cta-lines relative min-w-0 flex-[1_1_200px] max-[1180px]:hidden"
        >
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 300 440"
            preserveAspectRatio="none"
            fill="none"
            stroke="#c6c6c2"
            strokeWidth="1.25"
            className="absolute inset-0 dark:stroke-[var(--hairline)]"
          >
            {Array.from({ length: LINES }, (_, i) =>
              i === RED ? null : <path key={i} d={cablePath(i, target)} />,
            )}
            <path
              d={cablePath(RED, target)}
              stroke="#df2022"
              strokeWidth="2.5"
            />
            {PULSES.map((i, n) => (
              <path
                key={`pulse-${i}`}
                className={cn("cta-pulse", n === 1 && "cta-pulse-slow")}
                pathLength={100}
                d={cablePath(i, target)}
                stroke="#df2022"
                strokeWidth="2.5"
              />
            ))}
          </svg>
        </div>

        <div className="flex min-w-0 flex-[0_0_384px] flex-col justify-center gap-4 py-8 pr-[clamp(28px,4.2vw,60px)] max-[1180px]:flex-[1_1_320px] max-[1180px]:px-7">
          <Link
            href={salesHref}
            className={cn(
              "group flex min-h-20 items-center justify-between gap-4 rounded-[8px] bg-[#df2022] px-7 text-[21px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#c4181a] hover:text-white",
              FOCUS,
            )}
          >
            <span>{SITE_CTAS.talkToSales.label}</span>
            <Arrow strokeWidth={2} />
          </Link>
          <Link
            href={SITE_CTAS.requestDemo.href}
            onMouseEnter={toDemo}
            onMouseLeave={toSales}
            onFocus={toDemo}
            onBlur={toSales}
            className={cn(
              "group flex min-h-20 items-center justify-between gap-4 rounded-[8px] border border-[#8f8f8b] bg-background px-7 text-[21px] font-medium text-ink no-underline transition-colors duration-200 hover:bg-[#f3f3f1] dark:hover:bg-ink/5",
              FOCUS,
            )}
          >
            <span>{SITE_CTAS.requestDemo.label}</span>
            <Arrow strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </div>
  );
}

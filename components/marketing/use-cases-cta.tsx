import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type UseCasesCtaProps = {
  id?: string;
  className?: string;
  /** Approved headline; defaults to the site closing line. */
  title?: string;
  /** Approved supporting copy; defaults to the site closing body. */
  body?: string;
  /** Talk to Sales target, e.g. pre-filled with a service area. */
  salesHref?: string;
};

/** Network nodes for the background pattern (viewBox 640 x 360). */
const NODES = [
  { x: 130, y: 220 },
  { x: 260, y: 100 },
  { x: 390, y: 180 },
  { x: 510, y: 70 },
  { x: 590, y: 190 },
] as const;

const LINKS: readonly [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [2, 4],
  [3, 4],
];

/**
 * Use Cases closing CTA: the platform dark-band layout, shorter, on the
 * page's alternating section tint, with a dot grid and a dashed node network in the background
 * (echoing the use-case section illustrations).
 */
export function UseCasesCta({
  id = "cta",
  className,
  title = HOME.final.headline,
  body = HOME.final.body,
  salesHref = SITE_CTAS.talkToSales.href,
}: UseCasesCtaProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("bg-background", className)}
    >
      <Container className="py-6 sm:py-8 lg:py-10">
        <div className="relative flex min-h-[340px] flex-col justify-between gap-10 overflow-hidden rounded-[20px] bg-[color-mix(in_oklab,var(--surface),var(--ink)_4%)] p-7 text-ink ring-1 ring-hairline sm:rounded-[28px] sm:p-10 lg:min-h-[380px] lg:p-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 640 360"
            fill="none"
            preserveAspectRatio="xMaxYMid slice"
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-full opacity-40 select-none sm:w-[75%] sm:opacity-100 lg:w-[60%]"
          >
            <defs>
              <pattern
                id={`${id}-dots`}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <circle
                  cx="8"
                  cy="8"
                  r="1.2"
                  fill="var(--ink)"
                  opacity="0.16"
                />
              </pattern>
              <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="white" stopOpacity="0" />
                <stop offset="0.35" stopColor="white" stopOpacity="1" />
              </linearGradient>
              <mask id={`${id}-mask`}>
                <rect width="640" height="360" fill={`url(#${id}-fade)`} />
              </mask>
            </defs>
            <g mask={`url(#${id}-mask)`}>
              <rect width="640" height="360" fill={`url(#${id}-dots)`} />
              {LINKS.map(([from, to]) => (
                <line
                  key={`${from}-${to}`}
                  x1={NODES[from].x}
                  y1={NODES[from].y}
                  x2={NODES[to].x}
                  y2={NODES[to].y}
                  stroke="var(--brand)"
                  strokeOpacity="0.6"
                  strokeWidth="1.25"
                  strokeDasharray="4 5"
                />
              ))}
              {NODES.map((node, index) => (
                <g key={index}>
                  <rect
                    x={node.x - 22}
                    y={node.y - 22}
                    width="44"
                    height="44"
                    rx="11"
                    fill="var(--background)"
                    stroke="var(--hairline)"
                  />
                  <circle cx={node.x} cy={node.y} r="4.5" fill="var(--brand)" />
                </g>
              ))}
              <circle
                cx={NODES[2].x}
                cy={NODES[2].y}
                r="64"
                stroke="var(--ink)"
                strokeOpacity="0.25"
                strokeDasharray="2 5"
              />
            </g>
          </svg>

          <div className="relative flex max-w-[760px] flex-col gap-4 sm:gap-5">
            <p className="text-[13px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Let’s talk
            </p>
            <h2
              id={titleId}
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.6vw,3.75rem)] leading-none font-medium tracking-[-0.03em] text-balance"
            >
              {title}
            </h2>
          </div>

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-[440px] text-base leading-[1.6] text-muted-foreground">
              {body}
            </p>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                href={SITE_CTAS.requestDemo.href}
                className="inline-flex h-[54px] items-center justify-center rounded-full border border-ink/30 px-7 text-base font-medium whitespace-nowrap text-ink transition-colors duration-200 hover:border-ink hover:bg-ink/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                {SITE_CTAS.requestDemo.label}
              </Link>
              <Link
                href={salesHref}
                className="group inline-flex h-[54px] items-center justify-between gap-3 rounded-full bg-ink pr-2 pl-7 text-base font-semibold whitespace-nowrap text-background transition-colors duration-200 hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:justify-center"
              >
                {SITE_CTAS.talkToSales.label}
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-brand text-brand-foreground transition-colors duration-200 group-hover:bg-brand-hover"
                >
                  <ArrowUpRightIcon className="size-[18px] stroke-2 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

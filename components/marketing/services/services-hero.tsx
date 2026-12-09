import Link from "next/link";
import {
  ArrowRightIcon,
  Building2,
  Landmark,
  Network,
  RadioTower,
  type LucideIcon,
} from "lucide-react";

import {
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME, PILLAR_ORDER, SOLUTIONS } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Services hub, editorial top: a split headline (one phrase in brand red), the circuit banner with the glowing Telecel chip and a
 * corner notch, then the "who we serve" strip. All copy is approved; the
 * counts are derived from the service catalogue.
 */

/** Who-we-serve card marks, one per audience. */
const AUDIENCE_ICONS: Record<
  (typeof SOLUTION_PAGES)[number]["slug"],
  LucideIcon
> = {
  "mobile-operators": RadioTower,
  enterprises: Building2,
  "governments-institutions": Landmark,
  "wholesale-aggregators": Network,
};

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** "International capability. One managed experience." on three lines. */
const [FIRST, SECOND] = HOME.pillars.title.split(/(?<=\.)\s+/);
const FIRST_WORDS = FIRST.split(" ");
const SECOND_WORDS = SECOND.split(" ");

const SERVICE_COUNT = PILLAR_ORDER.reduce(
  (sum, slug) => sum + SERVICE_PILLARS[slug].subServices.length,
  0,
);

type Trace = { d: string; ex: number; ey: number; red: boolean; o: number };

/** Circuit traces fanning out of the central chip (viewBox 1320 × 480). */
const TRACES: Trace[] = Array.from({ length: 40 }, (_, i) => {
  const side = i % 4;
  const k = Math.floor(i / 4);
  const red = i % 7 === 0;
  const o = 0.18 + (i % 3) * 0.08;
  if (side === 0 || side === 1) {
    const dir = side === 0 ? -1 : 1;
    const sx = side === 0 ? 560 : 760;
    const sy = 155 + k * 18;
    const ex = sx + dir * (120 + k * 45);
    const my = sy + (k % 2 ? -dir : dir) * (20 + k * 6);
    return {
      d: `M${sx} ${sy} H${sx + dir * 60} L${sx + dir * 90} ${my} H${ex}`,
      ex,
      ey: my,
      red,
      o,
    };
  }
  const dir = side === 2 ? -1 : 1;
  const sx = 575 + k * 18;
  const sy = side === 2 ? 140 : 340;
  const ex = sx + (k - 5) * 8;
  const ey = sy + dir * (60 + (k % 3) * 20);
  return {
    d: `M${sx} ${sy} V${sy + dir * 30} L${ex} ${sy + dir * 50} V${ey}`,
    ex,
    ey,
    red,
    o,
  };
});

export function ServicesHero() {
  return (
    <>
      {/* 1 · Split headline; copy and CTA sit on its baseline. */}
      <section
        aria-labelledby="services-title"
        className="flex flex-wrap items-end justify-between gap-10 px-[6%] pt-14 pb-12 sm:pt-20 lg:pt-[88px] lg:pb-14"
      >
        <h1
          id="services-title"
          className="flex-[1_1_620px] font-heading text-[length:clamp(2.75rem,6.2vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.03em] text-ink"
        >
          <span className="block">
            {FIRST_WORDS[0]}{" "}
            <span className="text-brand">{FIRST_WORDS.slice(1).join(" ")}</span>
          </span>
          <span className="block">{SECOND_WORDS.slice(0, -1).join(" ")}</span>
          <span className="block">{SECOND_WORDS.at(-1)}</span>
        </h1>
        <div className="flex flex-[0_1_360px] flex-col gap-6 pb-3">
          <p className="leading-[1.65] text-muted-foreground">
            {HOME.hero.serviceLine}
          </p>
          <Link
            href={SITE_CTAS.talkToSales.href}
            className={cn(
              "group inline-flex h-[52px] w-fit items-center gap-2.5 rounded-xl bg-ink px-6 text-[15px] font-semibold text-background transition-colors duration-200 hover:bg-brand hover:text-white",
              FOCUS_RING,
            )}
          >
            {SITE_CTAS.talkToSales.label}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      {/* 2 · Circuit banner: traces run into a glowing Telecel chip. */}
      <div className="relative mx-2 h-[260px] overflow-hidden rounded-[24px] bg-[radial-gradient(ellipse_at_50%_55%,#2a0b0c_0%,#0b0b0c_60%)] sm:mx-4 sm:h-[380px] lg:h-[480px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1320 480"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full"
        >
          {TRACES.map((t, i) => {
            const color = t.red ? "#e32526" : `rgb(255 255 255 / ${t.o})`;
            return (
              <g key={i}>
                <path d={t.d} stroke={color} strokeWidth="1.2" fill="none" />
                <circle cx={t.ex} cy={t.ey} r="2.5" fill={color} />
              </g>
            );
          })}
          <rect
            x="560"
            y="140"
            width="200"
            height="200"
            rx="22"
            fill="#111113"
            stroke="rgb(255 255 255 / 0.25)"
          />
          <rect
            x="580"
            y="160"
            width="160"
            height="160"
            rx="14"
            fill="none"
            stroke="rgb(227 38 43 / 0.7)"
            strokeWidth="2"
          />
        </svg>
        {/* the chip scales with the slice-fitted SVG: 120 / 480 of its height */}
        <span
          aria-hidden="true"
          className="chip-glow absolute top-1/2 left-1/2 flex aspect-square h-1/4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[18%] bg-brand font-heading text-[length:clamp(2rem,4.4vw,3.5rem)] leading-none font-semibold text-white"
        >
          t
        </span>
        <p className="absolute bottom-0 left-0 flex items-center gap-2.5 rounded-tr-[20px] bg-surface px-5 py-3.5 text-sm font-semibold text-ink">
          <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
          {PILLAR_ORDER.length} service areas · {SERVICE_COUNT} specialist
          services
        </p>
      </div>

      {/* 3 · Who we serve: one card per audience, then a rule. */}
      <section aria-labelledby="services-audiences" className="px-[6%] pt-16">
        <h2 id="services-audiences" className="sr-only">
          Who we serve
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {SOLUTION_PAGES.map((page) => {
            const Icon = AUDIENCE_ICONS[page.slug];
            return (
              <li key={page.slug}>
                <Link
                  href={marketingChildPath(ROUTES.solutions, page.slug)}
                  className={cn(
                    "group flex h-full flex-col rounded-xl border border-hairline bg-background p-6 transition-[border-color,box-shadow] duration-200 hover:border-ink/20 hover:shadow-[0_14px_32px_-20px_rgb(23_23_23/0.35)]",
                    FOCUS_RING,
                  )}
                >
                  {/* Two-tone mark: soft red tile behind a solid one. */}
                  <span aria-hidden="true" className="relative block size-11">
                    <span className="absolute top-0 left-0 size-8 rounded-lg bg-brand/20" />
                    <span className="absolute right-0 bottom-0 flex size-8 items-center justify-center rounded-lg bg-brand text-brand-foreground transition-colors duration-200 group-hover:bg-ink">
                      <Icon className="size-[18px]" strokeWidth={1.75} />
                    </span>
                  </span>
                  <span className="mt-6 font-heading text-lg leading-tight font-semibold tracking-[-0.01em] text-ink">
                    {page.title}
                  </span>
                  <span className="mt-2 text-[15px] leading-[1.55] text-muted-foreground">
                    {SOLUTIONS[page.slug].headline}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div
          aria-hidden="true"
          className="mt-12 flex items-center gap-5 text-[13px] font-semibold text-ink/75"
        >
          <span className="h-px flex-1 bg-hairline" />
          Who we serve
          <span className="h-px flex-1 bg-hairline" />
        </div>
      </section>
    </>
  );
}

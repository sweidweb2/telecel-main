import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type SignalRidgelinesCtaProps = {
  id?: string;
  className?: string;
};

type RidgeRow = {
  d: string;
  fill: string;
  stroke: string;
  w: number;
};

const VIEW_W = 1280;
const VIEW_H = 600;
const RIDGE_COUNT = 26;

/** Deterministic ridgeline geometry from the CTA E artboard. */
function buildRidgeRows(): RidgeRow[] {
  const rows: RidgeRow[] = [];
  const x0 = 560;
  const x1 = 1290;

  for (let j = 0; j < RIDGE_COUNT; j++) {
    const y0 = 200 + j * 14;
    const amp =
      170 * (0.35 + 0.65 * Math.sin((Math.PI * (j + 1)) / (RIDGE_COUNT + 1)));
    let d = "";

    for (let x = x0; x <= x1; x += 6) {
      const env = Math.exp(-Math.pow(x - 930, 2) / (2 * 140 * 140));
      const n =
        0.55 +
        0.45 * Math.sin(x * 0.043 + j * 0.9) * Math.cos(x * 0.012 - j * 0.37);
      const y = y0 - env * n * amp + 2.5 * Math.sin(x * 0.21 + j * 1.7) * env;
      d += (x === x0 ? "M" : "L") + x + " " + y.toFixed(1);
    }

    const fill = `${d}L${x1} 600L${x0} 600Z`;
    const hot = j >= 11 && j <= 13;
    rows.push({
      d,
      fill,
      stroke: hot
        ? "var(--brand)"
        : `rgba(23,23,23,${(0.12 + (0.35 * j) / RIDGE_COUNT).toFixed(2)})`,
      w: hot ? 2 : 1.2,
    });
  }

  return rows;
}

const RIDGE_ROWS = buildRidgeRows();

/**
 * Closing CTA: light band with signal ridgelines and Talk to Sales /
 * Request a Demo — last marketing section before the footer.
 */
export function SignalRidgelinesCta({
  id = "cta",
  className,
}: SignalRidgelinesCtaProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "relative overflow-hidden border-t bg-background text-ink",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMaxYMid slice"
          className="absolute inset-0 h-full w-full opacity-50 sm:opacity-80 lg:opacity-100"
        >
          {RIDGE_ROWS.map((row, index) => (
            <g key={index}>
              <path d={row.fill} fill="var(--background)" />
              <path
                d={row.d}
                fill="none"
                stroke={row.stroke}
                strokeWidth={row.w}
                strokeLinejoin="round"
              />
            </g>
          ))}
        </svg>
        <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-background via-background/90 to-transparent sm:w-[58%] lg:w-[48%]" />
      </div>

      <Container className="relative grid min-h-[min(600px,85vw)] items-center py-16 lg:py-20">
        <div className="flex max-w-[500px] flex-col gap-6">
          <p className="text-[13px] font-medium tracking-[0.16em] text-brand uppercase">
            Let’s talk
          </p>
          <h2
            id={titleId}
            className="max-w-[18ch] font-heading text-[length:clamp(2.25rem,5vw,3.75rem)] leading-[1.04] font-medium tracking-[-0.025em] text-balance"
          >
            {HOME.final.headline}
          </h2>
          <p className="max-w-[420px] text-base leading-[1.6] text-muted-foreground">
            {HOME.final.body}
          </p>
          <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-3">
            <Link
              href={SITE_CTAS.talkToSales.href}
              className="group inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-full bg-brand px-[26px] py-[15px] text-[15px] font-medium text-white transition-colors duration-200 hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto"
            >
              {SITE_CTAS.talkToSales.label}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href={SITE_CTAS.requestDemo.href}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-ink/25 px-[26px] py-[15px] text-[15px] font-medium text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:w-auto"
            >
              {SITE_CTAS.requestDemo.label}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

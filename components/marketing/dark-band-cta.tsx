import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type DarkBandCtaProps = {
  id?: string;
  className?: string;
  /** Defaults to the approved closing headline. */
  title?: string;
  /** Defaults to the approved closing body. */
  body?: string;
  /** Talk to Sales target, e.g. pre-filled with a service area. */
  salesHref?: string;
};

/** Concentric rings from the CTA C artboard (r = 42 … 378). */
const RINGS = Array.from({ length: 9 }, (_, i) => (i + 1) * 42);

/**
 * Closing CTA — Brand band (CTA C) in the black variant: rounded #111 panel
 * with concentric signal rings, headline, body and Request a Demo /
 * Talk to Sales pills.
 */
export function DarkBandCta({
  id = "cta",
  className,
  title = HOME.final.headline,
  body = HOME.final.body,
  salesHref = SITE_CTAS.talkToSales.href,
}: DarkBandCtaProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("bg-background", className)}
    >
      <Container className="py-6 sm:py-8 lg:py-10">
        <div className="relative flex min-h-[min(560px,140vw)] flex-col justify-between gap-12 overflow-hidden rounded-[20px] bg-[#111111] p-7 text-white ring-1 ring-white/10 sm:rounded-[28px] sm:p-12 lg:p-20">
          <svg
            aria-hidden="true"
            viewBox="0 0 760 760"
            fill="none"
            className="pointer-events-none absolute -top-[120px] -right-[220px] size-[520px] opacity-60 select-none sm:size-[640px] sm:opacity-100 lg:size-[760px]"
          >
            {RINGS.map((r) => (
              <circle
                key={r}
                cx="380"
                cy="380"
                r={r}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
              />
            ))}
            <circle cx="380" cy="380" r="6" fill="#FFFFFF" />
            <circle cx="168" cy="520" r="5" fill="#FFFFFF" />
            <circle cx="560" cy="210" r="5" fill="#FFFFFF" />
            <path
              d="M168 520 Q 260 360 380 380 T 560 210"
              stroke="#FFFFFF"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
          </svg>

          <div className="relative flex max-w-[940px] flex-col gap-5 sm:gap-7">
            <p className="text-[13px] font-semibold tracking-[0.18em] text-white/85 uppercase">
              Contact
            </p>
            <h2
              id={titleId}
              className="max-w-[16ch] font-heading text-[length:clamp(2.5rem,6vw,5.25rem)] leading-none font-medium tracking-[-0.03em] text-balance"
            >
              {title}
            </h2>
          </div>

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-[460px] text-base leading-[1.6] text-white/90 sm:text-lg">
              {body}
            </p>
            <div className="flex w-full flex-col gap-3.5 sm:w-auto sm:flex-row">
              <Link
                href={SITE_CTAS.requestDemo.href}
                className="inline-flex h-[58px] items-center justify-center rounded-full border border-white/50 px-7 text-base font-medium whitespace-nowrap text-white transition-colors duration-200 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {SITE_CTAS.requestDemo.label}
              </Link>
              <Link
                href={salesHref}
                className="group inline-flex h-[58px] items-center justify-between gap-3 rounded-full bg-white pr-2.5 pl-7 text-base font-semibold whitespace-nowrap text-[#111111] transition-colors duration-200 hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:justify-center"
              >
                {SITE_CTAS.talkToSales.label}
                <span
                  aria-hidden="true"
                  className="inline-flex size-10 items-center justify-center rounded-full bg-[#111111] text-white transition-colors duration-200 group-hover:bg-brand"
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

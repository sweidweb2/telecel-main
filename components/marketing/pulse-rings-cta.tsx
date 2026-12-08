import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type PulseRingsCtaProps = {
  id?: string;
  className?: string;
};

/**
 * Closing CTA — Pulse rings (CTA D), light surface: headline with inline
 * marks, Talk to Sales orb, Request a Demo, and expanding rings.
 */
export function PulseRingsCta({ id = "cta", className }: PulseRingsCtaProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "pulse-rings relative overflow-hidden border-t bg-background text-ink",
        className,
      )}
    >
      <Container className="relative grid min-h-[min(600px,92vw)] items-center gap-12 py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="relative z-10 flex flex-col gap-7 lg:col-span-7">
          <h2
            id={titleId}
            className="max-w-[18ch] font-heading text-[length:clamp(2.5rem,6vw,4.75rem)] leading-[1.08] font-medium tracking-[-0.03em] text-balance"
          >
            Ready to{" "}
            <span
              aria-hidden="true"
              className="relative top-[-0.08em] mx-1 inline-flex h-[0.72em] w-[1.55em] items-center justify-center rounded-full bg-ink align-middle sm:mx-1.5"
            >
              <ArrowRightIcon className="size-[0.38em] text-background" />
            </span>{" "}
            connect the next{" "}
            <span
              aria-hidden="true"
              className="relative top-[-0.06em] mx-1 inline-block h-[0.48em] w-[0.95em] rounded-t-full bg-brand align-middle sm:mx-1.5"
            />{" "}
            opportunity?
          </h2>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
            <p className="max-w-[380px] text-base leading-[1.6] text-muted-foreground">
              {HOME.final.body}
            </p>
            <Link
              href={SITE_CTAS.requestDemo.href}
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink/30 px-6 py-3.5 text-[15px] font-medium whitespace-nowrap transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {SITE_CTAS.requestDemo.label}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[280px] w-full max-w-[420px] items-center justify-center lg:col-span-5 lg:mx-0 lg:min-h-[420px] lg:max-w-none">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 size-[min(100%,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/25"
          />
          <div
            aria-hidden="true"
            className="pulse-rings-ring absolute top-1/2 left-1/2 size-[min(72%,300px)] rounded-full border-[1.5px] border-brand/55"
          />
          <div
            aria-hidden="true"
            className="pulse-rings-ring absolute top-1/2 left-1/2 size-[min(72%,300px)] rounded-full border-[1.5px] border-brand/55 [animation-delay:1.5s]"
          />
          <div
            aria-hidden="true"
            className="pulse-rings-ring absolute top-1/2 left-1/2 size-[min(72%,300px)] rounded-full border-[1.5px] border-brand/55 [animation-delay:3s]"
          />

          <Link
            href={SITE_CTAS.talkToSales.href}
            className="group relative z-10 flex size-[min(56vw,220px)] flex-col items-center justify-center gap-2.5 rounded-full bg-brand font-heading text-[clamp(1.05rem,2.4vw,1.375rem)] font-medium text-white shadow-[0_20px_60px_rgba(0,0,0,0.12)] transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring motion-safe:hover:scale-[1.06]"
          >
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-[30px] stroke-[2]"
            />
            {SITE_CTAS.talkToSales.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}

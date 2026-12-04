import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type TalkToSalesSectionProps = {
  id?: string;
  title?: string;
  description?: string;
  /** Kept for call sites; the band is always the red close. */
  tone?: "default" | "surface";
  className?: string;
  /** Show Request a Demo beside Talk to Sales. */
  showRequestDemo?: boolean;
  /** Kept for call sites; no longer drawn. */
  showMotif?: boolean;
};

const ON_RED =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

/**
 * The page close: one red band with the approved final headline and the two
 * contact routes, straight into the night footer.
 */
export function TalkToSalesSection({
  id = "cta",
  title = HOME.final.headline,
  description = HOME.final.body,
  className,
  showRequestDemo = true,
}: TalkToSalesSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("bg-brand text-white", className)}
    >
      <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
        <div className="lg:col-span-8">
          <h2
            id={`${id}-title`}
            className="max-w-[18ch] font-heading text-[length:clamp(2.25rem,4.6vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.03em]"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-6 max-w-[52ch] text-lg leading-8 text-white/85">
              {description}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-self-end">
          <Link
            href={SITE_CTAS.talkToSales.href}
            className={cn(
              "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 font-medium text-[var(--night)] transition-colors duration-200 hover:bg-[var(--night)] hover:text-white",
              ON_RED,
            )}
          >
            {SITE_CTAS.talkToSales.label}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
          {showRequestDemo ? (
            <Link
              href={SITE_CTAS.requestDemo.href}
              className={cn(
                "inline-flex h-12 items-center justify-center rounded-full border border-white/60 px-6 font-medium transition-colors duration-200 hover:border-white hover:bg-white hover:text-brand",
                ON_RED,
              )}
            >
              {SITE_CTAS.requestDemo.label}
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}

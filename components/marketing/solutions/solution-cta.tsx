import Link from "next/link";

import { SITE_CTAS } from "@/constants/site-nav";
import { cn } from "@/lib/utils";

const FOCUS =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink";

function Arrow({ strokeWidth }: { strokeWidth: number }) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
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
 * Solution-page closing CTA (design reference "CTA section"): a bordered
 * white card split in two. Left: "Let's talk" and the headline over quiet
 * concentric rings; right: the approved body and two full-width actions.
 */
export function SolutionCta({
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
  return (
    <div className={cn("px-[clamp(16px,3.6vw,52px)] py-[52px]", className)}>
      <section
        id="cta"
        aria-labelledby="cta-title"
        className="mx-auto flex max-w-[1336px] flex-wrap overflow-hidden rounded-[12px] border border-[#dededa] bg-background text-ink dark:border-hairline"
      >
        <div className="relative flex min-h-[400px] min-w-0 flex-[999_1_560px] flex-col justify-center overflow-hidden bg-[#fafaf8] p-[clamp(32px,5vw,64px)] dark:bg-surface">
          <svg
            aria-hidden="true"
            width="520"
            height="424"
            viewBox="0 0 520 424"
            fill="none"
            stroke="currentColor"
            className="pointer-events-none absolute right-0 bottom-0 max-w-full text-[#ebebe8] dark:text-hairline"
          >
            {[100, 180, 260, 340].map((r) => (
              <circle key={r} cx="520" cy="424" r={r} />
            ))}
          </svg>
          <p className="absolute top-[clamp(32px,5vw,64px)] left-[clamp(32px,5vw,64px)] m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand">
            Let’s talk
          </p>
          <h2
            id="cta-title"
            className="relative m-0 max-w-[11em] font-heading text-[length:clamp(38px,4.7vw,68px)] leading-[1.06] font-medium tracking-[-0.02em] text-balance"
          >
            {title}
          </h2>
        </div>

        <div className="flex min-w-0 flex-[1_1_440px] flex-col justify-between gap-10 bg-[#fafaf8] px-[clamp(32px,3.4vw,48px)] py-[clamp(32px,5vw,64px)] relative -mt-px -ml-px border-t border-l border-[#e3e3df] dark:border-hairline dark:bg-surface">
          <p className="m-0 text-[19px] leading-[1.6] text-[#4a4a48] dark:text-muted-foreground">
            {body}
          </p>
          <div className="flex flex-col gap-3">
            <Link
              href={salesHref}
              className={cn(
                "group flex min-h-[60px] items-center justify-between gap-4 rounded-[6px] bg-[#df2022] px-6 text-[18px] font-semibold text-white no-underline transition-colors duration-200 hover:bg-[#c4181a] hover:text-white",
                FOCUS,
              )}
            >
              <span>{SITE_CTAS.talkToSales.label}</span>
              <Arrow strokeWidth={2} />
            </Link>
            <Link
              href={SITE_CTAS.requestDemo.href}
              className={cn(
                "group flex min-h-[60px] items-center justify-between gap-4 rounded-[6px] border border-[#8f8f8b] bg-background px-6 text-[18px] font-medium text-ink no-underline transition-colors duration-200 hover:bg-[#f3f3f1] dark:hover:bg-ink/5",
                FOCUS,
              )}
            >
              <span>{SITE_CTAS.requestDemo.label}</span>
              <Arrow strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

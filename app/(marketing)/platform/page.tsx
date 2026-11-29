import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { PlatformLayersInteractive } from "@/components/marketing/platform-layers-interactive";
import { TalkToSalesSection } from "@/components/marketing/talk-to-sales-section";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { PLATFORM_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { HOME, PILLAR_ORDER, PLATFORM } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(PLATFORM_BLUEPRINT);

const TITLE_ID = "platform-title";

/**
 * Platform (approved text pack): One Global B2B Platform with the five
 * layers as one interconnected model, the layer table, and How We Work.
 */
export default function Page() {
  return (
    <main>
      <section
        aria-labelledby={TITLE_ID}
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
            {PLATFORM.title}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id={TITLE_ID}
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {PLATFORM.headline}
            </h1>
            <p className="max-w-[52ch] leading-7 text-white/70 lg:col-span-5">
              {PLATFORM.body}
            </p>
          </div>
          <div className="mt-10 lg:mt-12">
            <PlatformLayersInteractive labelledBy={TITLE_ID} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="platform-lines" className="border-b">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2
              id="platform-lines"
              className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
            >
              {PLATFORM.lines.commercial}
            </h2>
          </div>
          <ol className="border-t border-ink lg:col-span-8">
            {PILLAR_ORDER.map((slug) => {
              const page = SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!;
              return (
                <li key={slug} className="border-b">
                  <Link
                    href={marketingChildPath(ROUTES.services, slug)}
                    className="group relative grid gap-2 overflow-hidden py-6 focus-visible:-outline-offset-4 focus-visible:outline-white sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="home-row-fill absolute inset-0 bg-[var(--night)] dark:bg-white/[0.06]"
                    />
                    <span className="relative font-mono text-xs tracking-[0.12em] text-muted-foreground transition-colors duration-[280ms] group-hover:text-[var(--brand-on-night)] group-focus-visible:text-[var(--brand-on-night)] sm:col-span-1 sm:pl-3">
                      {SERVICE_PILLARS[slug].code}
                    </span>
                    <span className="relative font-heading text-2xl font-medium tracking-tight transition-colors duration-[280ms] group-hover:text-white group-focus-visible:text-white sm:col-span-5">
                      {page.title}
                    </span>
                    <span className="relative text-muted-foreground transition-colors duration-[280ms] group-hover:text-white/75 group-focus-visible:text-white/75 sm:col-span-5">
                      {PLATFORM.layers[slug].value}
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="relative size-5 text-muted-foreground transition-[translate,color] duration-[280ms] group-hover:text-white group-focus-visible:text-white motion-safe:group-hover:translate-x-1 sm:col-span-1 sm:mr-3 sm:justify-self-end"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section
        id="how-we-work"
        aria-labelledby="platform-how"
        className="on-night scroll-mt-28 bg-[var(--night)] text-white"
      >
        <Container className="py-16 lg:py-24">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
            How We Work
          </p>
          <h2
            id="platform-how"
            className="mt-6 max-w-[16ch] font-heading text-4xl leading-[1.05] font-medium tracking-tight sm:text-6xl"
          >
            {HOME.delivery.title}
          </h2>
          <ol className="relative mt-14 grid gap-y-10 border-l border-white/20 pl-7 xl:mt-20 xl:grid-cols-5 xl:gap-x-6 xl:border-l-0 xl:pl-0 xl:before:absolute xl:before:inset-x-0 xl:before:top-0 xl:before:h-0.5 xl:before:bg-gradient-to-r xl:before:from-[var(--brand-on-night)] xl:before:via-white/20 xl:before:to-white/20">
            <span aria-hidden="true" className="rail-run hidden xl:block" />
            {HOME.delivery.steps.map((step, index) => (
              <li
                key={step.key}
                id={step.key}
                className="relative scroll-mt-28 xl:pt-7"
              >
                <span
                  aria-hidden="true"
                  className={
                    index === 0
                      ? "absolute top-1.5 -left-[33px] size-2.5 rounded-full bg-[var(--brand-on-night)] xl:-top-[5px] xl:left-0 xl:size-3"
                      : "absolute top-1.5 -left-[33px] size-2.5 rounded-full bg-white xl:-top-[5px] xl:left-0 xl:size-3"
                  }
                />
                <h3 className="font-heading text-2xl font-medium tracking-tight xl:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[32ch] leading-7 text-white/75">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <TalkToSalesSection />
    </main>
  );
}

import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { CableLineProcess } from "@/components/marketing/cable-line-process";
import { PlatformLayersInteractive } from "@/components/marketing/platform-layers-interactive";
import { SignalRidgelinesCta } from "@/components/marketing/signal-ridgelines-cta";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { PLATFORM_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { PILLAR_ORDER, PLATFORM } from "@/constants/text-pack";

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
        className="border-b bg-background text-ink"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
            {PLATFORM.title}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id={TITLE_ID}
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {PLATFORM.headline}
            </h1>
            <p className="max-w-[52ch] leading-7 text-muted-foreground lg:col-span-5">
              {PLATFORM.body}
            </p>
          </div>
          <div className="mt-8 lg:mt-0">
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
                    className="group relative grid gap-2 overflow-hidden py-6 focus-visible:-outline-offset-4 focus-visible:outline-ring sm:grid-cols-12 sm:items-center sm:gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="home-row-fill pointer-events-none absolute inset-0"
                    />
                    <span className="relative font-heading text-2xl font-medium tracking-tight sm:col-span-6 sm:pl-3">
                      {page.title}
                    </span>
                    <span className="relative text-muted-foreground sm:col-span-5">
                      {PLATFORM.layers[slug].value}
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="relative size-5 text-muted-foreground transition-[translate,color] duration-[280ms] group-hover:text-brand group-focus-visible:text-brand motion-safe:group-hover:translate-x-1 sm:col-span-1 sm:mr-3 sm:justify-self-end"
                    />
                  </Link>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <CableLineProcess />

      <SignalRidgelinesCta />
    </main>
  );
}

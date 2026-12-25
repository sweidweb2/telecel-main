import { getPageContent } from "@/data/page-content";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { CableLineProcess } from "@/components/marketing/cable-line-process";
import { PlatformHero } from "@/components/marketing/platform-hero";
import { DarkBandCta } from "@/components/marketing/dark-band-cta";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { PLATFORM_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { PILLAR_ORDER } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(PLATFORM_BLUEPRINT);

const TITLE_ID = "platform-title";

/**
 * Platform (approved text pack): One Global B2B Platform hero, How We Work,
 * then the layer table.
 */
export default async function Page() {
  const { hero, layers } = await getPageContent("platform");
  return (
    <main>
      <PlatformHero copy={hero} titleId={TITLE_ID} />

      <CableLineProcess />

      {/* Same warm gradient as the hero above. */}
      <section
        aria-labelledby="platform-lines"
        className="border-b bg-gradient-to-b from-[#f2efee] to-white text-[#171717]"
      >
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2
              id="platform-lines"
              className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
            >
              {layers.headline}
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
                      {layers.values[slug]}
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

      <DarkBandCta />
    </main>
  );
}

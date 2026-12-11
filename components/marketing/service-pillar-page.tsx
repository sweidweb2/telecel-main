import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { CableLineProcess } from "@/components/marketing/cable-line-process";
import {
  FOCUS,
  PILLAR_ICONS,
  PillarHero,
  pad,
} from "@/components/marketing/pillar-page/pillar-hero";
import { PillarServices } from "@/components/marketing/pillar-page/pillar-services";
import { CloudObject } from "@/components/marketing/pillars/cloud-object";
import { IotObject } from "@/components/marketing/pillars/iot-object";
import { MessagingObject } from "@/components/marketing/pillars/messaging-object";
import { NetworkObject } from "@/components/marketing/pillars/network-object";
import { PillarStage } from "@/components/marketing/pillars/render-kit";
import { SecurityObject } from "@/components/marketing/pillars/security-object";
import { AUDIENCE_ICONS } from "@/components/marketing/solutions/shared";
import { DarkBandCta } from "@/components/marketing/dark-band-cta";
import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import {
  pillarContactHref,
  type ServicePillar,
} from "@/constants/service-pillars";
import { HOME, SOLUTIONS, showHeld } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type PillarSlug = ServicePillar["slug"];

/** Interactive pillar objects: held until cleared (dev/staging only). */
const PILLAR_OBJECT: Record<
  PillarSlug,
  ComponentType<{ className?: string }>
> = {
  "interactions-voice-messaging": MessagingObject,
  cybersecurity: SecurityObject,
  "cloud-data-centre": CloudObject,
  "network-enterprise-connectivity": NetworkObject,
  "iot-digital-services": IotObject,
};

const SERVICES_ID = "services";

const EYEBROW = "m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand";
const H2 =
  "m-0 font-heading text-[length:clamp(36px,3.8vw,54px)] leading-[1.1] font-medium tracking-[-0.02em] text-balance";
const BAND = "px-[clamp(16px,3.6vw,52px)] py-16 text-ink lg:py-24";

/**
 * Service pillar page: image hero with the included areas, the approved
 * services as an anchored spec sheet, the five-step delivery model, the
 * customers it serves, the other service lines, and the pillar's own close.
 * All copy is approved; counts are derived from the catalogue.
 */
export function ServicePillarPage({
  pillar,
  title,
}: {
  pillar: ServicePillar;
  title: string;
  /** Kept for the route signature; the hero uses the pillar intro. */
  description?: string;
}) {
  const contactHref = pillarContactHref(pillar.slug);
  const buyers = SOLUTION_PAGES.filter((page) =>
    pillar.buyers.includes(page.slug),
  );
  const siblings = SERVICE_PILLAR_PAGES.filter(
    (page) => page.slug !== pillar.slug,
  );
  const PillarObject = PILLAR_OBJECT[pillar.slug];

  return (
    <main className="text-ink">
      <PillarHero
        pillar={pillar}
        title={title}
        contactHref={contactHref}
        servicesId={SERVICES_ID}
      />

      <PillarServices
        pillar={pillar}
        title={title}
        id={SERVICES_ID}
        className="bg-background"
      />

      {showHeld ? (
        <section
          aria-label={`${title}: interactive figure`}
          className="on-night bg-[var(--night)] px-[clamp(16px,3.6vw,52px)] py-16 text-white lg:py-24"
        >
          <div className="mx-auto max-w-[1336px]">
            <PillarStage
              figure={
                SERVICE_PILLAR_PAGES.findIndex((p) => p.slug === pillar.slug) +
                1
              }
              title={title}
            >
              <PillarObject />
            </PillarStage>
          </div>
        </section>
      ) : null}

      {/* The delivery model: the same cable-line process as Platform. */}
      <CableLineProcess />

      {/* Customers this line is built for */}
      <section
        aria-labelledby="pillar-buyers"
        className={cn(BAND, "border-b border-hairline bg-surface")}
      >
        <div className="mx-auto max-w-[1336px]">
          <div className="flex flex-col gap-3">
            <p className={EYEBROW}>Solutions</p>
            <h2 id="pillar-buyers" className={H2}>
              Solutions by customer
            </h2>
          </div>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {buyers.map((buyer) => {
              const Icon = AUDIENCE_ICONS[buyer.slug];
              return (
                <li key={buyer.slug}>
                  <Link
                    href={marketingChildPath(ROUTES.solutions, buyer.slug)}
                    className={cn(
                      "group flex h-full flex-col rounded-[16px] bg-background p-7 ring-1 ring-hairline transition-shadow duration-300 hover:shadow-[0_22px_48px_-28px_rgb(23_23_23/0.4)]",
                      FOCUS,
                    )}
                  >
                    <span className="flex size-11 items-center justify-center rounded-xl bg-[#df2022]/10 text-[#c81a1c] transition-colors duration-200 group-hover:bg-[#df2022] group-hover:text-white dark:text-brand">
                      <Icon
                        aria-hidden="true"
                        className="size-5"
                        strokeWidth={1.75}
                      />
                    </span>
                    <span className="mt-8 font-heading text-[24px] leading-tight font-medium tracking-[-0.01em]">
                      {buyer.title}
                    </span>
                    <span className="mt-3 flex-1 text-[16px] leading-[1.6] text-muted-foreground">
                      {SOLUTIONS[buyer.slug].headline}
                    </span>
                    <span className="mt-7 inline-flex items-center gap-2 text-[15px] font-semibold">
                      {HOME.solutions.items[buyer.slug].cta}
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 text-[#c81a1c] transition-transform duration-200 motion-safe:group-hover:translate-x-1 dark:text-brand"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* The other service lines */}
      <nav
        aria-labelledby="pillar-siblings"
        className={cn(BAND, "bg-background")}
      >
        <div className="mx-auto max-w-[1336px]">
          <div className="flex flex-col gap-3">
            <p className={EYEBROW}>Services</p>
            <h2 id="pillar-siblings" className={cn(H2, "max-w-[22ch]")}>
              {HOME.pillars.title}
            </h2>
          </div>
          <ul className="mt-12 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {siblings.map((page, i) => {
              const Icon = PILLAR_ICONS[page.slug];
              const item = HOME.pillars.items[page.slug];
              return (
                <li
                  key={page.slug}
                  className={cn(
                    "border-b border-hairline",
                    i % 2 === 1 && "sm:border-l",
                    i > 0 && "lg:border-l",
                  )}
                >
                  <Link
                    href={marketingChildPath(ROUTES.services, page.slug)}
                    className={cn(
                      "group relative flex h-full flex-col px-1 pt-7 pb-8 sm:px-6",
                      FOCUS,
                      "focus-visible:-outline-offset-2",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-[#df2022] transition-transform duration-300 group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-xs text-muted-foreground">
                        {pad(i + 1)}
                      </span>
                      <Icon
                        aria-hidden="true"
                        className="size-5 text-ink/55 transition-colors group-hover:text-[#c81a1c] dark:group-hover:text-brand"
                        strokeWidth={1.5}
                      />
                    </span>
                    <span className="mt-10 font-heading text-[22px] leading-tight font-medium tracking-[-0.01em]">
                      {page.title}
                    </span>
                    <span className="mt-3 flex-1 text-[15px] leading-[1.6] text-muted-foreground">
                      {item.copy}
                    </span>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                      {item.cta}
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Close: the pillar's approved CTA */}
      <DarkBandCta
        title={pillar.cta.headline}
        body={pillar.cta.body}
        salesHref={contactHref}
      />
    </main>
  );
}

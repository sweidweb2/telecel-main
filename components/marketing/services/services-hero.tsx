import { getPageContent } from "@/data/page-content";
import { ServiceFinder } from "../service-finder";
import { ServiceLinks } from "../service-links";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import {
  SOLUTION_PAGES,
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { serviceAnchor, SERVICE_PILLARS } from "@/constants/service-pillars";
import { AUDIENCE_ICONS } from "@/components/marketing/solutions/shared";
import { SITE_CTAS } from "@/constants/site-nav";
import { PILLAR_ORDER } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

const entries = PILLAR_ORDER.flatMap((slug) =>
  SERVICE_PILLARS[slug].subServices.map(({ name }) => ({
    name,
    pillar: SERVICE_PILLAR_PAGES.find((page) => page.slug === slug)!.title,
    href: marketingChildPath(ROUTES.services, slug) + "#" + serviceAnchor(name),
  })),
);

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

export async function ServicesHero() {
  const [{ overview }, solutions] = await Promise.all([
    getPageContent("services"),
    getPageContent("solutions"),
  ]);
  const [first, ...rest] = overview.headline.split(/(?<=\.)\s+/);
  const FIRST_WORDS = first.split(" ");
  return (
    <>
      {/* 1 · Split headline; copy and CTA sit on its baseline. */}
      <section
        aria-labelledby="services-title"
        className="container-site grid gap-8 py-14 lg:grid-cols-[1.75fr_1fr] lg:items-end lg:pt-20 lg:pb-14"
      >
        <h1
          id="services-title"
          className="flex-[1_1_620px] font-heading text-[length:clamp(2rem,5.6vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.03em] text-ink"
        >
          <span className="block">
            {FIRST_WORDS[0]}{" "}
            <span className="text-brand">{FIRST_WORDS.slice(1).join(" ")}</span>
          </span>
          <span className="block">{rest.join(" ")}</span>
        </h1>
        <div className="flex flex-[0_1_360px] flex-col gap-6 pb-3">
          <p className="leading-[1.65] text-muted-foreground">
            {overview.body}
          </p>
          <Link
            href={SITE_CTAS.talkToSales.href}
            className={cn(
              "group inline-flex h-[52px] w-fit items-center gap-2.5 rounded-full bg-ink px-6 text-[15px] font-semibold text-background transition-colors duration-200 hover:bg-brand hover:text-white",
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

      <div className="container-site service-tools">
        <p className="text-sm font-medium">
          {PILLAR_ORDER.length} service areas &middot; {entries.length}{" "}
          specialist services
        </p>
        <ServiceFinder entries={entries} />
      </div>
      <ServiceLinks />
      <section
        aria-labelledby="services-audiences"
        className="container-site py-12 lg:py-20"
      >
        <h2
          id="services-audiences"
          className="mb-8 font-heading text-4xl font-medium tracking-tight sm:text-5xl"
        >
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
                    {solutions[page.slug].headline}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

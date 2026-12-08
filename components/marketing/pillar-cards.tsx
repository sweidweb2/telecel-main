import type React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { LineGlyph } from "@/components/marketing/home/line-glyph";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import type { HomeContent } from "@/constants/page-content";
import { HOME, PILLAR_ORDER } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * The five service pillars in the approved order, with the approved homepage
 * copy and "Explore …" CTAs. The lead card is a plain red ground; the other
 * four carry isometric
 * application illustrations above the title. Each card lists its approved
 * sub-services.
 */
/** Sub-services listed per card; the pillar page lists them all. */
const MAX_LISTED = 5;

export function PillarCards({
  className,
  items = HOME.pillars.items,
}: {
  className?: string;
  /** Card copy and CTAs; defaults to the approved text. */
  items?: HomeContent["pillars"]["items"];
}) {
  return (
    <ul
      className={cn(
        "pillar-deck grid gap-3 md:grid-cols-2 lg:grid-cols-6",
        className,
      )}
    >
      {PILLAR_ORDER.map((slug, i) => {
        const page = SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!;
        const pillar = SERVICE_PILLARS[slug];
        const home = items[slug];
        const lead = i === 0;
        return (
          <li
            key={slug}
            className={cn(
              "pillar-rise",
              lead ? "md:col-span-2 lg:col-span-4" : "lg:col-span-2",
            )}
            style={{ "--i": i } as React.CSSProperties}
          >
            <Link
              href={marketingChildPath(ROUTES.services, slug)}
              data-track="service_card_click"
              data-track-label={slug}
              aria-labelledby={`pillar-card-${slug}`}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-[22px] border p-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:p-7",
                lead
                  ? "border-transparent bg-brand text-white"
                  : "bg-surface hover:border-ink",
              )}
            >
              {lead ? (
                // the lead's art sits on a white plate so its grey and red read on the red ground
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-14 right-8 hidden w-36 md:block lg:top-1/2 lg:right-10 lg:w-[min(34%,16rem)] lg:-translate-y-[72%]"
                >
                  <span className="glyph-settle block aspect-square rounded-full bg-white p-[4%] shadow-[0_20px_40px_-28px_rgb(0_0_0/0.35)]">
                    <LineGlyph slug={slug} className="size-full" />
                  </span>
                </span>
              ) : null}
              <span className="relative z-10 flex items-center justify-end">
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </span>
              <span className="relative z-10 flex flex-col">
                {lead ? null : (
                  <span className="glyph-settle mx-auto mt-6 block aspect-square w-full max-w-[8rem] sm:max-w-[11.5rem]">
                    <LineGlyph slug={slug} className="size-full" />
                  </span>
                )}
                <span
                  id={`pillar-card-${slug}`}
                  className={cn(
                    "font-heading font-semibold tracking-[-0.02em]",
                    lead
                      ? "mt-8 max-w-[14ch] text-3xl leading-[1.05] sm:text-5xl"
                      : "mt-5 text-2xl leading-tight",
                  )}
                >
                  {page.title}
                </span>
                <span
                  className={cn(
                    lead
                      ? "mt-4 max-w-[40ch] leading-7"
                      : "mt-4 max-w-[52ch] leading-7",
                    lead ? "text-white" : "text-muted-foreground",
                  )}
                >
                  {home.copy}
                </span>
              </span>
              <span
                className={cn(
                  "relative z-10 mt-auto flex flex-col",
                  lead && "-translate-y-4 sm:-translate-y-5",
                )}
              >
                <span
                  className={cn("grid gap-x-6 pt-8", lead && "sm:grid-cols-2")}
                >
                  {pillar.subServices.slice(0, MAX_LISTED).map((sub) => (
                    <span
                      key={sub.name}
                      className={cn(
                        "flex items-center gap-2.5 border-t py-2 text-sm",
                        lead
                          ? "border-white/25 text-white"
                          : "border-border text-foreground/80",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1.5 shrink-0",
                          lead ? "bg-white" : "bg-brand",
                        )}
                      />
                      {sub.name}
                    </span>
                  ))}
                </span>
                {pillar.subServices.length > MAX_LISTED ? (
                  <span
                    className={cn(
                      "border-t py-2 text-sm",
                      lead
                        ? "border-white/25 text-white/75"
                        : "border-border text-muted-foreground",
                    )}
                  >
                    + {pillar.subServices.length - MAX_LISTED} more
                  </span>
                ) : null}
                <span
                  className={cn(
                    "mt-6 inline-flex items-center gap-2 font-medium",
                    lead ? "text-white" : "text-foreground",
                  )}
                >
                  {home.cta}
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

import { routeTarget } from "./solutions/shared";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { UseCaseIllustration } from "@/components/marketing/use-case-illustrations";
import type { UseCaseSlug } from "@/constants/text-pack";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

type UseCaseSectionItem = {
  slug: UseCaseSlug;
  title: string;
  headline: string;
  summary: string;
  services: readonly string[];
};

/**
 * Use Cases hub: one in-page section per use case (anchor id = slug).
 * Copy and an illustration side by side, alternating sides down the page.
 */
export function UseCaseSections({
  items,
}: {
  items: readonly UseCaseSectionItem[];
}) {
  return (
    <div className="bg-surface">
      {items.map((item, index) => {
        const flipped = index % 2 === 1;
        return (
          <section
            key={item.slug}
            id={item.slug}
            tabIndex={-1}
            aria-labelledby={`${item.slug}-title`}
            className={cn(
              "scroll-mt-2 border-b border-hairline",
              // alternate a slightly deeper tint so sections read apart
              flipped &&
                "bg-[color-mix(in_oklab,var(--surface),var(--ink)_4%)]",
            )}
          >
            <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
              <div
                className={cn("flex justify-center", flipped && "lg:order-2")}
              >
                <UseCaseIllustration slug={item.slug} />
              </div>

              <div
                className={cn(
                  "max-w-[34rem]",
                  flipped ? "lg:order-1 lg:justify-self-end" : "lg:pl-4",
                )}
              >
                <p className="font-heading text-sm text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2
                  id={`${item.slug}-title`}
                  className="mt-3 max-w-[16ch] font-heading text-[length:clamp(1.875rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.02em] text-balance"
                >
                  {item.title}
                </h2>
                <p className="mt-6 text-lg leading-8 text-ink">
                  {item.headline} {item.summary}
                </p>

                <ul
                  aria-label="Relevant services"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {item.services.map((service) => (
                    <li key={service}>
                      <a
                        className="case-service"
                        data-track="service_card_click"
                        data-track-label={service}
                        href={routeTarget(service)?.href ?? ROUTES.services}
                      >
                        {service}
                        <ArrowRight aria-hidden="true" size={14} />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Link
                    data-track="cta_click"
                    data-track-label="contact_expert"
                    href={ROUTES.contact}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-medium text-brand-foreground transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    Contact an expert
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

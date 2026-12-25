import { getPageContent } from "@/data/page-content";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { LineGlyph } from "@/components/marketing/home/line-glyph";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { serviceAnchor, SERVICE_PILLARS } from "@/constants/service-pillars";
import type { HomeContent } from "@/constants/page-content";
import { HOME, PILLAR_ORDER } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

export async function PillarCards({
  className,
  items = HOME.pillars.items,
}: {
  className?: string;
  items?: HomeContent["pillars"]["items"];
}) {
  const { cards } = await getPageContent("media");
  return (
    <ul className={cn("pillar-catalog", className)}>
      {PILLAR_ORDER.map((slug, i) => {
        const page = SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!;
        const home = items[slug];
        const services = SERVICE_PILLARS[slug].subServices;
        return (
          <li key={slug}>
            <Link
              href={marketingChildPath(ROUTES.services, slug)}
              data-track="service_card_click"
              data-track-label={slug}
              aria-labelledby={slug + "-name"}
            >
              <span className="catalog-art">
                <span aria-hidden="true">0{i + 1}</span>
                <LineGlyph
                  src={cards[slug]}
                  slug={slug}
                  className="size-full"
                />
              </span>
              <h3 id={slug + "-name"}>{page.title}</h3>
              <p>{home.copy}</p>
              <span className="catalog-go">
                {home.cta}
                <ArrowRightIcon size={18} aria-hidden="true" />
              </span>
            </Link>
            <details>
              <summary>
                Services ({services.length})
                <span className="sr-only"> in {page.title}</span>
              </summary>
              <ul>
                {services.map((sub) => (
                  <li key={sub.name}>
                    <a
                      data-track="service_card_click"
                      data-track-label={sub.name}
                      href={
                        marketingChildPath(ROUTES.services, slug) +
                        "#" +
                        serviceAnchor(sub.name)
                      }
                    >
                      {sub.name}
                      <ArrowRightIcon aria-hidden="true" size={16} />
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

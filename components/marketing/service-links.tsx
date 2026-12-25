import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { PILLAR_ORDER } from "@/constants/text-pack";
import { ROUTES } from "@/constants/routes";

export function ServiceLinks() {
  return (
    <nav aria-label="Service pillars" className="service-links">
      <Container>
        <ul>
          {PILLAR_ORDER.map((slug, index) => {
            const page = SERVICE_PILLAR_PAGES.find(
              (item) => item.slug === slug,
            )!;
            return (
              <li key={slug}>
                <Link
                  data-track="service_card_click"
                  data-track-label={slug}
                  href={marketingChildPath(ROUTES.services, slug)}
                >
                  <span aria-hidden="true">
                    0{index + 1}
                    <ArrowUpRight size={17} />
                  </span>
                  {page.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}

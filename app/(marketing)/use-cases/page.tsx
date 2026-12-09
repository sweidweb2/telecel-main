import { BauhausUseCases } from "@/components/marketing/bauhaus-use-cases";
import { LatestInsightsSection } from "@/components/marketing/insights/latest-insights-section";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { UseCaseSections } from "@/components/marketing/use-case-sections";
import {
  USE_CASE_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { USE_CASES_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { USE_CASES } from "@/constants/text-pack";
import { getAllInsights } from "@/data/insights";

/** ISR backstop; CMS actions expire the "blogs" tag immediately on change. */
export const revalidate = 300;

export const metadata = marketingPageMetadata(USE_CASES_HUB_BLUEPRINT);

const items = USE_CASE_PAGES.map((page) => ({
  href: marketingChildPath(ROUTES.useCases, page.slug),
  title: page.title,
  summary: USE_CASES[page.slug].summary,
}));

export default async function Page() {
  // The insights strip is optional: a CMS outage hides it, not the page.
  const insights = await getAllInsights().catch(() => []);

  return (
    <BauhausUseCases
      eyebrow={USE_CASES_HUB_BLUEPRINT.eyebrow ?? ""}
      title={USE_CASES_HUB_BLUEPRINT.title}
      items={items}
    >
      <UseCaseSections
        items={USE_CASE_PAGES.map((page) => ({
          slug: page.slug,
          title: page.title,
          headline: USE_CASES[page.slug].headline,
          summary: USE_CASES[page.slug].summary,
          services: USE_CASES[page.slug].services,
          href: marketingChildPath(ROUTES.useCases, page.slug),
        }))}
      />
      <LatestInsightsSection articles={insights.slice(0, 3)} />
    </BauhausUseCases>
  );
}

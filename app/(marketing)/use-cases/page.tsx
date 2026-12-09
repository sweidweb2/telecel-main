import { BauhausUseCases } from "@/components/marketing/bauhaus-use-cases";
import { LatestInsightsSection } from "@/components/marketing/insights/latest-insights-section";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { UseCaseSections } from "@/components/marketing/use-case-sections";
import { UseCasesCta } from "@/components/marketing/use-cases-cta";
import { USE_CASE_INSIGHT_CATEGORY } from "@/constants/blog-categories";
import {
  USE_CASE_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { USE_CASES_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { USE_CASES } from "@/constants/text-pack";
import { getInsightsByCategoryLabel } from "@/data/insights";

/** ISR backstop; CMS actions expire the "blogs" tag immediately on change. */
export const revalidate = 300;

export const metadata = marketingPageMetadata(USE_CASES_HUB_BLUEPRINT);

const items = USE_CASE_PAGES.map((page) => ({
  href: marketingChildPath(ROUTES.useCases, page.slug),
  title: page.title,
  summary: USE_CASES[page.slug].summary,
}));

export default async function Page() {
  // Articles tagged for the use cases; a CMS outage hides the strip, not the page.
  const insights = await getInsightsByCategoryLabel(
    USE_CASE_INSIGHT_CATEGORY,
  ).catch(() => []);

  return (
    <BauhausUseCases
      eyebrow={USE_CASES_HUB_BLUEPRINT.eyebrow ?? ""}
      title={USE_CASES_HUB_BLUEPRINT.title}
      items={items}
      cta={<UseCasesCta className="bg-surface" />}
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
      {/* Continues the alternating section tint (last use case is tinted). */}
      <LatestInsightsSection
        articles={insights}
        limit={6}
        title="Insights on these use cases"
        className="bg-surface"
      />
    </BauhausUseCases>
  );
}

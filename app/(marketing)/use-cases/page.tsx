import { LatestInsightsSection } from "@/components/marketing/insights/latest-insights-section";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { UseCaseSections } from "@/components/marketing/use-case-sections";
import { UseCasesCta } from "@/components/marketing/use-cases-cta";
import { UseCasesHero } from "@/components/marketing/use-cases-hero";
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

/** Section tint used on alternate bands down the page. */
const TINT = "bg-[color-mix(in_oklab,var(--surface),var(--ink)_4%)]";

export default async function Page() {
  // Articles tagged for the use cases; a CMS outage hides the strip, not the page.
  const insights = await getInsightsByCategoryLabel(
    USE_CASE_INSIGHT_CATEGORY,
  ).catch(() => []);

  return (
    <main className="bg-surface text-ink">
      {/* Tinted hero, then sections alternate surface / tint below it. */}
      <UseCasesHero firstSectionId={USE_CASE_PAGES[0].slug} className={TINT} />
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
      <LatestInsightsSection
        articles={insights}
        limit={6}
        title="Insights on these use cases"
        className="bg-surface"
      />
      <UseCasesCta className="bg-surface" />
    </main>
  );
}

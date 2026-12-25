import { getPageContent } from "@/data/page-content";
import { LatestInsightsSection } from "@/components/marketing/insights/latest-insights-section";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { UseCaseSections } from "@/components/marketing/use-case-sections";
import { DarkBandCta } from "@/components/marketing/dark-band-cta";
import { UseCasesHero } from "@/components/marketing/use-cases-hero";
import { USE_CASE_INSIGHT_CATEGORY } from "@/constants/blog-categories";
import { USE_CASES } from "@/constants/text-pack";
import { USE_CASE_PAGES } from "@/constants/marketing-pages";
import { USE_CASES_HUB_BLUEPRINT } from "@/constants/page-blueprints";

import { getInsightsByCategoryLabel } from "@/data/insights";

/** ISR backstop; CMS actions expire the "blogs" tag immediately on change. */
export const revalidate = 300;

export const metadata = marketingPageMetadata(USE_CASES_HUB_BLUEPRINT);

/** Section tint used on alternate bands down the page. */
const TINT = "bg-[color-mix(in_oklab,var(--surface),var(--ink)_4%)]";

export default async function Page() {
  // Articles tagged for the use cases; a CMS outage hides the strip, not the page.
  const [cases, insights] = await Promise.all([
    getPageContent("cases"),
    getInsightsByCategoryLabel(USE_CASE_INSIGHT_CATEGORY).catch(() => []),
  ]);

  return (
    <main className="bg-surface text-ink">
      {/* Tinted hero, then sections alternate surface / tint below it. */}
      <UseCasesHero
        copy={cases.overview}
        firstSectionId={USE_CASE_PAGES[0].slug}
        className={TINT}
      />
      <UseCaseSections
        items={USE_CASE_PAGES.map((page) => ({
          slug: page.slug,
          title: page.title,
          headline: cases[page.slug].headline,
          summary: cases[page.slug].summary,
          services: USE_CASES[page.slug].services,
        }))}
      />
      <LatestInsightsSection
        articles={insights}
        limit={6}
        title="Insights"
        className="bg-surface"
      />
      <DarkBandCta />
    </main>
  );
}

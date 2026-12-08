import { BLOG_LABELS } from "@/components/marketing/blog-labels";
import { InsightsListing } from "@/components/marketing/insights/insights-listing";
import { ROUTES } from "@/constants/routes";
import { getAllInsights, getFeaturedInsight } from "@/data/insights";
import { buildMarketingMetadata } from "@/lib/seo/marketing-metadata";

/** ISR backstop; CMS actions expire the "blogs" tag immediately on change. */
export const revalidate = 300;

export const metadata = buildMarketingMetadata({
  path: ROUTES.insights,
  title: "Insights",
  description: BLOG_LABELS.description,
});

export default async function InsightsPage() {
  // News must not take the page down when the CMS is unreachable: show the
  // empty state and let ISR retry.
  const [articles, featured] = await Promise.all([
    getAllInsights().catch(() => []),
    getFeaturedInsight().catch(() => undefined),
  ]);

  return (
    <InsightsListing
      labels={BLOG_LABELS}
      articles={articles}
      featured={featured}
    />
  );
}

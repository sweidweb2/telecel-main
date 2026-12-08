import { INSIGHT_CATEGORIES } from "@/constants/blog-categories";
import type { BlogTabId } from "@/constants/blog-ui";

export type BlogLabels = {
  eyebrow: string;
  title: string;
  description: string;
  writtenBy: string;
  publishedOn: string;
  fileUnder: string;
  emptyState: string;
  loadMore: string;
  back: string;
  relatedService: string;
  moreInsights: string;
  onThisPage: string;
  latestInsights: string;
  allInsights: string;
  tabs: { id: BlogTabId; label: string }[];
  previous: string;
  next: string;
};

/** English-only for Phase 1; keep copy here so i18n can be added later. */
export const BLOG_LABELS: BlogLabels = {
  eyebrow: "Insights",
  // Headline and intro from the insights design mockup; not yet in the
  // approved text pack (the sitemap names the page "News").
  title: "Insights that connect markets.",
  description:
    "Perspectives, partnerships and service updates from across Telecel Global, on cloud, security, connectivity and the networks behind them.",
  writtenBy: "Written by",
  publishedOn: "Published on",
  fileUnder: "File under",
  emptyState: "No published articles yet. Check back soon.",
  loadMore: "Load more insights",
  back: "Back to insights",
  relatedService: "Related service",
  moreInsights: "More insights",
  onThisPage: "On this page",
  latestInsights: "Latest insights",
  allInsights: "View all insights",
  tabs: [
    { id: "all", label: "View all" },
    ...INSIGHT_CATEGORIES.map((category) => ({
      id: category.id,
      label: category.label,
    })),
  ],
  previous: "Previous",
  next: "Next",
};

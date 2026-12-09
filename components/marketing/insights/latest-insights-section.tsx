import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { BLOG_LABELS } from "@/components/marketing/blog-labels";
import {
  INSIGHT_FOCUS,
  InsightCard,
} from "@/components/marketing/insights/insight-card";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { ArticleListItem } from "@/types/article";

type LatestInsightsSectionProps = {
  articles: ArticleListItem[];
  id?: string;
  /** Heading override (defaults to "Latest insights"). */
  title?: string;
  /** Maximum cards shown (default 3, one row). */
  limit?: number;
  className?: string;
};

/**
 * Latest insights strip: heading with an "All insights" link, then up to
 * three insight cards in the insights-page card design. Renders nothing
 * when there are no published articles.
 */
export function LatestInsightsSection({
  articles,
  id = "latest-insights",
  title = BLOG_LABELS.latestInsights,
  limit = 3,
  className,
}: LatestInsightsSectionProps) {
  if (articles.length === 0) return null;
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("border-b bg-background text-ink", className)}
    >
      <Container className="max-w-[1248px] py-16 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
              {BLOG_LABELS.eyebrow}
            </p>
            <h2
              id={titleId}
              className="font-heading text-[length:clamp(2rem,4vw,3rem)] leading-[1.05] font-medium tracking-[-0.025em]"
            >
              {title}
            </h2>
          </div>
          <Link
            href={ROUTES.insights}
            className={cn(
              "group inline-flex items-center gap-2 text-[15px] font-semibold",
              INSIGHT_FOCUS,
            )}
          >
            {BLOG_LABELS.allInsights}
            <ArrowUpRightIcon
              aria-hidden="true"
              className="size-4 text-brand transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {articles.slice(0, limit).map((article) => (
            <li key={article.id}>
              <InsightCard article={article} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

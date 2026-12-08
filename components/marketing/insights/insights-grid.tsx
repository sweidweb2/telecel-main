"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import type { BlogLabels } from "@/components/marketing/blog-labels";
import {
  INSIGHT_FOCUS,
  InsightCard,
} from "@/components/marketing/insights/insight-card";
import {
  BLOG_TAB_IDS,
  categoryLabelForTab,
  type BlogTabId,
} from "@/constants/blog-ui";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import type { ArticleListItem } from "@/types/article";

/** Cards shown at first and added per "Load more". */
const PAGE = 6;

function parseTab(value: string | null): BlogTabId {
  return value && BLOG_TAB_IDS.includes(value as BlogTabId)
    ? (value as BlogTabId)
    : "all";
}

/**
 * Segmented category filter (state in `?category=`, so links can be shared)
 * over the card grid, with "Load more" in steps of six.
 */
export function InsightsGrid({
  labels,
  articles,
  featuredId,
}: {
  labels: BlogLabels;
  articles: ArticleListItem[];
  featuredId?: string;
}) {
  const active = parseTab(useSearchParams().get("category"));
  const label = categoryLabelForTab(active);

  // the featured story sits above; it rejoins the grid once filtering
  const filtered = articles.filter((article) => {
    if (!label) return article.id !== featuredId;
    return article.tags.some((tag) => tag.name === label);
  });

  return (
    <div id="latest" className="scroll-mt-28">
      {articles.length > 0 ? (
        <nav
          aria-label="Filter insights"
          className="mx-auto mt-14 mb-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl bg-ink/[0.06] p-1 [scrollbar-width:none]"
        >
          {labels.tabs.map((tab) => {
            const on = tab.id === active;
            return (
              <Link
                key={tab.id}
                href={
                  tab.id === "all"
                    ? `${ROUTES.insights}#latest`
                    : `${ROUTES.insights}?category=${tab.id}#latest`
                }
                scroll={false}
                replace
                aria-current={on ? "page" : undefined}
                className={cn(
                  "flex h-[38px] shrink-0 items-center rounded-[9px] px-4 text-sm whitespace-nowrap transition-colors duration-200",
                  on
                    ? "bg-background font-semibold text-ink shadow-[0_1px_3px_rgb(0_0_0/0.08)]"
                    : "font-medium text-muted-foreground hover:text-ink",
                  INSIGHT_FOCUS,
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      ) : null}

      {/* keyed by tab so switching filters starts from the first page */}
      <Cards key={active} articles={filtered} labels={labels} />
    </div>
  );
}

function Cards({
  articles,
  labels,
}: {
  articles: ArticleListItem[];
  labels: BlogLabels;
}) {
  const [shown, setShown] = useState(PAGE);

  if (articles.length === 0) {
    return (
      <p className="border-t border-hairline py-12 text-center font-heading text-xl text-muted-foreground">
        {labels.emptyState}
      </p>
    );
  }

  return (
    <>
      <ul className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, shown).map((article) => (
          <li key={article.id}>
            <InsightCard article={article} />
          </li>
        ))}
      </ul>
      {shown < articles.length ? (
        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => setShown((count) => count + PAGE)}
            className={cn(
              "h-12 rounded-full border border-hairline bg-background px-[26px] text-[15px] font-semibold text-ink transition-colors duration-200 hover:border-ink",
              INSIGHT_FOCUS,
            )}
          >
            {labels.loadMore}
          </button>
        </div>
      ) : null}
    </>
  );
}

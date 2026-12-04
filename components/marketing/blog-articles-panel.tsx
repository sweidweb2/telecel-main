"use client";

import { useSearchParams } from "next/navigation";

import { BlogArticleFilters } from "@/components/marketing/blog-article-filters";
import { BlogCard } from "@/components/marketing/blog-card";
import type { BlogLabels } from "@/components/marketing/blog-labels";
import {
  BLOG_TAB_IDS,
  categoryLabelForTab,
  type BlogTabId,
} from "@/constants/blog-ui";
import type { ArticleListItem } from "@/types/article";

type BlogArticlesPanelProps = {
  labels: BlogLabels;
  articles: ArticleListItem[];
  featuredId?: string;
};

function parseCategoryTab(value: string | null): BlogTabId {
  if (value && BLOG_TAB_IDS.includes(value as BlogTabId)) {
    return value as BlogTabId;
  }
  return "all";
}

/**
 * Category tabs + filtered grid. Reads `?category=` on the client so the
 * insights page can stay fully static (one cached article list).
 */
export function BlogArticlesPanel({
  labels,
  articles,
  featuredId,
}: BlogArticlesPanelProps) {
  const searchParams = useSearchParams();
  const activeTab = parseCategoryTab(searchParams.get("category"));
  const label = categoryLabelForTab(activeTab);

  const filtered = articles.filter((article) => {
    if (featuredId && article.id === featuredId) return false;
    if (!label) return true;
    return (
      article.category.name === label ||
      article.tags.some((tag) => tag.name === label)
    );
  });

  return (
    <div className="flex flex-col gap-8">
      {/* filtering nothing is noise: categories show once there are posts */}
      {articles.length > 0 ? (
        <BlogArticleFilters
          labels={{ tabs: labels.tabs }}
          activeTab={activeTab}
        />
      ) : null}

      {filtered.length === 0 ? (
        <p className="border-t border-ink py-12 font-heading text-xl text-muted-foreground sm:text-2xl">
          {labels.emptyState}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <li key={article.id}>
              <BlogCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

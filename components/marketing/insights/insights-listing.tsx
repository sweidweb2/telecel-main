import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import type { BlogLabels } from "@/components/marketing/blog-labels";
import {
  AuthorAvatar,
  INSIGHT_FOCUS,
} from "@/components/marketing/insights/insight-card";
import { InsightsGrid } from "@/components/marketing/insights/insights-grid";
import { cn } from "@/lib/utils";
import type { ArticleListItem } from "@/types/article";

/**
 * Insights listing (editorial insights design): headline and intro, the
 * featured story as a full-bleed photo card with its byline, then the
 * filterable grid.
 */
export function InsightsListing({
  labels,
  articles,
  featured,
}: {
  labels: BlogLabels;
  articles: ArticleListItem[];
  featured?: ArticleListItem;
}) {
  return (
    <main className="bg-surface/50 pb-24">
      <Container className="max-w-[1248px]">
        <section
          aria-labelledby="insights-title"
          className="flex flex-col gap-[18px] pt-14 pb-12 sm:pt-20"
        >
          <h1
            id="insights-title"
            className="font-heading text-[length:clamp(2.5rem,5.6vw,4rem)] leading-[1.04] font-medium tracking-[-0.025em] text-ink"
          >
            {labels.title}
          </h1>
          {labels.description ? (
            <p className="max-w-[640px] text-lg leading-[1.6] text-muted-foreground">
              {labels.description}
            </p>
          ) : null}
        </section>

        {featured ? (
          <FeaturedInsight article={featured} labels={labels} />
        ) : null}

        <Suspense fallback={null}>
          <InsightsGrid
            labels={labels}
            articles={articles}
            featuredId={featured?.id}
          />
        </Suspense>
      </Container>
    </main>
  );
}

function FeaturedInsight({
  article,
  labels,
}: {
  article: ArticleListItem;
  labels: BlogLabels;
}) {
  return (
    <Link
      href={article.href}
      className={cn(
        "group relative block h-[460px] overflow-hidden rounded-[20px] bg-[#2a2a2e] sm:h-[480px]",
        INSIGHT_FOCUS,
      )}
    >
      {article.thumbnailUrl ? (
        <Image
          src={article.thumbnailUrl}
          alt=""
          fill
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.02]"
        />
      ) : null}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgb(0_0_0/0)_25%,rgb(0_0_0/0.85)_100%)]"
      />
      <span className="absolute inset-x-5 bottom-6 flex flex-col gap-[18px] text-white sm:inset-x-8 sm:bottom-7">
        <span className="flex items-end justify-between gap-6">
          <span className="flex max-w-[760px] flex-col gap-2">
            <span className="font-heading text-2xl leading-[1.15] font-medium sm:text-[32px]">
              {article.title}
            </span>
            <span className="text-[15px] leading-[1.55] text-white/85">
              {article.summary}
            </span>
          </span>
          <ArrowUpRightIcon
            aria-hidden="true"
            className="size-6 shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        </span>
        <span className="flex flex-wrap justify-between gap-6 text-[13px]">
          <span className="flex gap-10">
            <span>
              <span className="mb-2 block font-semibold">
                {labels.writtenBy}
              </span>
              <span className="flex items-center gap-2">
                <AuthorAvatar
                  name={article.author.name}
                  avatarUrl={article.author.avatarUrl}
                  className="bg-white"
                />
                {article.author.name}
              </span>
            </span>
            <span className="hidden sm:block">
              <span className="mb-2 block font-semibold">
                {labels.publishedOn}
              </span>
              <span className="block leading-7">{article.publishedAt}</span>
            </span>
          </span>
          <span className="hidden md:block">
            <span className="mb-2 block font-semibold">{labels.fileUnder}</span>
            <span className="flex gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag.name}
                  className="rounded-full border border-white/50 px-2.5 py-1"
                >
                  {tag.name}
                </span>
              ))}
            </span>
          </span>
        </span>
      </span>
    </Link>
  );
}

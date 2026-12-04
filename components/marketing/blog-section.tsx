import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/layout/container";
import { BlogArticlesPanel } from "@/components/marketing/blog-articles-panel";
import { BlogCard } from "@/components/marketing/blog-card";
import type { BlogLabels } from "@/components/marketing/blog-labels";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TalkToSalesSection } from "@/components/marketing/talk-to-sales-section";
import { Heading } from "@/components/ui/heading";
import { insightPath } from "@/constants/routes";
import type { ArticleListItem } from "@/types/article";

function authorInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

type BlogSectionProps = {
  labels: BlogLabels;
  /** Full published list — category filtering happens in the client panel. */
  articles: ArticleListItem[];
  featured?: ArticleListItem;
};

function FeaturedPost({
  labels,
  article,
}: {
  labels: BlogLabels;
  article: ArticleListItem;
}) {
  const href = insightPath(article.slug);

  return (
    <>
      <Link
        href={href}
        className="relative hidden w-full overflow-hidden rounded-2xl focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:block md:h-[28rem] lg:h-[36rem]"
      >
        {article.thumbnailUrl ? (
          <Image
            src={article.thumbnailUrl}
            alt={article.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1152px) 100vw, 1152px"
          />
        ) : (
          <div className="absolute inset-0 bg-muted" />
        )}
        <div className="absolute inset-x-0 bottom-0 w-full bg-neutral-950/85">
          <div className="flex w-full flex-col gap-6 p-6 lg:p-8">
            <div className="flex flex-col gap-2">
              <div className="flex gap-4">
                <Heading
                  level="subtitle"
                  as="p"
                  className="flex-1 text-xl font-semibold text-white lg:text-2xl"
                >
                  {article.title}
                </Heading>
                <ArrowUpRight className="size-6 shrink-0 text-white" />
              </div>
              <p className="line-clamp-2 text-sm text-white/90 sm:text-base">
                {article.summary}
              </p>
            </div>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-1 flex-col gap-6 sm:flex-row sm:gap-8">
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-white">
                    {labels.writtenBy}
                  </p>
                  <div className="flex items-center gap-2">
                    <Avatar>
                      {article.author.avatarUrl ? (
                        <AvatarImage src={article.author.avatarUrl} alt="" />
                      ) : null}
                      <AvatarFallback>
                        {authorInitials(article.author.name)}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-sm font-semibold text-white">
                      {article.author.name}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="text-sm font-semibold text-white">
                    {labels.publishedOn}
                  </p>
                  <div className="flex h-10 items-center">
                    <p className="text-sm font-semibold text-white sm:text-base">
                      {article.publishedAt}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-sm font-semibold text-white">
                  {labels.fileUnder}
                </p>
                <ul className="flex min-h-10 flex-wrap items-center gap-2">
                  {article.tags.map((tag) => (
                    <li
                      key={tag.name}
                      className="rounded-full px-2 py-0.5 text-xs font-medium text-white ring-1 ring-white ring-inset"
                    >
                      {tag.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Link>

      <div className="md:hidden">
        <BlogCard article={article} />
      </div>
    </>
  );
}

/**
 * Insights listing shell. Header + featured stay on the server; tabs and the
 * filtered grid are a client island so `?category=` does not force a dynamic
 * Server Component render.
 */
export function BlogSection({ labels, articles, featured }: BlogSectionProps) {
  return (
    <main>
      {/* Night hero, as on every inner page. */}
      <section
        aria-labelledby="insights-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-12 pb-14 sm:pt-16 lg:pt-24 lg:pb-20">
          <p className="text-xs font-medium tracking-[0.14em] text-white/55 uppercase">
            {labels.eyebrow}
          </p>
          <h1
            id="insights-title"
            className="mt-6 font-heading text-[length:clamp(2.5rem,6vw,5rem)] leading-[1.0] font-medium tracking-[-0.03em]"
          >
            {labels.title}
          </h1>
          {labels.description ? (
            <p className="mt-6 max-w-[52ch] text-lg leading-8 text-white/70">
              {labels.description}
            </p>
          ) : null}
        </Container>
      </section>

      <Container className="flex flex-col gap-12 py-14 md:gap-16 lg:py-20">
        {featured ? <FeaturedPost labels={labels} article={featured} /> : null}

        <BlogArticlesPanel
          labels={labels}
          articles={articles}
          featuredId={featured?.id}
        />
      </Container>
      <TalkToSalesSection />
    </main>
  );
}

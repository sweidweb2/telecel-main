import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import type { BlogLabels } from "@/components/marketing/blog-labels";
import {
  AuthorAvatar,
  INSIGHT_FOCUS,
  InsightCard,
} from "@/components/marketing/insights/insight-card";
import { JsonLd } from "@/components/seo/json-ld";
import { INSIGHT_CATEGORIES } from "@/constants/blog-categories";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { HOME } from "@/constants/text-pack";
import { sanitizeBlogHtml } from "@/lib/sanitize-html";
import { cn } from "@/lib/utils";
import type { Article, ArticleListItem } from "@/types/article";

/**
 * Insight detail (editorial insights design): category, headline and
 * summary, a wide cover, the byline row, a narrow reading column with an
 * "On this page" list beside it, the related service card, and three more
 * insights.
 */

/** "Planning the move" → "planning-the-move". */
function slugify(text: string) {
  return text
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;/g, " ")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Sanitises the CMS body and gives each h2 an id, returning the headings
 * for the "On this page" list. Ids are added after sanitising (the
 * sanitiser strips them), from text the sanitiser has already cleaned.
 */
function prepareBody(html: string) {
  const toc: { id: string; text: string }[] = [];
  const seen = new Set<string>();
  const body = sanitizeBlogHtml(html).replace(
    /<h2>([\s\S]*?)<\/h2>/g,
    (_match, inner: string) => {
      let id = slugify(inner) || "section";
      while (seen.has(id)) id += "-2";
      seen.add(id);
      toc.push({
        id,
        text: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&"),
      });
      return `<h2 id="${id}">${inner}</h2>`;
    },
  );
  return { body, toc };
}

/** The service an article belongs to, from its first category. */
function relatedService(article: ArticleListItem) {
  const slug = INSIGHT_CATEGORIES.find(
    (category) => category.label === article.category.name,
  )?.pillarSlug;
  if (!slug) return null;
  return {
    title: SERVICE_PILLAR_PAGES.find((page) => page.slug === slug)!.title,
    cta: HOME.pillars.items[slug].cta,
    href: marketingChildPath(ROUTES.services, slug),
  };
}

export function InsightArticle({
  article,
  related,
  labels,
}: {
  article: Article;
  related: ArticleListItem[];
  labels: BlogLabels;
}) {
  const service = relatedService(article);
  const { body, toc } = prepareBody(article.bodyHtml);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    image: article.thumbnailUrl || undefined,
    datePublished: article.datePublishedIso ?? undefined,
    dateModified: article.dateModifiedIso ?? undefined,
    author: { "@type": "Organization", name: article.author.name },
  };

  return (
    <main className="bg-surface/50 pb-24">
      <JsonLd data={structuredData} />
      <Container className="max-w-[1148px]">
        <article>
          <header className="relative max-w-[820px] pt-10 pb-10 sm:pt-16">
            <Link
              href={ROUTES.insights}
              aria-label={labels.back}
              className={cn(
                "mb-8 inline-flex size-10 items-center justify-center rounded-full border border-hairline text-ink transition-colors duration-200 hover:border-ink xl:absolute xl:top-16 xl:-left-14 xl:mb-0",
                INSIGHT_FOCUS,
              )}
            >
              <ArrowLeftIcon aria-hidden="true" className="size-4" />
            </Link>
            <Link
              href={article.category.href}
              className="block w-fit text-[13px] font-semibold text-brand underline-offset-4 hover:underline"
            >
              {article.category.name}
            </Link>
            <h1 className="mt-3 mb-5 font-heading text-[length:clamp(2.25rem,5vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.02em] text-ink">
              {article.title}
            </h1>
            <p className="max-w-[680px] text-lg leading-[1.6] text-muted-foreground">
              {article.summary}
            </p>
          </header>

          {article.thumbnailUrl ? (
            <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-ink/[0.06] sm:aspect-[16/8]">
              <Image
                src={article.thumbnailUrl}
                alt=""
                fill
                priority
                sizes="(min-width: 1148px) 1100px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap justify-between gap-6 border-b border-hairline pb-8 text-[13px]">
            <div className="flex flex-wrap gap-x-12 gap-y-6">
              <div>
                <p className="mb-2 font-semibold text-ink">
                  {labels.writtenBy}
                </p>
                <p className="flex items-center gap-2 text-ink/75">
                  <AuthorAvatar
                    name={article.author.name}
                    avatarUrl={article.author.avatarUrl}
                  />
                  {article.author.name}
                </p>
              </div>
              <div>
                <p className="mb-2 font-semibold text-ink">
                  {labels.publishedOn}
                </p>
                <p className="leading-7 text-ink/75">
                  {article.publishedAt} · {article.readingTime}
                </p>
              </div>
            </div>
            <div>
              <p className="mb-2 font-semibold text-ink">{labels.fileUnder}</p>
              <ul className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <li key={tag.name}>
                    <Link
                      href={tag.href}
                      className="block rounded-full bg-ink/[0.06] px-2.5 py-1 text-ink transition-colors duration-200 hover:bg-ink hover:text-background"
                    >
                      {tag.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Reading column, with "On this page" beside it on wide screens. */}
          <div className="mt-12 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(0,680px)_minmax(0,1fr)]">
            {toc.length > 1 ? (
              <nav aria-labelledby="on-this-page" className="hidden xl:block">
                <div className="sticky top-28">
                  <p
                    id="on-this-page"
                    className="mb-3 text-[13px] font-semibold text-ink"
                  >
                    {labels.onThisPage}
                  </p>
                  <ol className="flex flex-col gap-2 border-l border-hairline text-sm">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="-ml-px block border-l-2 border-transparent py-0.5 pl-4 leading-snug text-muted-foreground transition-colors duration-200 hover:border-brand hover:text-ink"
                        >
                          {item.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </nav>
            ) : (
              <span aria-hidden="true" className="hidden xl:block" />
            )}

            <div className="min-w-0">
              <div
                className="insight-body"
                dangerouslySetInnerHTML={{ __html: body }}
              />

              {service ? (
                <aside className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline bg-background p-6">
                  <div>
                    <p className="text-[13px] font-semibold text-ink">
                      {labels.relatedService}
                    </p>
                    <p className="mt-1 font-heading text-xl text-ink">
                      {service.title}
                    </p>
                  </div>
                  <Link
                    href={service.href}
                    className={cn(
                      "group inline-flex h-11 items-center gap-2 rounded-full bg-brand px-[18px] text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-hover",
                      INSIGHT_FOCUS,
                    )}
                  >
                    {service.cta}
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    />
                  </Link>
                </aside>
              ) : null}
            </div>
          </div>
        </article>

        {related.length > 0 ? (
          <section aria-labelledby="more-insights" className="mt-24">
            <div className="mb-7 flex items-end justify-between gap-6">
              <h2
                id="more-insights"
                className="font-heading text-[length:clamp(1.875rem,3vw,2.25rem)] font-medium text-ink"
              >
                {labels.moreInsights}
              </h2>
              <Link
                href={ROUTES.insights}
                className="inline-flex items-center gap-1 text-sm font-semibold text-ink underline-offset-4 hover:underline"
              >
                {labels.back}
                <ArrowUpRightIcon aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ul className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <InsightCard article={item} compact />
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>
    </main>
  );
}

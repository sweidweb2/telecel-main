import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ArticleListItem } from "@/types/article";

/**
 * Insights cards and small shared pieces (editorial insights design):
 * a 3:2 rounded photo, a soft red category pill, the title with an arrow,
 * then the summary and author line (or a one-line byline when compact).
 */

export const INSIGHT_FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** "Telecel Global Team" → "TG". */
export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => /^[A-Z]/.test(word))
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
}

export function AuthorAvatar({
  name,
  avatarUrl,
  className,
}: {
  name: string;
  avatarUrl?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink/[0.06] text-[11px] font-semibold text-ink",
        className,
      )}
    >
      {avatarUrl ? (
        <Image
          src={avatarUrl}
          alt=""
          fill
          sizes="28px"
          className="object-cover"
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}

export function CategoryPill({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "w-fit rounded-full bg-brand/10 px-2.5 py-1 text-xs font-semibold text-brand",
        className,
      )}
    >
      {name}
    </span>
  );
}

export function InsightCard({
  article,
  compact = false,
}: {
  article: ArticleListItem;
  /** Related-articles variant: no summary, one-line byline. */
  compact?: boolean;
}) {
  return (
    <Link
      href={article.href}
      className={cn(
        "group flex flex-col",
        compact ? "gap-3" : "gap-3.5",
        INSIGHT_FOCUS,
      )}
    >
      <span className="relative block aspect-[3/2] overflow-hidden rounded-2xl bg-ink/[0.06]">
        {article.thumbnailUrl ? (
          <Image
            src={article.thumbnailUrl}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
        ) : null}
      </span>
      <CategoryPill name={article.category.name} />
      <span className="flex items-start justify-between gap-3">
        <span
          className={cn(
            "font-heading leading-[1.25] font-medium tracking-[-0.01em] text-ink underline-offset-4 group-hover:underline",
            compact ? "text-xl" : "text-[21px]",
          )}
        >
          {article.title}
        </span>
        {compact ? null : (
          <ArrowUpRightIcon
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-ink transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
          />
        )}
      </span>
      {compact ? (
        <span className="text-xs text-muted-foreground">
          {article.author.name} · {article.publishedAt}
        </span>
      ) : (
        <>
          <span className="text-sm leading-[1.6] text-muted-foreground">
            {article.summary}
          </span>
          <span className="flex items-center gap-2.5 text-xs text-muted-foreground">
            <AuthorAvatar
              name={article.author.name}
              avatarUrl={article.author.avatarUrl}
            />
            <span>
              <span className="block font-semibold text-ink">
                {article.author.name}
              </span>
              {article.publishedAt} · {article.readingTime}
            </span>
          </span>
        </>
      )}
    </Link>
  );
}

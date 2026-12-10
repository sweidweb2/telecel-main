import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, Compass } from "lucide-react";

import { Container } from "@/components/layout/container";
import {
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME, WHY } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

import heroImage from "@/public/images/marketing/solutions-hero.webp";

import { AUDIENCE_ICONS, FOCUS_RING, pad } from "./shared";

/**
 * Solutions hub hero: the approved headline and intro over the red-arch
 * artwork, then the four audiences as an editorial index. Each column opens its solution page;
 * a red rule draws across its top on hover.
 */
export function SolutionsHubHero({
  matrixId,
  className,
}: {
  /** Anchor of the priority-routes matrix below. */
  matrixId: string;
  className?: string;
}) {
  // Second phrase in brand red, as in the hero reference.
  const title = HOME.solutions.title;
  const split = title.indexOf("you need");
  const lead = split > 0 ? title.slice(0, split) : title;
  const accent = split > 0 ? title.slice(split) : "";

  return (
    <section
      aria-labelledby="solutions-title"
      className={cn("border-b border-hairline", className)}
    >
      {/* Image hero: copy sits in the open left side of the artwork; on
          narrow screens it stacks above a crop of the arch. The artwork is
          light by design, so its copy keeps light-mode colours. */}
      <div className="relative isolate flex flex-col overflow-hidden bg-[#f3f2f2] lg:min-h-[clamp(560px,50vw,800px)]">
        <div
          aria-hidden="true"
          className="relative order-2 aspect-[16/10] lg:absolute lg:inset-0 lg:aspect-auto"
        >
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[85%_center] lg:object-[70%_center]"
          />
          {/* softens the skyline behind the copy on mid-size screens */}
          <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-[#f4f3f3] via-[#f4f3f3]/80 lg:block xl:w-[52%] to-transparent" />
        </div>

        <Container className="relative z-10 order-1 flex flex-col justify-center pt-12 pb-8 sm:pt-16 lg:py-20">
          <div className="flex max-w-[600px] flex-col items-start text-[#171717]">
            <p className="inline-flex h-11 items-center gap-2.5 rounded-full border-[1.5px] border-[#df2022] px-5 text-[15px] font-semibold text-[#df2022]">
              <Compass
                aria-hidden="true"
                className="size-[18px]"
                strokeWidth={2}
              />
              Solutions
            </p>
            <h1
              id="solutions-title"
              className="mt-7 font-heading text-[length:clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance"
            >
              {lead}
              {accent ? (
                <span className="block text-[#df2022]">{accent}</span>
              ) : null}
            </h1>
            <p className="mt-7 max-w-[46ch] text-[17px] leading-[1.6] text-[#4a4a48] sm:text-[18px]">
              {WHY.intro}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={SITE_CTAS.talkToSales.href}
                className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#df2022] px-7 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-[#c4181a] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-[#171717]"
              >
                {SITE_CTAS.talkToSales.label}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </Link>
              <Link
                href={`#${matrixId}`}
                className="rounded-sm text-[15px] font-semibold text-[#171717] underline decoration-[#171717]/25 underline-offset-[6px] transition-colors hover:decoration-[#171717] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-[#171717]"
              >
                Compare priority routes
              </Link>
            </div>
          </div>
        </Container>
      </div>

      <Container className="pt-16 pb-16 lg:pt-20 lg:pb-24">
        <ol
          aria-label="Solutions by customer"
          className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4"
        >
          {SOLUTION_PAGES.map((page, i) => {
            const Icon = AUDIENCE_ICONS[page.slug];
            const item = HOME.solutions.items[page.slug];
            return (
              <li
                key={page.slug}
                className={cn(
                  "border-b border-hairline sm:border-b-0",
                  // vertical rules between columns
                  i % 2 === 1 && "sm:border-l",
                  i > 0 && "lg:border-l",
                  i >= 2 && "sm:border-t lg:border-t-0",
                )}
              >
                <Link
                  href={marketingChildPath(ROUTES.solutions, page.slug)}
                  className={cn(
                    "group relative flex h-full flex-col px-1 pt-7 pb-8 sm:px-6 lg:px-7",
                    FOCUS_RING,
                    "focus-visible:-outline-offset-2",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">
                      {pad(i + 1)}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="size-5 text-ink/60 transition-colors duration-200 group-hover:text-brand"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="mt-10 font-heading text-[1.375rem] leading-tight font-medium tracking-[-0.015em] text-ink lg:mt-16">
                    {page.title}
                  </span>
                  <span className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
                    {item.copy}
                  </span>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-ink">
                    {item.cta}
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

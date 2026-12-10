"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { SOLUTION_JOURNEYS } from "@/constants/journeys";
import {
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import {
  PILLAR_SHORT,
  type PillarSlug,
  type SolutionSlug,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

import { pad } from "./shared";

/**
 * Tile per priority rank (design reference "Solutions by customer"): the
 * first line is a photo tile, then tiles step down in height, size and tint.
 */
const RANK = [
  "min-h-[172px] items-end text-[30px] text-white",
  "min-h-[92px] items-center bg-[#e9e9e6] text-[21px] dark:bg-ink/15",
  "min-h-[74px] items-center bg-[#f1f1ef] text-[19px] dark:bg-ink/10",
  "min-h-[60px] items-center bg-[#f8f8f6] text-[18px] dark:bg-ink/5",
] as const;

/**
 * Photo for each audience's first tile (Unsplash, served by its CDN). Chosen
 * to be used nowhere else on the site, one view per audience.
 */
const LEAD_PHOTO: Record<SolutionSlug, { src: string; position?: string }> = {
  // hands on a smartphone: subscribers on operator networks
  "mobile-operators": {
    src: "https://images.unsplash.com/photo-1544725121-be3bf52e2dc8",
  },
  // people with tablets in a lit server corridor: enterprise cloud
  enterprises: {
    src: "https://images.unsplash.com/photo-1573164713988-8665fc963095",
    position: "50% 40%",
  },
  // city skyline at night: connected public services
  "governments-institutions": {
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e",
  },
  // rows of red patch cables: carrier and wholesale traffic
  "wholesale-aggregators": {
    src: "https://images.unsplash.com/photo-1606765962248-7ff407b51667",
  },
};

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="flex-none transition-transform duration-200 group-hover:translate-x-[5px] motion-reduce:transition-none"
    >
      <path d="M2 11h17M12 4l7 7-7 7" />
    </svg>
  );
}

/**
 * Solutions hub, "Solutions by customer": one column per audience with its
 * priority service lines (SOLUTION_JOURNEYS) as stepped tiles, numbered in
 * priority order. The first tile carries a photo of that service line.
 * Hovering a tile dims every other line, so the same line lights up
 * across all audiences.
 */
export function CoverageMatrix({ className }: { className?: string }) {
  const [on, setOn] = useState<PillarSlug | null>(null);

  return (
    <section
      id="priority-routes"
      aria-labelledby="priority-routes-title"
      className={cn(
        "scroll-mt-24 px-[clamp(16px,3.6vw,52px)] py-16 text-ink",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1336px] flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand">
              Priority routes
            </p>
            <h2
              id="priority-routes-title"
              className="m-0 font-heading text-[length:clamp(36px,3.8vw,54px)] leading-[1.1] font-medium tracking-[-0.02em]"
            >
              Solutions by customer
            </h2>
          </div>
          <p className="m-0 mb-2 text-[17px] text-[#5c5c59] dark:text-muted-foreground">
            Numbers show priority order.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] items-start gap-x-5 gap-y-10">
          {SOLUTION_PAGES.map((page) => (
            <div key={page.slug} className="flex min-w-0 flex-col gap-3.5">
              <Link
                href={marketingChildPath(ROUTES.solutions, page.slug)}
                className="group flex min-h-11 items-center justify-between gap-3 rounded-sm text-[20px] font-semibold tracking-[-0.01em] text-ink no-underline transition-colors hover:text-[#c81a1c] focus-visible:outline-[3px] focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink dark:hover:text-brand"
              >
                <span>{page.title}</span>
                <Arrow />
              </Link>
              <ol
                aria-label={`${page.title}: priority service lines`}
                className="m-0 flex list-none flex-col gap-1.5 p-0"
              >
                {SOLUTION_JOURNEYS[page.slug].pillars.map((pillar, i) => {
                  const photo = i === 0 ? LEAD_PHOTO[page.slug] : null;
                  return (
                    <li
                      key={pillar}
                      onMouseEnter={() => setOn(pillar)}
                      onMouseLeave={() => setOn(null)}
                      className={cn(
                        "relative isolate flex justify-between gap-4 overflow-hidden rounded-[8px] px-[22px] py-[18px] transition-opacity duration-200 motion-reduce:transition-none",
                        RANK[Math.min(i, RANK.length - 1)],
                        on && on !== pillar ? "opacity-25" : "opacity-100",
                      )}
                    >
                      {photo ? (
                        <>
                          <Image
                            src={`${photo.src}?auto=format&fit=crop&w=720&h=400&q=70`}
                            alt=""
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 92vw, 25vw"
                            className="-z-10 object-cover"
                            style={{ objectPosition: photo.position }}
                          />
                          {/* keeps the label readable on any photo */}
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/10"
                          />
                        </>
                      ) : null}
                      <span className="font-heading leading-[1.15] font-medium">
                        {PILLAR_SHORT[pillar]}
                      </span>
                      <span className="text-[17px] leading-[1.6] font-medium tabular-nums">
                        <span className="sr-only">Priority </span>
                        {pad(i + 1)}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

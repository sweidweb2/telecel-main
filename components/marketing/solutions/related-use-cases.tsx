"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { pad } from "./shared";

export type RelatedUseCase = {
  href: string;
  title: string;
  headline: string;
  /** Position in the Use Cases hub (0-based), for the "Use case 0X" tag. */
  index: number;
  photo: { src: string; position?: string };
};

function Arrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 22"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      <path d="M2 11h17M12 4l7 7-7 7" />
    </svg>
  );
}

const EASE = "ease-[cubic-bezier(0.22,0.8,0.2,1)]";

/**
 * Solution page, related use cases (design reference "Use cases"): one
 * photo frame beside a list of the use cases. Hovering or focusing a row
 * makes it active: its photo cross-fades in, a red rule draws across its
 * top and its arrow appears. The frame's notch names the active case.
 */
export function RelatedUseCases({
  eyebrow,
  allHref,
  items,
  className,
}: {
  eyebrow: string;
  allHref: string;
  items: readonly RelatedUseCase[];
  className?: string;
}) {
  const [active, setActive] = useState(0);
  if (items.length === 0) return null;
  const current = items[Math.min(active, items.length - 1)];

  return (
    <section
      aria-labelledby="related-title"
      className={cn(
        "bg-surface px-[clamp(16px,3.6vw,52px)] py-16 text-ink",
        className,
      )}
    >
      <div className="mx-auto flex max-w-[1336px] flex-col gap-12">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand">
              {eyebrow}
            </p>
            <h2
              id="related-title"
              className="m-0 font-heading text-[length:clamp(36px,3.8vw,54px)] leading-[1.1] font-medium tracking-[-0.02em]"
            >
              Use Cases
            </h2>
          </div>
          <Link
            href={allHref}
            className="group flex min-h-11 items-center gap-3 rounded-sm text-[18px] font-semibold text-ink no-underline transition-colors hover:text-[#c81a1c] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink dark:hover:text-brand"
          >
            <span>All use cases</span>
            <Arrow className="size-5 transition-transform duration-200 group-hover:translate-x-[5px] motion-reduce:transition-none" />
          </Link>
        </div>

        <div className="flex flex-wrap items-start gap-x-16 gap-y-9">
          {/* photo frame: every photo stacked, the active one shown */}
          <div className="relative aspect-[416/261] max-w-full min-w-0 flex-[1_1_560px] overflow-hidden rounded-[10px] bg-[#e2e2df] dark:bg-ink/10">
            {items.map((item, i) => (
              <Image
                key={item.href}
                src={`${item.photo.src}?auto=format&fit=crop&w=1200&h=753&q=70`}
                alt=""
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 55vw"
                className={cn(
                  "object-cover transition-opacity duration-[450ms] ease-out motion-reduce:transition-none",
                  i === active ? "opacity-100" : "opacity-0",
                )}
                style={{ objectPosition: item.photo.position }}
              />
            ))}
            <p
              aria-hidden="true"
              className="absolute top-0 left-0 m-0 flex h-[18%] w-[32%] items-center rounded-br-[10px] bg-surface text-[length:clamp(15px,1.4vw,20px)] font-semibold whitespace-nowrap"
            >
              Use case {pad(current.index + 1)}
            </p>
          </div>

          <ul className="m-0 flex min-w-0 flex-[1_1_440px] list-none flex-col p-0">
            {items.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={cn(
                      "relative flex min-h-[142px] items-start justify-between gap-6 border-t border-[#d3d3cf] py-6 no-underline transition-colors duration-[250ms] focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink motion-reduce:transition-none dark:border-hairline",
                      i === items.length - 1 && "border-b",
                      on
                        ? "text-ink"
                        : "text-[#6a6a67] dark:text-muted-foreground",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -top-0.5 h-[3px] origin-left bg-[#df2022] transition-transform duration-[400ms] motion-reduce:transition-none",
                        EASE,
                        on ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                    <span className="flex flex-col gap-2">
                      <span className="font-heading text-[length:clamp(25px,2.3vw,32px)] leading-[1.15] font-medium tracking-[-0.01em]">
                        {item.title}
                      </span>
                      <span className="max-w-[400px] text-[17px] leading-[1.5] text-[#5c5c59] dark:text-muted-foreground">
                        {item.headline}
                      </span>
                    </span>
                    <Arrow
                      className={cn(
                        "mt-1.5 size-[26px] flex-none text-[#c81a1c] transition-opacity duration-[250ms] motion-reduce:transition-none dark:text-brand",
                        on ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

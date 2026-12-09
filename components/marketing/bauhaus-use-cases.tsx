import type { ReactNode } from "react";
import Link from "next/link";

import { BauhausShape } from "@/components/marketing/bauhaus-shapes";
import { CtaSection } from "@/components/marketing/cta-section";
import { cn } from "@/lib/utils";

type BauhausUseCasesProps = {
  eyebrow: string;
  title: string;
  items: readonly { href: string; title: string; summary?: string }[];
  /** Extra sections between the use-case grid and the closing CTA. */
  children?: ReactNode;
  /** Closing CTA override (defaults to the shared CTA section). */
  cta?: ReactNode;
};

/**
 * Use Cases hub — Bauhaus shapes pattern: warm surface, oversized count,
 * and a bordered column grid of outcome cards with geometric marks.
 */
export function BauhausUseCases({
  eyebrow,
  title,
  items,
  children,
  cta = <CtaSection />,
}: BauhausUseCasesProps) {
  return (
    <main>
      <section
        aria-labelledby="hub-title"
        className="bauhaus-hub border-b bg-surface text-ink"
      >
        <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 py-14 sm:gap-11 sm:px-6 lg:gap-11 lg:px-10 lg:py-16">
          <div className="flex flex-col gap-6 px-1 sm:px-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <p className="text-[13px] font-medium tracking-[0.16em] text-muted-foreground uppercase">
                {eyebrow}
              </p>
              <h1
                id="hub-title"
                className="mt-4 max-w-[22ch] font-heading text-[length:clamp(2.25rem,5vw,3.75rem)] leading-none font-medium tracking-[-0.03em] text-balance"
              >
                {title}
              </h1>
            </div>
            <p
              aria-hidden="true"
              className="font-heading text-[clamp(5rem,14vw,8.75rem)] leading-[0.8] font-semibold text-brand"
            >
              {items.length}
            </p>
          </div>

          <ul className="grid border-t-[3px] border-ink sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {items.map((item, index) => (
              <li
                key={item.href}
                className={cn(
                  "bauhaus-col border-ink",
                  // Mobile stack
                  index > 0 && "border-t",
                  // sm: 2 columns
                  "sm:border-t-0",
                  index % 2 === 1 && "sm:border-l",
                  index >= 2 && "sm:border-t",
                  // lg: 3 columns (reset sm left, then re-apply)
                  "lg:border-l-0 lg:border-t-0",
                  index % 3 !== 0 && "lg:border-l",
                  index >= 3 && "lg:border-t",
                  // xl: single row, vertical rules only
                  "xl:border-t-0 xl:border-l-0",
                  index > 0 && "xl:border-l",
                )}
              >
                <Link
                  href={item.href}
                  className="group flex h-full flex-col gap-4 px-3 pt-7 pb-8 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink sm:gap-[18px] sm:px-4"
                >
                  <span className="block aspect-square w-full max-w-[190px]">
                    <BauhausShape index={index} />
                  </span>
                  <span className="font-heading text-sm text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-heading text-[length:clamp(1.15rem,1.6vw,1.5rem)] leading-[1.1] font-medium tracking-tight text-balance">
                    {item.title}
                  </span>
                  {item.summary ? (
                    <p className="text-sm leading-[1.55] text-muted-foreground">
                      {item.summary}
                    </p>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {children}

      {cta}
    </main>
  );
}

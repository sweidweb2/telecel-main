"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, PauseIcon, PlayIcon } from "lucide-react";

import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";
import type { WhyContent } from "@/constants/page-content";
import { cn } from "@/lib/utils";

/**
 * Why Telecel Global hero: a bordered card with a headline, intro and pill
 * CTA on the left and a rounded photo on the right; a row of tiles below
 * switches between two approved stories, and it rotates on its own
 * (pausable; off under reduced motion, while hovered or focused).
 *
 * Photos: free Unsplash photos (Unsplash License, no attribution required),
 * served and resized by Unsplash's CDN, so `unoptimized`.
 */

function stories(content: WhyContent) {
  return [
    {
      tile: "Why Telecel Global",
      tileSub: SITE_CTAS.talkToSales.label,
      title: content.overview.hero,
      copy: content.overview.intro,
      cta: SITE_CTAS.talkToSales,
      // woman-talking-on-phone-in-modern-office-with-chalkboard-wall-N9GPReiNkt0
      photo: "https://images.unsplash.com/photo-1758873272222-ccd8c4296864",
    },
    {
      tile: "Leadership",
      tileSub: "Meet the leaders",
      title: content.leadership.headline,
      copy: content.leadership.intro,
      cta: { label: "Meet the leaders", href: ROUTES.leadership },
      // diverse-group-of-people-in-a-modern-office-meeting-5V6KbvRcnV8
      photo: "https://images.unsplash.com/photo-1758691737543-09a1b2b715fa",
    },
  ] as const;
}

const INTERVAL_MS = 7000;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

export function WhyHero({
  eyebrow,
  content,
}: {
  eyebrow: string;
  content: WhyContent;
}) {
  const SLIDES = stories(content);
  const [failed, setFailed] = useState<string[]>([]);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const reduced = usePrefersReducedMotion();
  const rotating = playing && !held && !reduced;

  useEffect(() => {
    if (!rotating) return;
    const id = window.setInterval(
      () => setActive((i) => (i + 1) % SLIDES.length),
      INTERVAL_MS,
    );
    return () => window.clearInterval(id);
  }, [rotating, active, SLIDES.length]);

  return (
    <div
      className="rounded-[28px] border border-hairline bg-background p-6 sm:p-10 lg:p-16"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setHeld(false);
      }}
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        {/* All stories share one grid cell, so the column is as tall as the
            longest one: titles, text and the button never jump between
            stories. Only the active story is visible and reachable. */}
        <div className="flex flex-col">
          {/* The page's h1 stays visible while the stories below rotate. */}
          <h1
            id="why-title"
            className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase"
          >
            {eyebrow}
          </h1>
          <div
            aria-live={rotating ? "off" : "polite"}
            className="mt-5 grid flex-1"
          >
            {SLIDES.map((item, i) => {
              const on = i === active;
              return (
                <div
                  key={item.tile}
                  aria-hidden={!on || undefined}
                  inert={!on}
                  className={cn(
                    "flex flex-col [grid-area:1/1]",
                    on ? "why-hero-in" : "invisible",
                  )}
                >
                  <h2 className="max-w-[20ch] font-heading text-[length:clamp(1.75rem,2.8vw,2.625rem)] leading-[1.1] font-medium tracking-[-0.025em] text-brand">
                    {item.title}
                  </h2>
                  <p className="mt-5 mb-10 max-w-[48ch] text-[15px] leading-6 text-ink/75">
                    {item.copy}
                  </p>
                  <Link
                    href={item.cta.href}
                    className={cn(
                      "group mt-auto inline-flex h-16 w-fit items-center gap-4 rounded-full bg-brand py-2 pr-2 pl-8 text-lg font-semibold text-white transition-colors duration-200 hover:bg-brand-hover",
                      FOCUS_RING,
                    )}
                  >
                    {item.cta.label}
                    <span className="flex size-12 items-center justify-center rounded-full border border-white/70">
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-ink/[0.06]">
          {SLIDES.map((item, i) => (
            <Image
              key={item.photo}
              onError={() =>
                setFailed((old) =>
                  old.includes(item.photo) ? old : [...old, item.photo],
                )
              }
              src={
                failed.includes(item.photo)
                  ? i === 0
                    ? "/illustrations/global-connectivity-diorama.jpg"
                    : "/illustrations/leadership-isometric.webp"
                  : `${item.photo}?auto=format&fit=crop&w=1200&h=960&q=72`
              }
              alt=""
              fill
              unoptimized
              priority={i === 0}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className={cn(
                "object-cover transition-opacity duration-700",
                i === active ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      </div>

      {/* Story tiles and the autoplay control. */}
      <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))_auto] sm:gap-4">
        {SLIDES.map((item, i) => {
          const on = i === active;
          return (
            <button
              key={item.tile}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              className={cn(
                "flex min-w-0 items-center gap-4 rounded-2xl border p-4 text-left transition-colors duration-200",
                on
                  ? "border-brand bg-surface"
                  : "border-hairline hover:border-ink/40",
                FOCUS_RING,
              )}
            >
              <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-ink/[0.06]">
                <Image
                  onError={() =>
                    setFailed((old) =>
                      old.includes(item.photo) ? old : [...old, item.photo],
                    )
                  }
                  src={
                    failed.includes(item.photo)
                      ? i === 0
                        ? "/illustrations/global-connectivity-diorama.jpg"
                        : "/illustrations/leadership-isometric.webp"
                      : `${item.photo}?auto=format&fit=crop&w=160&h=160&q=60`
                  }
                  alt=""
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    "line-clamp-2 font-semibold",
                    on ? "text-brand" : "text-ink",
                  )}
                >
                  {item.tile}
                </span>
                <span
                  className={cn(
                    "mt-1 block truncate text-sm",
                    on ? "text-brand/80" : "text-muted-foreground",
                  )}
                >
                  {item.tileSub}
                </span>
              </span>
            </button>
          );
        })}
        {reduced ? null : (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause stories" : "Play stories"}
            className={cn(
              "flex size-[56px] sm:size-[88px] items-center justify-center rounded-2xl border border-hairline bg-surface text-ink transition-colors duration-200 hover:border-ink/40 sm:flex",
              FOCUS_RING,
            )}
          >
            <span className="flex size-8 items-center justify-center rounded-full border border-ink">
              {playing ? (
                <PauseIcon aria-hidden="true" className="size-3.5" />
              ) : (
                <PlayIcon aria-hidden="true" className="ml-0.5 size-3.5" />
              )}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}

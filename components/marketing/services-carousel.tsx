"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PauseIcon,
  PlayIcon,
} from "lucide-react";

import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { HOME, PILLAR_ORDER } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Services hub, section 2: the five service pillars as wide horizontal cards
 * (photo on one side, approved copy on the other) in an endless carousel.
 * The active card sits centred with its neighbours peeking either side;
 * arrows move one card, and it advances by itself every 5 seconds unless
 * hovered, focused, paused, hidden or under reduced motion.
 *
 * Endless loop: two clones of each end sit either side of the real cards.
 * Moving onto a clone animates normally, then the track jumps (without a
 * transition) to the matching real card, so the seam never shows.
 */

type Slug = (typeof PILLAR_ORDER)[number];

/**
 * Free Unsplash photos (Unsplash License, no attribution required), served
 * and resized by Unsplash's CDN, so `unoptimized`. Page: unsplash.com/photos/<id>.
 */
const PHOTO: Record<Slug, { src: string; position?: string }> = {
  // server-racks-in-data-center-klWUhr-wPJ8
  "cloud-data-centre": {
    src: "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41",
  },
  // shallow-focus-photography-of-computer-codes-BfrQnKBulYQ
  cybersecurity: {
    src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb",
  },
  // a-smart-phone-sitting-next-to-a-wireless-security-camera-Wut0F41K9ZU
  "iot-digital-services": {
    src: "https://images.unsplash.com/photo-1713857297379-6fc26e70f581",
  },
  // a-tall-telecommunications-tower-with-many-antennas-against-blue-sky-jcrgaPcoxnM
  "network-enterprise-connectivity": {
    src: "https://images.unsplash.com/photo-1782055984204-43c6cdfb99b1",
    position: "50% 30%",
  },
  // women-wearing-headsets-in-workspace-mHusyBu4bxM
  "interactions-voice-messaging": {
    src: "https://images.unsplash.com/photo-1626863905121-3b0c0ed7b94c",
  },
};

const INTERVAL_MS = 5000;
/** Slide duration; keep in step with duration-700 below. */
const MOVE_MS = 700;
const CLONES = 2;
/** Sub-services listed per card; the pillar page lists them all. */
const MAX_LISTED = 4;

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** Round arrow button, floated over the track and centred vertically. */
const ARROW = cn(
  "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-ink/15 bg-background text-ink shadow-[0_10px_30px_-12px_rgb(23_23_23/0.35)] transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white sm:size-12",
  FOCUS_RING,
);

const SLIDES = PILLAR_ORDER.map((slug, i) => ({
  slug,
  number: i + 1,
  title: SERVICE_PILLAR_PAGES.find((p) => p.slug === slug)!.title,
  copy: HOME.pillars.items[slug].copy,
  cta: HOME.pillars.items[slug].cta,
  services: SERVICE_PILLARS[slug].subServices
    .slice(0, MAX_LISTED)
    .map((s) => s.name),
}));
const COUNT = SLIDES.length;
/** Track order: [last CLONES] [all real] [first CLONES]. */
const TRACK = [
  ...SLIDES.slice(-CLONES).map((s) => ({ ...s, clone: true })),
  ...SLIDES.map((s) => ({ ...s, clone: false })),
  ...SLIDES.slice(0, CLONES).map((s) => ({ ...s, clone: true })),
];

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

export function ServicesCarousel({ className }: { className?: string }) {
  /** Index into the real slides; may sit one step past either end mid-move. */
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  /** Bumped on every manual move so the 5 s timer restarts from zero. */
  const [tick, setTick] = useState(0);
  const moving = useRef(false);
  const reduced = usePrefersReducedMotion();

  const go = useCallback(
    (step: 1 | -1) => {
      if (moving.current) return;
      moving.current = !reduced;
      setAnimate(!reduced);
      setIndex((i) => {
        const next = i + step;
        // reduced motion: no slide animation, so wrap straight away
        return reduced ? (next + COUNT) % COUNT : next;
      });
    },
    [reduced],
  );

  const manual = (step: 1 | -1) => {
    go(step);
    setTick((t) => t + 1);
  };

  // once a move has finished (a timer, not transitionend, which can be
  // skipped in background tabs): unlock, and if it landed on a clone jump to
  // the matching real card unanimated
  useEffect(() => {
    if (!animate) return;
    const id = window.setTimeout(() => {
      moving.current = false;
      if (index >= COUNT || index < 0) {
        setAnimate(false);
        setIndex((i) => (i + COUNT) % COUNT);
      }
    }, MOVE_MS + 20);
    return () => window.clearTimeout(id);
  }, [index, animate]);

  // re-enable the transition once the unanimated jump has painted
  useEffect(() => {
    if (animate) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [animate]);

  // stop the autoplay while the tab is in the background
  useEffect(() => {
    const update = () => setHidden(document.visibilityState === "hidden");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  const autoplay = !paused && !hovered && !focused && !hidden && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => go(1), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [autoplay, go, tick]);

  const position = index + CLONES;
  const active = ((index % COUNT) + COUNT) % COUNT;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Service pillars"
      className={cn("relative", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") manual(1);
        if (event.key === "ArrowLeft") manual(-1);
      }}
    >
      {/* --w: active card width, --gap: space between cards; the arrows use
          --w too, to sit on the active card's edges. */}
      <div className="relative [--gap:0.75rem] [--w:90%] sm:[--gap:1.25rem] md:[--w:82%] lg:[--w:72%]">
        <div className="overflow-hidden">
          <ul
            aria-live={autoplay ? "off" : "polite"}
            className={cn(
              "flex gap-[var(--gap)]",
              animate &&
                "transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
            )}
            style={
              {
                transform: `translateX(calc((100% - var(--w)) / 2 - ${position} * (var(--w) + var(--gap))))`,
              } as CSSProperties
            }
          >
            {TRACK.map((slide, i) => {
              const isActive = i === position;
              const photo = PHOTO[slide.slug];
              return (
                <li
                  key={`${slide.slug}-${i}`}
                  role={slide.clone ? undefined : "group"}
                  aria-roledescription={slide.clone ? undefined : "slide"}
                  aria-label={
                    slide.clone ? undefined : `${slide.number} of ${COUNT}`
                  }
                  aria-hidden={slide.clone || !isActive || undefined}
                  inert={!isActive}
                  className={cn(
                    "w-[var(--w)] flex-none",
                    animate && "transition-[opacity,scale] duration-700",
                    isActive ? "opacity-100" : "scale-[0.96] opacity-45",
                  )}
                >
                  <article className="grid h-full overflow-hidden rounded-[22px] border bg-surface md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
                    <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[26rem]">
                      <Image
                        src={`${photo.src}?auto=format&fit=crop&w=1200&h=900&q=70`}
                        alt=""
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 90vw, 40vw"
                        className="object-cover"
                        style={{ objectPosition: photo.position }}
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-[var(--night)]/80 px-3 py-1 font-mono text-xs tracking-[0.12em] text-white backdrop-blur-sm">
                        {String(slide.number).padStart(2, "0")} /{" "}
                        {String(COUNT).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                      <h3 className="font-heading text-2xl leading-[1.08] font-semibold tracking-[-0.02em] sm:text-[2rem]">
                        {slide.title}
                      </h3>
                      <p className="mt-4 max-w-[46ch] leading-7 text-muted-foreground">
                        {slide.copy}
                      </p>
                      <ul className="mt-6 border-t border-hairline">
                        {slide.services.map((name) => (
                          <li
                            key={name}
                            className="flex items-start gap-3 border-b border-hairline py-2.5 text-[15px] leading-6"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 size-1.5 shrink-0 bg-brand"
                            />
                            {name}
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={marketingChildPath(ROUTES.services, slide.slug)}
                        data-track="service_carousel_click"
                        data-track-label={slide.slug}
                        className={cn(
                          "group mt-auto inline-flex w-fit items-center gap-2 pt-8 font-medium",
                          FOCUS_RING,
                        )}
                      >
                        <span className="underline-offset-4 group-hover:underline">
                          {slide.cta}
                        </span>
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                        />
                      </Link>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Previous / next: centred on the active card's left and right
            edges, halfway down the card. */}
        <button
          type="button"
          onClick={() => manual(-1)}
          aria-label="Previous service"
          className={cn(
            ARROW,
            "left-[calc((100%-var(--w))/2)] -translate-x-1/2",
          )}
        >
          <ArrowLeftIcon aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => manual(1)}
          aria-label="Next service"
          className={cn(
            ARROW,
            "right-[calc((100%-var(--w))/2)] translate-x-1/2",
          )}
        >
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

      {/* Position dots and the autoplay pause. */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          {SLIDES.map((slide, i) => (
            <span
              key={slide.slug}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color] duration-500",
                i === active ? "w-8 bg-brand" : "w-1.5 bg-ink/20",
              )}
            />
          ))}
        </div>
        {reduced ? null : (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-full text-ink/70 transition-colors hover:text-ink",
              FOCUS_RING,
            )}
          >
            {paused ? (
              <PlayIcon aria-hidden="true" className="size-4" />
            ) : (
              <PauseIcon aria-hidden="true" className="size-4" />
            )}
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import { track } from "@/lib/analytics";

/**
 * Hero film slot (brief §07–08): a silent 22 s loop behind the live HTML
 * headline and CTAs. Desktop 16:9 and mobile 9:16 sources, a poster that
 * shows before the video loads, autoplay muted playsinline loop, an
 * accessible pause control, and the poster only under reduced motion.
 * No copy, logos or claims are ever rendered into the video.
 *
 * Enabled by HERO_FILM_ENABLED (constants/hero-film.ts): set NEXT_PUBLIC_HERO_FILM=true once the files exist in
 * public/film (hero-16x9.mp4/.webm, hero-9x16.mp4, hero-poster.jpg,
 * hero-poster-9x16.jpg). Until then the page keeps the globe.
 */

const FILM = {
  desktopMp4: "/film/hero-16x9.mp4",
  desktopWebm: "/film/hero-16x9.webm",
  mobileMp4: "/film/hero-9x16.mp4",
  poster: "/film/hero-poster.jpg",
  posterMobile: "/film/hero-poster-9x16.jpg",
};

export function HeroFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Play only while visible; report visibility once (GA4 "video visibility").
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    let reported = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reported) {
            reported = true;
            track("video_visible", { video: "hero" });
          }
          if (!paused) void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced, paused]);

  function toggle() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => undefined);
      setPaused(false);
    } else {
      video.pause();
      setPaused(true);
    }
  }

  return (
    <div
      aria-hidden={reduced ? true : undefined}
      className="absolute inset-0 -z-10"
    >
      {reduced ? (
        <picture>
          <source media="(max-width: 767px)" srcSet={FILM.posterMobile} />
          <img
            src={FILM.poster}
            alt=""
            className="size-full object-cover"
            fetchPriority="high"
          />
        </picture>
      ) : (
        <video
          ref={videoRef}
          className="size-full object-cover"
          poster={FILM.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
        >
          <source
            media="(max-width: 767px)"
            src={FILM.mobileMp4}
            type="video/mp4"
          />
          <source src={FILM.desktopWebm} type="video/webm" />
          <source src={FILM.desktopMp4} type="video/mp4" />
        </video>
      )}
      {/* Copy-safe scrim: keeps the left/centre headline zone legible. */}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--night)]/85 via-[var(--night)]/45 to-transparent" />
      {reduced ? null : (
        <button
          type="button"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={
            paused ? "Play background video" : "Pause background video"
          }
          className="absolute right-4 bottom-4 z-10 grid size-11 place-items-center rounded-full border border-white/30 bg-black/40 text-white backdrop-blur transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {paused ? (
            <PlayIcon aria-hidden="true" className="size-4" />
          ) : (
            <PauseIcon aria-hidden="true" className="size-4" />
          )}
        </button>
      )}
    </div>
  );
}

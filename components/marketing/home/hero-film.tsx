"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

import {
  HERO_FILM,
  HERO_FILM_PHONE_QUERY,
  REDUCED_MOTION_QUERY,
} from "@/constants/hero-film";
import { track } from "@/lib/analytics";

/**
 * Hero film (brief §07–08): a silent 22 s loop behind the live HTML headline
 * and CTAs. It always runs: it starts on load, loops without end and is never
 * tied to scrolling. It rests while off screen and resumes by itself.
 *
 * - The still picture underneath is chosen by CSS media queries in the server
 *   HTML, so the right image (desktop or phone, first frame or finished
 *   platform) shows from the first paint. The video has no `poster` because
 *   that attribute cannot vary by width.
 * - The video is added on the client, so a phone never downloads the desktop
 *   film and visitors who turned motion off download no film at all.
 * - No copy, logos or claims are ever rendered into the video.
 */

type Cut = "phone" | "desktop";

function subscribe(onChange: () => void) {
  const queries = [HERO_FILM_PHONE_QUERY, REDUCED_MOTION_QUERY].map((query) =>
    window.matchMedia(query),
  );
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () =>
    queries.forEach((query) => query.removeEventListener("change", onChange));
}

/** The film to play, or null when motion is turned off. */
function readCut(): Cut | null {
  if (window.matchMedia(REDUCED_MOTION_QUERY).matches) return null;
  return window.matchMedia(HERO_FILM_PHONE_QUERY).matches ? "phone" : "desktop";
}

export function HeroFilm() {
  const cut = useSyncExternalStore<Cut | null>(subscribe, readCut, () => null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reportedRef = useRef(false);
  /** The visitor pressed pause. */
  const [paused, setPaused] = useState(false);
  /** The browser refused autoplay (for example iOS Low Power Mode). */
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    let onScreen = false;

    const sync = () => {
      if (paused || !onScreen) {
        video.pause();
        return;
      }
      if (document.hidden || !video.paused) return;
      video.play().then(
        () => setBlocked(false),
        (error: unknown) => {
          if (error instanceof DOMException && error.name === "NotAllowedError")
            setBlocked(true);
        },
      );
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      // GA4 "video visibility", once per page view.
      if (onScreen && !reportedRef.current) {
        reportedRef.current = true;
        track("video_visible", { video: "hero" });
      }
      sync();
    });
    observer.observe(video);

    // Browsers may stop a silent film in a hidden tab, after a screen lock or
    // when a page is restored. A refused autoplay can start on the first touch
    // (the button handles its own click).
    const onPointerUp = (event: PointerEvent) => {
      if (event.target instanceof Element && event.target.closest("button"))
        return;
      sync();
    };
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pageshow", sync);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("pageshow", sync);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [cut, paused]);

  function toggle() {
    // Play inside the click itself: some browsers only allow it there.
    if (paused || blocked) {
      setPaused(false);
      setBlocked(false);
      void videoRef.current?.play().catch(() => setBlocked(true));
    } else {
      setPaused(true);
    }
  }

  const stopped = paused || blocked;

  return (
    <>
      <div className="hero-film" aria-hidden="true">
        <div className="hero-film-frame">
          <picture>
            <source
              media={`${REDUCED_MOTION_QUERY} and ${HERO_FILM_PHONE_QUERY}`}
              srcSet={HERO_FILM.phone.still}
            />
            <source
              media={REDUCED_MOTION_QUERY}
              srcSet={HERO_FILM.desktop.still}
            />
            <source
              media={HERO_FILM_PHONE_QUERY}
              srcSet={HERO_FILM.phone.poster}
            />
            <img src={HERO_FILM.desktop.poster} alt="" fetchPriority="high" />
          </picture>
          {cut ? (
            <video
              key={cut}
              ref={videoRef}
              autoPlay={!paused}
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
              tabIndex={-1}
            >
              {HERO_FILM[cut].sources.map((source) => (
                <source key={source.src} {...source} />
              ))}
            </video>
          ) : null}
        </div>
      </div>
      {cut ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={
            stopped ? "Play background video" : "Pause background video"
          }
          className="hero-film-toggle"
        >
          {stopped ? (
            <PlayIcon aria-hidden="true" size={16} />
          ) : (
            <PauseIcon aria-hidden="true" size={16} />
          )}
        </button>
      ) : null}
    </>
  );
}

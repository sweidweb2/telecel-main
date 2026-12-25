/**
 * Homepage hero film files (public/film). A new render replaces the same file
 * names, so nothing here changes when the Full HD version arrives.
 *
 * `poster` is the first frame, so the film starts from it without a jump.
 * `still` is the finished platform, shown when motion is turned off.
 */
export const HERO_FILM = {
  phone: {
    poster: "/film/hero-poster-9x16.jpg",
    still: "/film/hero-still-9x16.jpg",
    sources: [{ src: "/film/hero-9x16.mp4", type: "video/mp4" }],
  },
  desktop: {
    poster: "/film/hero-poster.jpg",
    still: "/film/hero-still.jpg",
    sources: [
      { src: "/film/hero-16x9.webm", type: "video/webm" },
      { src: "/film/hero-16x9.mp4", type: "video/mp4" },
    ],
  },
} as const;

/** Below 768px. Same breakpoint as the phone hero layout in marketing.css. */
export const HERO_FILM_PHONE_QUERY = "(max-width: 47.99rem)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * The hero's globe: the taste-skill "dotted-globe" effect (vendored under
 * public/fx), real continents as fine dots with one red route lifting between
 * cities at a time. Loaded as a plain ES module from /fx so the bundler never
 * touches it; mounts only on the client, pauses offscreen, and holds a still
 * frame under reduced motion (the effect's own lifecycle). Decorative.
 */

type FxController = {
  destroy(): void;
  pause(): void;
  resume(): void;
  info?: {
    fallback?: string | null;
    /** Globe centre and radius in CSS px within the host box. */
    globe?: { gx: number; gy: number; R: number } | null;
  };
};
type FxModule = {
  default: {
    mount(
      el: HTMLElement,
      id: string,
      opts: { palette: Record<string, string>; params: Record<string, number> },
    ): Promise<FxController>;
  };
};

// Runtime URL import, kept out of the bundler's module graph on purpose.
const importFx = new Function("u", "return import(u)") as (
  url: string,
) => Promise<FxModule>;

/** Flight runs only on wide screens with motion allowed. */
const FLIGHT_QUERY =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const ease = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

/**
 * Scroll flight: as the hero leaves, the globe travels to the element
 * matching `hubSelector` (the "one managed relationship" hub) and lands
 * there as a small dark planet. Only transform and clip-path change, once
 * per frame; the host box is clipped to a circle so its night ground
 * becomes the planet's body on the white section.
 */
function useGlobeFlight(
  ref: RefObject<HTMLDivElement | null>,
  ctrl: RefObject<FxController | null>,
  hubSelector: string | undefined,
  ready: boolean,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !hubSelector || !ready) return;
    const media = window.matchMedia(FLIGHT_QUERY);
    let frame = 0;
    let geo: {
      gx: number;
      gy: number;
      R: number;
      dx: number;
      dy: number;
      scale: number;
      start: number;
      end: number;
      diag: number;
      /** Globe centre y in the document, untransformed. */
      gyDoc: number;
      /** x offset to the gap between the challenge headline and body. */
      gutterDx?: number;
      /** Hero bottom in the document: the large globe never crosses it. */
      heroBottom: number;
    } | null = null;
    const hero = el.parentElement;
    // the hero clip is released once the shrunk globe sits wholly inside it
    let released = false;
    // paused by the flight at touchdown (resumed on lift-off)
    let paused = false;

    function reset() {
      el!.style.transform = "";
      el!.style.clipPath = "";
      el!.style.filter = "";
      el!.style.transformOrigin = "";
      document.documentElement.style.removeProperty("--globe-landed");
      document.documentElement.style.removeProperty("--globe-draw");
      if (paused) ctrl.current?.resume();
      paused = false;
      delete document.documentElement.dataset.globeFlight;
      if (hero) hero.style.overflow = "";
    }

    function measure() {
      geo = null;
      const globe = ctrl.current?.info?.globe;
      const hub = document.querySelector<HTMLElement>(hubSelector!);
      if (!media.matches || !globe || !hub) return reset();
      el!.style.transform = "";
      const box = el!.getBoundingClientRect();
      const target = hub.getBoundingClientRect();
      const y = window.scrollY;
      const gxDoc = box.left + globe.gx;
      const gyDoc = box.top + y + globe.gy;
      const hx = target.left + target.width / 2;
      const hy = target.top + y + target.height / 2;
      const vh = window.innerHeight;
      // the gutter between the challenge headline and its paragraph
      const head = document.querySelector<HTMLElement>("#home-challenge");
      const body = head?.parentElement?.querySelector<HTMLElement>("p");
      let gutterX: number | null = null;
      if (head && body) {
        const range = document.createRange();
        range.selectNodeContents(head);
        const textRight = Math.max(
          ...Array.from(range.getClientRects()).map((r) => r.right),
        );
        gutterX = (textRight + body.getBoundingClientRect().left) / 2;
      }
      // land when the hub sits a little below the viewport middle
      const end = Math.max(1, hy - vh * 0.55 - 60);
      geo = {
        gx: globe.gx,
        gy: globe.gy,
        R: globe.R,
        dx: hx - gxDoc,
        dy: hy - gyDoc,
        scale: target.width / 2 / globe.R,
        // hold the globe in the hero for the first ~180px of scroll
        start: Math.min(180, end * 0.2),
        end,
        diag: Math.hypot(box.width, box.height),
        gyDoc,
        gutterDx: gutterX === null ? undefined : gutterX - 16 - gxDoc,
        heroBottom: (hero?.getBoundingClientRect().bottom ?? 0) + y,
      };
      el!.style.transformOrigin = `${globe.gx}px ${globe.gy}px`;
      // the flying globe is the hub: hide the still stand-in
      document.documentElement.dataset.globeFlight = "1";
      apply();
    }

    function apply() {
      frame = 0;
      if (!geo) return;
      const raw = (window.scrollY - geo.start) / (geo.end - geo.start);
      const p = Math.min(1, Math.max(0, raw));
      const e = ease(p);
      // two phases: shrink and slide sideways first, then drop into the hub,
      // so the globe is small before it reaches the challenge copy
      const span = (a: number, b: number) =>
        ease(Math.min(1, Math.max(0, (p - a) / (b - a))));
      // sideways into the gutter between the challenge columns first, then
      // across to the hub as it lands
      const gutter = geo.gutterDx ?? geo.dx;
      const xNow = gutter * span(0, 0.45) + (geo.dx - gutter) * span(0.75, 1);
      // vertical travel is eased in viewport space, so the globe glides
      // from its hero spot to the hub's landing height without bobbing
      const scroll = Math.min(geo.end, Math.max(geo.start, window.scrollY));
      const v0 = geo.gyDoc - geo.start;
      const v1 = geo.gyDoc + geo.dy - geo.end;
      const v = v0 + (v1 - v0) * e;
      const ty = p > 0 ? v + scroll - geo.gyDoc : 0;
      // full size reduction before the globe reaches the white section
      // in transit 15% under the landing size; it settles to full on touchdown
      const transit = geo.scale * 0.85;
      // the shrink follows a gentle quadratic ease over a longer stretch, so
      // the drop from hero size reads as a glide, not a jump
      const soft = (a: number, b: number) => {
        const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
        // sine ease: gentle (peak slope ~1.6x linear), so no visible jump
        return (1 - Math.cos(Math.PI * t)) / 2;
      };
      const s =
        1 +
        (transit - 1) * soft(0, 0.42) +
        (geo.scale - transit) * span(0.8, 1);
      el!.style.transform = `translate3d(${xNow}px, ${ty}px, 0) scale(${s})`;
      // once it moves, only the globe (and a little halo) travels: the host
      // box's night ground never leaves the hero
      const c = Math.min(1, p * 4);
      const r = geo.R * (1.12 - 0.11 * ease(c));
      el!.style.clipPath =
        p > 0 ? `circle(${r}px at ${geo.gx}px ${geo.gy}px)` : "";
      // keep the land bright and white as it shrinks and once it lands
      // tied to size, not progress: white land on a dark neutral ocean once
      // the globe is small (full effect by 60% of its hero size)
      const k = Math.min(1, Math.max(0, (1 - s) / 0.4));
      el!.style.filter =
        p > 0
          ? `brightness(${1 + 1.3 * k}) saturate(${1 - 0.85 * k}) contrast(${1 + 0.2 * k}) blur(${0.6 * k}px)`
          : "";
      // the hero clips the globe until it has shrunk wholly inside it, so
      // the large globe never hangs over the seam
      if (hero) {
        const bottom = geo.gyDoc + ty + geo.R * s;
        if (p === 0) released = false;
        else if (
          !released &&
          ((bottom <= geo.heroBottom - 8 && s < 0.6) || p > 0.85)
        )
          released = true;
        hero.style.overflow = p > 0 && !released ? "clip" : "";
      }
      const root = document.documentElement;
      root.style.setProperty("--globe-landed", String(e));
      // touchdown: the live globe settles and stops turning in the hub, so it
      // stays one object (no swap to a differently rotated still); it turns
      // again as soon as it lifts off
      const landed = p >= 1;
      if (landed !== paused) {
        paused = landed;
        if (landed) ctrl.current?.pause();
        else ctrl.current?.resume();
      }
      // the red connectors draw at touchdown: from the final 5% of the flight
      // through the next 120px of scroll
      const range = geo.end - geo.start;
      const drawFrom = geo.end - range * 0.05;
      const draw = (window.scrollY - drawFrom) / (range * 0.05 + 120);
      root.style.setProperty(
        "--globe-draw",
        String(Math.min(1, Math.max(0, draw))),
      );
    }

    function onScroll() {
      if (!frame) frame = requestAnimationFrame(apply);
    }

    // the effect lays the globe out after its first frame; measure then
    const first = window.setTimeout(measure, 120);
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    media.addEventListener("change", measure);
    return () => {
      window.clearTimeout(first);
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      media.removeEventListener("change", measure);
      reset();
    };
  }, [ref, ctrl, hubSelector, ready]);
}

export function HeroGlobe({ hubSelector }: { hubSelector?: string } = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const ctrl = useRef<FxController | null>(null);
  const [ready, setReady] = useState(false);
  useGlobeFlight(ref, ctrl, hubSelector, ready);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    // Load the globe once the page is idle, so its script never competes
    // with the first paint and early taps (LCP/INP, brief §05).
    const idle = new Promise<void>((resolve) => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => resolve(), { timeout: 2500 });
      } else {
        setTimeout(resolve, 600);
      }
    });
    idle
      .then(() => importFx("/fx/fx.js"))
      .then((fx) => {
        // a cleanup that ran while the module loaded (Strict Mode's double
        // effect) must not mount; the next effect run owns the element
        if (gone) return Promise.reject(new Error("unmounted"));
        return fx.default.mount(el, "dotted-globe", {
          palette: { bg: "#0c0c0d", ink: "#f5f5f3", accent: "#e32526" },
          params: {
            size: 1.1,
            speed: 3,
            spacing: 6.5,
            dot: 1.4,
            sea: 0.14,
            back: 0.16,
            arcs: 5,
            glow: 0.6,
            tilt: 18,
            calm: 0.6,
            calmX: 0.22,
            calmY: 0.32,
          },
        });
      })
      .then((c) => {
        if (gone) return c.destroy();
        ctrl.current = c;
        setReady(true);
      })
      .catch(() => {
        /* no globe: the night ground stands on its own */
      });
    return () => {
      gone = true;
      ctrl.current?.destroy();
      ctrl.current = null;
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="hero-globe absolute inset-0 -z-10 will-change-transform"
    />
  );
}

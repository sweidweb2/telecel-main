"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

/**
 * Light dotted globe for the homepage proof section: the same vendored
 * "dotted-globe" effect as the hero (public/fx), drawn as ink dots on white
 * with red routes. calmY < 0.5 puts the text above, so the globe rises
 * from the bottom edge and is cut by it. The effect pauses itself offscreen and holds a still
 * frame under reduced motion. Decorative.
 */

type FxController = { destroy(): void };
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

type GlobeOptions = {
  /** Overrides for the default light palette (bg, ink, accent). */
  palette?: Record<string, string>;
  /** Overrides for the default globe parameters (size, calmX, ...). */
  params?: Record<string, number>;
};

export function ProofGlobe({
  className,
  palette,
  params,
}: { className?: string } & GlobeOptions) {
  // read once on mount: the effect is not re-created when options change
  const options = useRef({ palette, params });
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    let ctrl: FxController | null = null;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || gone) return;
        observer.disconnect();
        importFx("/fx/fx.js")
          .then((fx) => {
            if (gone) return Promise.reject(new Error("unmounted"));
            return fx.default.mount(el, "dotted-globe", {
              palette: {
                bg: "#ffffff",
                ink: "#171717",
                accent: "#e32526",
                ...options.current.palette,
              },
              params: {
                size: 1.1,
                speed: 2,
                spacing: 6.5,
                dot: 1.9,
                sea: 0.16,
                back: 0.12,
                arcs: 4,
                glow: 0.4,
                tilt: 14,
                calm: 0,
                calmX: 0.5,
                calmY: 0.15,
                ...options.current.params,
              },
            });
          })
          .then((c) => {
            if (gone) return c.destroy();
            ctrl = c;
          })
          .catch(() => {
            /* no globe: the white ground stands on its own */
          });
      },
      { rootMargin: "600px" },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      gone = true;
      ctrl?.destroy();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    />
  );
}

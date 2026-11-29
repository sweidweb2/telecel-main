"use client";

import { useEffect, useRef } from "react";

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
  info?: { fallback?: string | null };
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

export function HeroGlobe() {
  const ref = useRef<HTMLDivElement>(null);
  const ctrl = useRef<FxController | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    importFx("/fx/fx.js")
      .then((fx) => {
        // a cleanup that ran while the module loaded (Strict Mode's double
        // effect) must not mount; the next effect run owns the element
        if (gone) return Promise.reject(new Error("unmounted"));
        return fx.default.mount(el, "dotted-globe", {
          palette: { bg: "#0c0c0d", ink: "#c4d4ff", accent: "#e32526" },
          params: {
            size: 1.1,
            speed: 3,
            spacing: 6.5,
            dot: 1.15,
            sea: 0.12,
            back: 0.1,
            arcs: 5,
            glow: 0.45,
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
      className="hero-globe absolute inset-0 -z-10"
    />
  );
}

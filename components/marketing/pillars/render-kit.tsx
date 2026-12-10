import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Shared rendering kit for the pillar objects: one set of SVG paint
 * servers and filters (metal, panel, red, glass, glow, shadow) so every
 * drawing reads as one premium technical system, and the "plate" frame
 * they sit in. Ids are prefixed per SVG, since two SVGs (desktop, phone)
 * can be on the page at once.
 */

/** Paint-server / filter ids for a prefix, e.g. url(#cdo-metal). */
export function kit(prefix: string) {
  const u = (name: string) => `url(#${prefix}-${name})`;
  return {
    metal: u("metal"),
    metalV: u("metal-v"),
    panel: u("panel"),
    red: u("red"),
    redV: u("red-v"),
    glass: u("glass"),
    sheen: u("sheen"),
    halo: u("halo"),
    glow: u("glow"),
    softGlow: u("soft-glow"),
    shadow: u("shadow"),
  };
}

/**
 * Glow filter region in user space. A bounding-box region collapses to
 * nothing on perfectly straight lines (zero height or width), which would
 * hide them, so the glows use one generous fixed region instead.
 */
const USER_SPACE = {
  filterUnits: "userSpaceOnUse",
  x: -1000,
  y: -1000,
  width: 4000,
  height: 4000,
} as const;

/** Put inside each <svg>. */
export function RenderDefs({ prefix }: { prefix: string }) {
  const id = (name: string) => `${prefix}-${name}`;
  return (
    <defs>
      {/* brushed dark metal, top-lit */}
      <linearGradient id={id("metal")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2c2c30" />
        <stop offset="0.45" stopColor="#1a1a1d" />
        <stop offset="1" stopColor="#101012" />
      </linearGradient>
      {/* the same metal lit from the left, for tall parts */}
      <linearGradient id={id("metal-v")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2a2a2e" />
        <stop offset="0.5" stopColor="#18181b" />
        <stop offset="1" stopColor="#222226" />
      </linearGradient>
      {/* recessed panel / module face */}
      <linearGradient id={id("panel")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1f1f22" />
        <stop offset="1" stopColor="#141416" />
      </linearGradient>
      {/* brand red, lit */}
      <linearGradient id={id("red")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ff4a4c" />
        <stop offset="0.55" stopColor="#e32526" />
        <stop offset="1" stopColor="#a8111a" />
      </linearGradient>
      <linearGradient id={id("red-v")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#b5121b" />
        <stop offset="0.5" stopColor="#ff3a3c" />
        <stop offset="1" stopColor="#b5121b" />
      </linearGradient>
      {/* smoked glass */}
      <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.12" />
        <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.03" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0.07" />
      </linearGradient>
      {/* top highlight for bevels */}
      <linearGradient id={id("sheen")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      {/* soft light pool */}
      <radialGradient id={id("halo")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#e32526" stopOpacity="0.35" />
        <stop offset="1" stopColor="#e32526" stopOpacity="0" />
      </radialGradient>
      {/* red glow for lit parts */}
      <filter id={id("glow")} {...USER_SPACE} colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b" />
        <feColorMatrix
          in="b"
          type="matrix"
          values="1 0 0 0 0.1  0 0.2 0 0 0  0 0 0.2 0 0  0 0 0 0.9 0"
          result="r"
        />
        <feMerge>
          <feMergeNode in="r" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {/* faint white bloom for active outlines */}
      <filter id={id("soft-glow")} {...USER_SPACE}>
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {/* depth shadow under objects */}
      <filter id={id("shadow")} x="-20%" y="-20%" width="140%" height="160%">
        <feDropShadow
          dx="0"
          dy="10"
          stdDeviation="10"
          floodColor="#000000"
          floodOpacity="0.6"
        />
      </filter>
    </defs>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute size-4 border-white/30",
        className,
      )}
    />
  );
}

/**
 * The plate each pillar object sits on: dark gradient with a blueprint dot
 * grid and a red light pool, registration corners, a figure header with a
 * live indicator, and a scale-bar footer. Decoration is aria-hidden.
 */
export function PillarStage({
  figure,
  title,
  children,
  className,
}: {
  figure: number;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(160deg,#141416_0%,#0b0b0c_55%,#0e0d0d_100%)] shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.06)]",
        className,
      )}
    >
      {/* blueprint dot grid, fading out toward the edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [background-image:radial-gradient(rgb(255_255_255/0.09)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_40%_45%,#000_30%,transparent_78%)]"
      />
      {/* red light pool behind the drawing */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-[30%] -z-10 size-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(227_37_38/0.16),transparent_65%)]"
      />

      <Corner className="top-3 left-3 border-t border-l" />
      <Corner className="top-3 right-3 border-t border-r" />
      <Corner className="bottom-3 left-3 border-b border-l" />
      <Corner className="right-3 bottom-3 border-r border-b" />

      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4 font-mono text-[11px] tracking-[0.16em] text-white/55 uppercase sm:px-9"
      >
        <span className="flex items-center gap-3">
          <span className="text-[#ff5a5c]">
            Fig. {String(figure).padStart(2, "0")}
          </span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" />
          <span className="hidden sm:inline">{title}</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-[#e32526] opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-[#e32526]" />
          </span>
          Interactive
        </span>
      </div>

      <div className="px-6 py-8 sm:px-9 sm:py-10 lg:py-12">{children}</div>

      <div
        aria-hidden="true"
        className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-3.5 font-mono text-[10px] tracking-[0.16em] text-white/40 uppercase sm:px-9"
      >
        <span className="flex items-center gap-3">
          <span className="flex h-2 w-24 border-x border-white/35">
            <span className="h-full w-1/2 bg-white/25" />
          </span>
          Schematic · not to scale
        </span>
        <span className="hidden sm:inline">Telecel Global</span>
      </div>
    </div>
  );
}

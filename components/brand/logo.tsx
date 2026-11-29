import Image from "next/image";

import { cn } from "@/lib/utils";

const HAS_BRAND_LOGO = process.env.NEXT_PUBLIC_HAS_BRAND_LOGO === "true";

/** Rendered heights in px; source artwork is 1003×274 (mark + wordmark). */
const HEIGHTS = { sm: 32, md: 42, lg: 56, header: 0 } as const;

/** Header lockup: large enough that "Global Services" stays legible
 * (≈11px cap height at 44px, ≈13px at 52px). */
const HEADER_CLASS = "h-11 min-[75rem]:h-[52px]";

type LogoProps = {
  className?: string;
  size?: keyof typeof HEIGHTS;
  /** "reversed" = single-colour white for dark surfaces (footer, CMS sidebar). */
  variant?: "color" | "reversed";
  priority?: boolean;
};

/**
 * Official Telecel Global Services lockup (mark + "telecel" + "Global Services").
 * Never retype the wordmark in a web font. When the confidential artwork is
 * not present locally (see public/brand/README.md) a neutral text label is
 * shown instead, clearly not an imitation of the logo.
 */
export function Logo({
  className,
  size = "md",
  variant = "color",
  priority,
}: LogoProps) {
  const height = HEIGHTS[size] || undefined;
  const sizeClass = size === "header" ? HEADER_CLASS : undefined;

  if (!HAS_BRAND_LOGO) {
    return (
      <span
        className={cn(
          "inline-flex items-center font-heading text-lg font-semibold tracking-tight",
          sizeClass,
          variant === "reversed" ? "text-white" : "text-ink",
          className,
        )}
        style={{ height }}
      >
        Telecel Global
      </span>
    );
  }

  return (
    <Image
      src={
        variant === "reversed"
          ? "/brand/telecel-wordmark-reversed.png"
          : "/brand/telecel-wordmark.png"
      }
      alt="Telecel Global Services"
      width={1003}
      height={274}
      priority={priority}
      unoptimized
      className={cn("w-auto max-w-none select-none", sizeClass, className)}
      style={{ height }}
    />
  );
}

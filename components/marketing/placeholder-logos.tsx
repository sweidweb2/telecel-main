import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * PLACEHOLDER partner logos: well-known brand marks used as dummy data for
 * layout and design review only. None of these are Telecel Global partners.
 * They must be swapped for cleared partner marks before the Partners section
 * ships (it stays gated behind `showHeld` until legal and commercial
 * clearance). Artwork is the official SVG of each brand, flattened to one ink
 * colour (white knockouts kept) and stored in public/partners/.
 */

type PartnerLogo = {
  name: string;
  /** File in public/partners/. */
  file: string;
  /** Intrinsic width / height of the artwork. */
  ratio: number;
  /** Optical correction on top of the ratio-based height. */
  scale?: number;
};

export const PLACEHOLDER_PARTNERS: readonly PartnerLogo[] = [
  { name: "Uber", file: "uber.svg", ratio: 2.881 },
  { name: "Google", file: "google.svg", ratio: 2.957 },
  { name: "Strava", file: "strava.svg", ratio: 4.747, scale: 0.85 },
  { name: "UNICEF", file: "unicef.svg", ratio: 4.156 },
  { name: "Papa John's", file: "papajohns.svg", ratio: 2.353, scale: 0.9 },
  { name: "Coca-Cola", file: "cocacola.svg", ratio: 3.188 },
  { name: "Telefónica", file: "telefonica.svg", ratio: 4.167, scale: 0.85 },
  { name: "BBC", file: "bbc.svg", ratio: 3.5, scale: 1.15 },
  { name: "Deutsche Telekom", file: "telekom.svg", ratio: 0.841, scale: 0.7 },
  { name: "Braze", file: "braze.svg", ratio: 2.168 },
  { name: "Bolt", file: "bolt.svg", ratio: 1.719, scale: 0.9 },
  { name: "Adobe", file: "adobe.svg", ratio: 3.795 },
  { name: "Santander", file: "santander.svg", ratio: 5.74 },
  { name: "Slack", file: "slack.svg", ratio: 3.921 },
  { name: "Meta", file: "meta.svg", ratio: 4.963 },
  { name: "e&", file: "eand.svg", ratio: 1.479, scale: 0.95 },
  { name: "Next", file: "next.svg", ratio: 4.15, scale: 0.85 },
  { name: "Orange", file: "orange.svg", ratio: 1, scale: 1.25 },
];

/** Base height (px) a square mark would get; wide marks shrink from it. */
const BASE = 42;
const MAX_WIDTH = 140;

/**
 * Optically balanced size: wider marks get shorter so every logo carries
 * roughly the same visual weight, capped so long wordmarks never crowd.
 */
function logoSize({ ratio, scale = 1 }: PartnerLogo) {
  let height = (BASE / Math.pow(ratio, 0.45)) * scale;
  height = Math.min(Math.max(height, 20), 60);
  let width = height * ratio;
  if (width > MAX_WIDTH) {
    width = MAX_WIDTH;
    height = width / ratio;
  }
  return { width: Math.round(width), height: Math.round(height) };
}

/** One monochrome partner mark, inverted on dark surfaces. */
export function PlaceholderLogo({
  className,
  ...logo
}: PartnerLogo & { className?: string }) {
  const { width, height } = logoSize(logo);
  return (
    <Image
      src={`/partners/${logo.file}`}
      alt={logo.name}
      width={width}
      height={height}
      unoptimized
      className={cn("max-w-full object-contain dark:invert", className)}
      style={{ width, height: "auto" }}
    />
  );
}

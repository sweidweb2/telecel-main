import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * Isometric application illustrations for each service pillar card.
 * Decorative; card copy carries meaning. Assets in /public/illustrations/pillars.
 */

type Slug =
  | "interactions-voice-messaging"
  | "network-enterprise-connectivity"
  | "cloud-data-centre"
  | "iot-digital-services"
  | "cybersecurity";

const ART: Record<Slug, string> = {
  "cloud-data-centre": "/illustrations/pillars/cloud-data-centre.png",
  cybersecurity: "/illustrations/pillars/cybersecurity.png",
  "iot-digital-services": "/illustrations/pillars/iot-digital-services.png",
  "network-enterprise-connectivity":
    "/illustrations/pillars/network-enterprise-connectivity.png",
  "interactions-voice-messaging":
    "/illustrations/pillars/interactions-voice-messaging.png",
};

export function LineGlyph({
  slug,
  className,
  hero = false,
  src,
}: {
  slug: Slug;
  hero?: boolean;
  src?: string;
  className?: string;
  /** Kept for call-site compatibility; unused with raster art. */
  signal?: string;
}) {
  return (
    <span aria-hidden="true" className={cn("relative block", className)}>
      <Image
        src={src ?? ART[slug]}
        alt=""
        fill
        preload={hero}
        sizes={
          hero
            ? "(max-width: 640px) 78vw, 420px"
            : "(max-width: 768px) 40vw, 224px"
        }
        className="object-contain object-center"
      />
    </span>
  );
}

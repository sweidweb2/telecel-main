import type {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  USE_CASE_PAGES,
} from "@/constants/marketing-pages";

type PillarSlug = (typeof SERVICE_PILLAR_PAGES)[number]["slug"];
type SolutionSlug = (typeof SOLUTION_PAGES)[number]["slug"];
type UseCaseSlug = (typeof USE_CASE_PAGES)[number]["slug"];

/** How a buyer or outcome page routes into services and the inquiry form. */
export type Journey = {
  /** Service pillars in priority order. */
  pillars: readonly PillarSlug[];
  ctaLabel: string;
  /** Related use cases (solutions) or audiences (use cases). */
  related: readonly string[];
};

/** Priority pillars follow the approved "priority routes" order. */
export const SOLUTION_JOURNEYS: Record<
  SolutionSlug,
  Journey & { related: readonly UseCaseSlug[] }
> = {
  "mobile-operators": {
    pillars: [
      "network-enterprise-connectivity",
      "interactions-voice-messaging",
      "iot-digital-services",
    ],
    ctaLabel: "Talk to Sales",
    related: [
      "grow-international-revenue",
      "secure-messaging-traffic",
      "launch-new-digital-services",
    ],
  },
  enterprises: {
    pillars: [
      "cloud-data-centre",
      "cybersecurity",
      "network-enterprise-connectivity",
      "interactions-voice-messaging",
    ],
    ctaLabel: "Talk to Sales",
    related: [
      "scale-across-markets",
      "modernize-customer-engagement",
      "build-resilient-infrastructure",
    ],
  },
  "governments-institutions": {
    pillars: [
      "network-enterprise-connectivity",
      "cloud-data-centre",
      "cybersecurity",
      "iot-digital-services",
    ],
    ctaLabel: "Talk to Sales",
    related: ["build-resilient-infrastructure", "scale-across-markets"],
  },
  "wholesale-aggregators": {
    pillars: [
      "network-enterprise-connectivity",
      "interactions-voice-messaging",
    ],
    ctaLabel: "Talk to Sales",
    related: ["grow-international-revenue", "secure-messaging-traffic"],
  },
};

export function contactHref(
  area?: PillarSlug,
  intent: "sales" | "demo" = "sales",
): string {
  const params = new URLSearchParams({ intent });
  if (area) params.set("area", area);
  return `/contact?${params}`;
}

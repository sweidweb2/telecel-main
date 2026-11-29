import {
  marketingChildPath,
  SERVICE_PILLAR_PAGES,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { PILLAR_SHORT, PLATFORM } from "@/constants/text-pack";

/**
 * Shared B2B offer catalog for the platform stack and services “What We Provide”
 * grid. Nav pillar landings (`SERVICE_PILLAR_PAGES`) keep RFQ titles separately.
 */

export type ServiceOfferIcon =
  "globe" | "message" | "cloud" | "chip" | "shield";

export type ServiceOfferIllustration =
  "wholesale" | "messaging" | "cloud" | "iot" | "cyber" | "analytics";

type PillarSlug = (typeof SERVICE_PILLAR_PAGES)[number]["slug"];

export type ServiceOffer = {
  key: string;
  title: string;
  tag: string;
  description: string;
  icon: ServiceOfferIcon;
  illustration: Exclude<ServiceOfferIllustration, "analytics">;
  pillarSlug: PillarSlug;
};

/** Pillar landing path under `/services`. */
export function pillarPath(slug: PillarSlug) {
  return marketingChildPath(ROUTES.services, slug);
}

/** Five layers shared by `/platform` and the services grid, in the approved
 * pillar order, with the approved platform-layer titles and customer value. */
export const SERVICE_OFFERS = [
  {
    key: "cloud-hosting",
    title: PLATFORM.layers["cloud-data-centre"].title,
    tag: PILLAR_SHORT["cloud-data-centre"],
    description: PLATFORM.layers["cloud-data-centre"].value,
    icon: "cloud",
    illustration: "cloud",
    pillarSlug: "cloud-data-centre",
  },
  {
    key: "cybersecurity",
    title: PLATFORM.layers.cybersecurity.title,
    tag: PILLAR_SHORT.cybersecurity,
    description: PLATFORM.layers.cybersecurity.value,
    icon: "shield",
    illustration: "cyber",
    pillarSlug: "cybersecurity",
  },
  {
    key: "iot-connectivity",
    title: PLATFORM.layers["iot-digital-services"].title,
    tag: PILLAR_SHORT["iot-digital-services"],
    description: PLATFORM.layers["iot-digital-services"].value,
    icon: "chip",
    illustration: "iot",
    pillarSlug: "iot-digital-services",
  },
  {
    key: "wholesale-connectivity",
    title: PLATFORM.layers["network-enterprise-connectivity"].title,
    tag: PILLAR_SHORT["network-enterprise-connectivity"],
    description: PLATFORM.layers["network-enterprise-connectivity"].value,
    icon: "globe",
    illustration: "wholesale",
    pillarSlug: "network-enterprise-connectivity",
  },
  {
    key: "enterprise-messaging",
    title: PLATFORM.layers["interactions-voice-messaging"].title,
    tag: PILLAR_SHORT["interactions-voice-messaging"],
    description: PLATFORM.layers["interactions-voice-messaging"].value,
    icon: "message",
    illustration: "messaging",
    pillarSlug: "interactions-voice-messaging",
  },
] as const satisfies readonly ServiceOffer[];

/** Sixth provide-grid card — not a platform layer plate. */
export const SERVICES_PROVIDE_EXTRA = {
  key: "analytics",
  title: "Voice & Digital Services",
  description:
    "International voice plus analytics that surface quality, usage and performance across every route.",
  illustration: "analytics" as const satisfies ServiceOfferIllustration,
  pillarSlug: "interactions-voice-messaging" as const satisfies PillarSlug,
};

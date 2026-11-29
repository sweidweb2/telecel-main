import { SERVICE_PILLAR_PAGES } from "@/constants/marketing-pages";
import {
  pillarPath,
  SERVICE_OFFERS,
  type ServiceOfferIcon,
} from "@/constants/service-offers";

/**
 * Five platform service layers — interactive stack on `/platform`.
 * Sourced from the shared `SERVICE_OFFERS` catalog; each layer links to the
 * closest service pillar landing under `/services`.
 */
export const PLATFORM_LAYERS = SERVICE_OFFERS.map((offer) => ({
  key: offer.key,
  title: offer.title,
  shortName: offer.tag,
  tag: offer.tag,
  description: offer.description,
  icon: offer.icon,
  href: pillarPath(offer.pillarSlug),
  serviceTitle:
    SERVICE_PILLAR_PAGES.find((page) => page.slug === offer.pillarSlug)
      ?.title ?? offer.title,
}));

export type PlatformLayer = (typeof PLATFORM_LAYERS)[number];
export type PlatformLayerIcon = ServiceOfferIcon;

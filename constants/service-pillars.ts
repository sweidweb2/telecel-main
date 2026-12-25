import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
} from "@/constants/marketing-pages";
import { PILLARS, SITEMAP_SERVICES, showHeld } from "@/constants/text-pack";

/**
 * Pillar content from the approved text pack (constants/text-pack.ts).
 * Sub-services keep their approved names and copy; held items are dropped
 * in production (see `showHeld`).
 */

type PillarSlug = (typeof SERVICE_PILLAR_PAGES)[number]["slug"];
type SolutionSlug = (typeof SOLUTION_PAGES)[number]["slug"];

export type SubService = { name: string; summary: string; hold?: string };

/** A sitemap sub-service with the detailed approved services under it. */
export type SubServiceGroup = {
  id: string;
  name: string;
  items: readonly SubService[];
};

export function serviceAnchor(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export type ServicePillar = {
  slug: PillarSlug;
  /** Short mono code used in compact indexes, e.g. NEC. */
  code: string;
  /** Approved page headline. */
  headline: string;
  /** Approved introduction. */
  intro: string;
  subServices: readonly SubService[];
  /** Sitemap sub-services (approved order) grouping the detail; empty
   * groups (all items held) are dropped. */
  groups: readonly SubServiceGroup[];
  /** Buyer pages this pillar is most relevant to. */
  buyers: readonly SolutionSlug[];
  /** Approved page call to action. */
  cta: { headline: string; body: string };
  ctaLabel: string;
};

const META: Record<
  PillarSlug,
  { code: string; buyers: readonly SolutionSlug[] }
> = {
  "cloud-data-centre": {
    code: "CDC",
    buyers: ["enterprises", "governments-institutions", "mobile-operators"],
  },
  cybersecurity: {
    code: "CYB",
    buyers: ["enterprises", "governments-institutions", "mobile-operators"],
  },
  "iot-digital-services": {
    code: "IDS",
    buyers: ["mobile-operators", "enterprises"],
  },
  "network-enterprise-connectivity": {
    code: "NEC",
    buyers: ["mobile-operators", "wholesale-aggregators", "enterprises"],
  },
  "interactions-voice-messaging": {
    code: "IVM",
    buyers: ["mobile-operators", "wholesale-aggregators", "enterprises"],
  },
};

export const SERVICE_PILLARS = Object.fromEntries(
  SERVICE_PILLAR_PAGES.map((page) => {
    const pack = PILLARS[page.slug];
    const subServices: SubService[] = pack.services
      .filter((service) => showHeld || !service.hold)
      .map((service) => ({
        name: service.name,
        summary: service.copy,
        hold: service.hold,
      }));
    const groups = SITEMAP_SERVICES[page.slug]
      .map((group) => ({
        id: serviceAnchor(group.name),
        name: group.name,
        items: group.services
          .map((name) => subServices.find((item) => item.name === name))
          .filter((item): item is SubService => Boolean(item)),
      }))
      .filter((group) => group.items.length > 0);
    const pillar: ServicePillar = {
      slug: page.slug,
      ...META[page.slug],
      headline: pack.headline,
      intro: pack.intro,
      subServices,
      groups,
      cta: pack.cta,
      ctaLabel: "Talk to Sales",
    };
    return [page.slug, pillar];
  }),
) as Record<PillarSlug, ServicePillar>;

export function getServicePillar(slug: string): ServicePillar | undefined {
  return Object.hasOwn(SERVICE_PILLARS, slug)
    ? SERVICE_PILLARS[slug as PillarSlug]
    : undefined;
}

/** Contact link that carries the pillar through to the inquiry form. */
export function pillarContactHref(slug: string): string {
  return `/contact?${new URLSearchParams({ intent: "sales", area: slug })}`;
}

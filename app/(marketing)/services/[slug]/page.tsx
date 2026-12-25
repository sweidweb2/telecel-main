import { getPageContent } from "@/data/page-content";
import { PILLARS } from "@/constants/text-pack";
import { notFound } from "next/navigation";

import { blueprintSlugMetadata } from "@/components/marketing/blueprint-slug-route";
import { ServicePillarPage } from "@/components/marketing/service-pillar-page";
import {
  SERVICE_PILLAR_BLUEPRINTS,
  blueprintStaticParams,
  getBlueprintByPath,
} from "@/constants/page-blueprints";
import { marketingChildPath } from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { getServicePillar } from "@/constants/service-pillars";

/** Fixed pillar set ??? unknown slugs 404 without an on-demand render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return blueprintStaticParams(SERVICE_PILLAR_BLUEPRINTS, ROUTES.services);
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  return blueprintSlugMetadata(ROUTES.services, slug);
}

export default async function ServicePillarRoute({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const pillar = getServicePillar(slug);
  const config = getBlueprintByPath(marketingChildPath(ROUTES.services, slug));
  if (!pillar || !config) notFound();
  const copy = (await getPageContent("services"))[pillar.slug];
  const source = PILLARS[pillar.slug].services;
  const groups = pillar.groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      summary:
        copy.descriptions[
          source.findIndex((entry) => entry.name === item.name)
        ] ?? item.summary,
    })),
  }));
  return (
    <ServicePillarPage
      pillar={{
        ...pillar,
        headline: copy.headline,
        intro: copy.intro,
        cta: copy.cta,
        groups,
      }}
      title={config.title}
      description={config.description}
    />
  );
}

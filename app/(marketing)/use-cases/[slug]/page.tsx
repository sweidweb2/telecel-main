import { notFound } from "next/navigation";

import { blueprintSlugMetadata } from "@/components/marketing/blueprint-slug-route";
import { JourneyPage } from "@/components/marketing/journey-page";
import { USE_CASE_LINE } from "@/constants/hero-lines";
import {
  WiringObject,
  type UseCaseSlug,
} from "@/components/marketing/objects/wiring-object";
import { USE_CASE_JOURNEYS } from "@/constants/journeys";
import {
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import {
  USE_CASE_BLUEPRINTS,
  blueprintStaticParams,
  getBlueprintByPath,
} from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { HOME, USE_CASES, showHeld } from "@/constants/text-pack";

export const dynamicParams = false;

export function generateStaticParams() {
  return blueprintStaticParams(USE_CASE_BLUEPRINTS, ROUTES.useCases);
}

export async function generateMetadata({
  params,
}: PageProps<"/use-cases/[slug]">) {
  const { slug } = await params;
  return blueprintSlugMetadata(ROUTES.useCases, slug);
}

export default async function Page({ params }: PageProps<"/use-cases/[slug]">) {
  const { slug } = await params;
  const config = getBlueprintByPath(marketingChildPath(ROUTES.useCases, slug));
  const journey = Object.hasOwn(USE_CASE_JOURNEYS, slug)
    ? USE_CASE_JOURNEYS[slug as keyof typeof USE_CASE_JOURNEYS]
    : undefined;
  if (!config || !journey) notFound();
  const pack = USE_CASES[slug as keyof typeof USE_CASES];
  const related = journey.related.map((relatedSlug) => ({
    href: marketingChildPath(ROUTES.solutions, relatedSlug),
    title:
      SOLUTION_PAGES.find((page) => page.slug === relatedSlug)?.title ??
      relatedSlug,
  }));
  return (
    <JourneyPage
      hub={{ href: ROUTES.useCases, label: "Use Cases" }}
      title={config.title}
      heroLine={USE_CASE_LINE[slug as keyof typeof USE_CASE_LINE]}
      description={config.description}
      intro={pack.summary}
      routes={pack.services}
      routesLabel="Relevant services"
      close={{ title: HOME.final.headline, body: HOME.final.body }}
      journey={journey}
      related={related}
      relatedLabel="Solutions"
      showDemo={true}
      signature={
        showHeld ? <WiringObject useCase={slug as UseCaseSlug} /> : undefined
      }
    />
  );
}

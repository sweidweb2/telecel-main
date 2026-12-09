import { notFound } from "next/navigation";

import { blueprintSlugMetadata } from "@/components/marketing/blueprint-slug-route";
import { Switchboard } from "@/components/marketing/home/switchboard";
import { JourneyPage } from "@/components/marketing/journey-page";
import { SOLUTION_LINE } from "@/constants/hero-lines";
import { SOLUTION_JOURNEYS } from "@/constants/journeys";
import { HOME, SOLUTIONS, SOLUTIONS_CTA } from "@/constants/text-pack";
import {
  USE_CASE_PAGES,
  marketingChildPath,
  marketingSectionPath,
} from "@/constants/marketing-pages";
import {
  SOLUTION_BLUEPRINTS,
  blueprintStaticParams,
  getBlueprintByPath,
} from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return blueprintStaticParams(SOLUTION_BLUEPRINTS, ROUTES.solutions);
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  return blueprintSlugMetadata(ROUTES.solutions, slug);
}

export default async function Page({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const config = getBlueprintByPath(marketingChildPath(ROUTES.solutions, slug));
  const journey = Object.hasOwn(SOLUTION_JOURNEYS, slug)
    ? SOLUTION_JOURNEYS[slug as keyof typeof SOLUTION_JOURNEYS]
    : undefined;
  if (!config || !journey) notFound();
  const pack = SOLUTIONS[slug as keyof typeof SOLUTIONS];
  const related = journey.related.map((relatedSlug) => ({
    href: marketingSectionPath(ROUTES.useCases, relatedSlug),
    title:
      USE_CASE_PAGES.find((page) => page.slug === relatedSlug)?.title ??
      relatedSlug,
  }));
  return (
    <JourneyPage
      hub={{ href: ROUTES.solutions, label: "Solutions" }}
      title={config.title}
      heroLine={SOLUTION_LINE[slug as keyof typeof SOLUTION_LINE]}
      signature={
        <Switchboard initialBuyer={slug as keyof typeof SOLUTION_LINE} />
      }
      description={config.description}
      intro={pack.intro}
      routes={pack.routes}
      routesLabel="Priority routes"
      close={{ title: HOME.final.headline, body: SOLUTIONS_CTA }}
      journey={journey}
      related={related}
      relatedLabel="Use Cases"
      showDemo={false}
    />
  );
}

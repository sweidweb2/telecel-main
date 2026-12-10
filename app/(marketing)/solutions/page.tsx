import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { ConnectedCta } from "@/components/marketing/solutions/connected-cta";
import { CoverageMatrix } from "@/components/marketing/solutions/coverage-matrix";
import { SolutionsHubHero } from "@/components/marketing/solutions/solutions-hub-hero";
import { SOLUTIONS_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { HOME, SOLUTIONS_CTA } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(SOLUTIONS_HUB_BLUEPRINT);

/**
 * Solutions hub: headline with the four audiences as an index, the
 * priority-routes matrix, then the customer-page CTA. Bands alternate
 * surface / white like the other finished pages.
 */
export default function Page() {
  return (
    <main className="text-ink">
      <SolutionsHubHero matrixId="priority-routes" className="bg-surface" />
      <CoverageMatrix className="bg-background" />
      <ConnectedCta title={HOME.final.headline} body={SOLUTIONS_CTA} />
    </main>
  );
}

import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { HomePage } from "@/components/marketing/home-page";
import { HOME_BLUEPRINT } from "@/constants/page-blueprints";
import { getAllInsights } from "@/data/insights";
import { getHomeContent } from "@/data/page-content";

export const metadata = marketingPageMetadata(HOME_BLUEPRINT);

/** Cards in the homepage insights section. */
const HOME_INSIGHTS = 3;

export default async function Page() {
  // The insights section is optional: a CMS outage must not take down home.
  const [home, insights] = await Promise.all([
    getHomeContent(),
    getAllInsights().catch(() => []),
  ]);
  return <HomePage home={home} insights={insights.slice(0, HOME_INSIGHTS)} />;
}

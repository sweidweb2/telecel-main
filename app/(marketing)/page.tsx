import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { HomePage } from "@/components/marketing/home-page";
import { HOME_BLUEPRINT } from "@/constants/page-blueprints";
import { getHomeContent } from "@/data/page-content";

export const metadata = marketingPageMetadata(HOME_BLUEPRINT);

export default async function Page() {
  return <HomePage home={await getHomeContent()} />;
}

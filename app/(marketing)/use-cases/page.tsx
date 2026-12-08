import { BauhausUseCases } from "@/components/marketing/bauhaus-use-cases";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import {
  USE_CASE_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { USE_CASES_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { ROUTES } from "@/constants/routes";
import { USE_CASES } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(USE_CASES_HUB_BLUEPRINT);

const items = USE_CASE_PAGES.map((page) => ({
  href: marketingChildPath(ROUTES.useCases, page.slug),
  title: page.title,
  summary: USE_CASES[page.slug].summary,
}));

export default function Page() {
  return (
    <BauhausUseCases
      eyebrow={USE_CASES_HUB_BLUEPRINT.eyebrow ?? ""}
      title={USE_CASES_HUB_BLUEPRINT.title}
      items={items}
    />
  );
}

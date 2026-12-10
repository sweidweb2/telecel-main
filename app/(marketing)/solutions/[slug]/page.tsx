import { notFound } from "next/navigation";

import { blueprintSlugMetadata } from "@/components/marketing/blueprint-slug-route";
import { SolutionDetail } from "@/components/marketing/solutions/solution-detail";
import { SOLUTION_PAGES } from "@/constants/marketing-pages";
import {
  SOLUTION_BLUEPRINTS,
  blueprintStaticParams,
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
  const page = SOLUTION_PAGES.find((p) => p.slug === slug);
  if (!page) notFound();
  return <SolutionDetail slug={page.slug} />;
}

import { SOLUTIONS } from "@/constants/text-pack";
import type { SOLUTION_PAGES } from "@/constants/marketing-pages";

/** Approved hero headlines for buyer pages. */
export const SOLUTION_LINE = Object.fromEntries(
  Object.entries(SOLUTIONS).map(([slug, page]) => [slug, page.headline]),
) as Record<(typeof SOLUTION_PAGES)[number]["slug"], string>;

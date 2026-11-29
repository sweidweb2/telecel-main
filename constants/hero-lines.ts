import { SOLUTIONS, USE_CASES } from "@/constants/text-pack";
import type {
  SOLUTION_PAGES,
  USE_CASE_PAGES,
} from "@/constants/marketing-pages";

/** Approved hero headlines for buyer and use-case pages. */
export const SOLUTION_LINE = Object.fromEntries(
  Object.entries(SOLUTIONS).map(([slug, page]) => [slug, page.headline]),
) as Record<(typeof SOLUTION_PAGES)[number]["slug"], string>;

export const USE_CASE_LINE = Object.fromEntries(
  Object.entries(USE_CASES).map(([slug, page]) => [slug, page.headline]),
) as Record<(typeof USE_CASE_PAGES)[number]["slug"], string>;

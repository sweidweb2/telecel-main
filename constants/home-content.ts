import {
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { HOME } from "@/constants/text-pack";

/** Home hero copy (approved text pack). */
export const HOME_HERO = {
  eyebrow: HOME.hero.eyebrow,
  title: HOME.hero.headline,
  body: HOME.hero.subline,
} as const;

/** Buyer pathways on the homepage, with approved copy and CTAs. */
export const BUYER_ROUTES = SOLUTION_PAGES.map((page) => ({
  href: marketingChildPath(ROUTES.solutions, page.slug),
  title: page.title,
  summary: HOME.solutions.items[page.slug].copy,
  cta: HOME.solutions.items[page.slug].cta,
}));

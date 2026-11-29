import {
  CASE_STUDIES_PAGE,
  LEADERSHIP_PAGE,
  LEGAL_PAGES,
  PLATFORM_PAGE,
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  USE_CASE_PAGES,
  WHY_TELECEL_PAGE,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import {
  HOME,
  PILLARS,
  PLATFORM,
  SOLUTIONS,
  USE_CASES,
  WHY,
} from "@/constants/text-pack";
import type {
  BlueprintSectionConfig,
  PageBlueprintConfig,
} from "@/types/marketing-blueprint";

export type { BlueprintSectionConfig, PageBlueprintConfig };

/** Meta + header copy for `/` — body is composed in the home route. */
export const HOME_BLUEPRINT: PageBlueprintConfig = {
  path: "/",
  eyebrow: HOME.hero.eyebrow,
  title: HOME.hero.headline,
  description: HOME.hero.subline,
  metaTitle: HOME.seo.metaTitle,
  metaDescription: HOME.seo.metaDescription,
};

/** Meta + header copy for `/platform` — body is composed in the route. */
export const PLATFORM_BLUEPRINT: PageBlueprintConfig = {
  path: PLATFORM_PAGE.path,
  eyebrow: "Platform",
  title: PLATFORM_PAGE.title,
  description: PLATFORM.headline,
  metaTitle: "One Global B2B Platform | Telecel Global",
  metaDescription:
    "Bring international connectivity, digital infrastructure, customer engagement and value-added services together through one managed relationship.",
};

/** Meta for `/services` — body is composed in the route. */
export const SERVICES_HUB_BLUEPRINT: PageBlueprintConfig = {
  path: ROUTES.services,
  eyebrow: "Services",
  title: HOME.pillars.title,
  description: HOME.hero.serviceLine,
  metaTitle: "Services | Telecel Global",
  metaDescription: HOME.seo.metaDescription,
};

const SERVICE_PILLAR_SECTIONS: readonly BlueprintSectionConfig[] = [
  {
    id: "hero",
    title: "Hero",
    note: "Approved pillar headline and positioning.",
  },
  { id: "intro", title: "Introduction", note: "Page-level service narrative." },
  {
    id: "sub-services",
    title: "Sub-services",
    note: "Cards, accordions or anchored modules — wording locked from the text pack.",
  },
  { id: "cta", title: "Page CTA", note: "Talk to Sales / specialist routing." },
];

const SERVICE_PILLAR_COPY = Object.fromEntries(
  Object.entries(PILLARS).map(([slug, pack]) => [
    slug,
    { description: pack.headline, ...pack.seo },
  ]),
) as Record<
  (typeof SERVICE_PILLAR_PAGES)[number]["slug"],
  { description: string; metaTitle: string; metaDescription: string }
>;

export const SERVICE_PILLAR_BLUEPRINTS: readonly PageBlueprintConfig[] =
  SERVICE_PILLAR_PAGES.map((page) => ({
    path: marketingChildPath(ROUTES.services, page.slug),
    eyebrow: "Services",
    title: page.title,
    ...SERVICE_PILLAR_COPY[page.slug],
    sections: SERVICE_PILLAR_SECTIONS,
  }));

export const SOLUTIONS_HUB_BLUEPRINT: PageBlueprintConfig = {
  path: ROUTES.solutions,
  eyebrow: "Solutions",
  title: HOME.solutions.title,
  description: undefined,
  metaTitle: "Solutions | Telecel Global",
  metaDescription: HOME.solutions.title,
  sections: [
    {
      id: "audiences",
      title: "Audience index",
      note: "Four buyer pathways into dedicated solution pages.",
    },
    {
      id: "cta",
      title: "Talk to Sales",
      note: "Connect the outcome to the right team.",
    },
  ],
};

const SOLUTION_SECTIONS: readonly BlueprintSectionConfig[] = [
  { id: "hero", title: "Hero", note: "Audience-specific headline." },
  { id: "intro", title: "Introduction", note: "Approved journey narrative." },
  {
    id: "priority-routes",
    title: "Priority service routes",
    note: "Links into the relevant service pillars and products.",
  },
  { id: "cta", title: "Page CTA", note: "Tell us the outcome you need." },
];

export const SOLUTION_BLUEPRINTS: readonly PageBlueprintConfig[] =
  SOLUTION_PAGES.map((page) => ({
    path: marketingChildPath(ROUTES.solutions, page.slug),
    eyebrow: "Solutions",
    title: page.title,
    description: SOLUTIONS[page.slug].headline,
    metaTitle: `${page.title} | Telecel Global`,
    metaDescription: SOLUTIONS[page.slug].intro,
    sections: SOLUTION_SECTIONS,
  }));

export const USE_CASES_HUB_BLUEPRINT: PageBlueprintConfig = {
  path: ROUTES.useCases,
  eyebrow: "Use Cases",
  title: HOME.outcomes.title,
  description: undefined,
  metaTitle: "Use Cases | Telecel Global",
  metaDescription: HOME.outcomes.title,
  sections: [
    {
      id: "index",
      title: "Use case index",
      note: "Six outcome destinations from the approved sitemap.",
    },
    {
      id: "cta",
      title: "Talk to Sales",
      note: "Route from outcome to specialist.",
    },
  ],
};

const USE_CASE_SECTIONS: readonly BlueprintSectionConfig[] = [
  { id: "hero", title: "Hero", note: "Outcome headline from the text pack." },
  { id: "summary", title: "Summary", note: "Approved use-case narrative." },
  {
    id: "relevant-services",
    title: "Relevant services",
    note: "Named service links — no catalogue dump.",
  },
  {
    id: "cta",
    title: "Page CTA",
    note: "Continue to Talk to Sales or Request a Demo.",
  },
];

export const USE_CASE_BLUEPRINTS: readonly PageBlueprintConfig[] =
  USE_CASE_PAGES.map((page) => ({
    path: marketingChildPath(ROUTES.useCases, page.slug),
    eyebrow: "Use Cases",
    title: page.title,
    description: USE_CASES[page.slug].headline,
    metaTitle: `${page.title} | Telecel Global`,
    metaDescription: USE_CASES[page.slug].summary,
    sections: USE_CASE_SECTIONS,
  }));

export const WHY_TELECEL_BLUEPRINT: PageBlueprintConfig = {
  path: WHY_TELECEL_PAGE.path,
  eyebrow: WHY_TELECEL_PAGE.title,
  title: WHY.hero,
  description: WHY.intro,
  metaTitle: "Why Telecel Global | Telecel Global",
  metaDescription: WHY.intro,
  sections: [
    {
      id: "approach",
      title: "Our Approach",
      note: "Differentiation narrative from the text pack.",
    },
    {
      id: "global-reach",
      title: "Global Reach",
      note: "International scope without unsupported scale claims.",
    },
    {
      id: "partners",
      title: "Partners & Ecosystem",
      note: "Clearance-gated — no logos or partner marks until approved.",
    },
    { id: "cta", title: "Talk to Sales", note: "Confidence → conversion." },
  ],
};

export const LEADERSHIP_BLUEPRINT: PageBlueprintConfig = {
  path: LEADERSHIP_PAGE.path,
  eyebrow: WHY_TELECEL_PAGE.title,
  title: LEADERSHIP_PAGE.title,
  description: WHY.leadership.headline,
  metaTitle: "Leadership | Telecel Global",
  metaDescription: WHY.leadership.intro,
  sections: [
    {
      id: "leaders",
      title: "Leadership profiles",
      note: "Bios and representation supplied through the leadership workstream.",
    },
  ],
};

export const CASE_STUDIES_BLUEPRINT: PageBlueprintConfig = {
  path: CASE_STUDIES_PAGE.path,
  eyebrow: "Insights",
  title: CASE_STUDIES_PAGE.title,
  description: "Customer outcomes and delivery stories from Telecel Global.",
  metaTitle: "Case Studies | Telecel Global",
  metaDescription:
    "Customer outcomes and delivery stories from Telecel Global.",
  sections: [
    {
      id: "list",
      title: "Case study list",
      note: "Do not invent cases. Keep empty until approved content exists.",
    },
  ],
};

const LEGAL_COPY = {
  [ROUTES.privacy]: {
    metaTitle: "Privacy Policy | Telecel Global",
    metaDescription: "Privacy Policy for Telecel Global.",
  },
  [ROUTES.terms]: {
    metaTitle: "Terms of Use | Telecel Global",
    metaDescription: "Terms of Use for Telecel Global.",
  },
} as const;

const LEGAL_SECTION: readonly BlueprintSectionConfig[] = [
  { id: "content", title: "Policy content", note: "Legal copy pending." },
];

function legalBlueprint(
  path: (typeof LEGAL_PAGES)[number]["path"],
): PageBlueprintConfig {
  const page = LEGAL_PAGES.find((entry) => entry.path === path);
  if (!page) {
    throw new Error(`Missing legal page for path: ${path}`);
  }
  return {
    path: page.path,
    eyebrow: "Legal",
    title: page.title,
    ...LEGAL_COPY[page.path],
    sections: LEGAL_SECTION,
  };
}

export const PRIVACY_BLUEPRINT = legalBlueprint(ROUTES.privacy);
export const TERMS_BLUEPRINT = legalBlueprint(ROUTES.terms);

export const LEGAL_BLUEPRINTS: readonly PageBlueprintConfig[] = [
  PRIVACY_BLUEPRINT,
  TERMS_BLUEPRINT,
];

/**
 * Registry for wireframe pages and hub meta.
 * Contact and insights stay out — they own custom page implementations.
 */
export const ALL_PAGE_BLUEPRINTS: readonly PageBlueprintConfig[] = [
  HOME_BLUEPRINT,
  PLATFORM_BLUEPRINT,
  SERVICES_HUB_BLUEPRINT,
  ...SERVICE_PILLAR_BLUEPRINTS,
  SOLUTIONS_HUB_BLUEPRINT,
  ...SOLUTION_BLUEPRINTS,
  USE_CASES_HUB_BLUEPRINT,
  ...USE_CASE_BLUEPRINTS,
  WHY_TELECEL_BLUEPRINT,
  LEADERSHIP_BLUEPRINT,
  CASE_STUDIES_BLUEPRINT,
  ...LEGAL_BLUEPRINTS,
];

const BLUEPRINT_BY_PATH = new Map(
  ALL_PAGE_BLUEPRINTS.map((blueprint) => [blueprint.path, blueprint]),
);

/** Lookup a blueprint by its canonical path (e.g. `/services/cybersecurity`). */
export function getBlueprintByPath(
  path: string,
): PageBlueprintConfig | undefined {
  return BLUEPRINT_BY_PATH.get(path);
}

/** Slug segment from a blueprint path under a hub (`/services/foo` → `foo`). */
export function blueprintSlug(path: string, hubPath: string): string {
  const prefix = `${hubPath}/`;
  if (!path.startsWith(prefix)) {
    throw new Error(`Path ${path} is not under hub ${hubPath}`);
  }
  return path.slice(prefix.length);
}

/** `generateStaticParams` entries for a family of hub child blueprints. */
export function blueprintStaticParams(
  blueprints: readonly PageBlueprintConfig[],
  hubPath: string,
): { slug: string }[] {
  return blueprints.map((blueprint) => ({
    slug: blueprintSlug(blueprint.path, hubPath),
  }));
}

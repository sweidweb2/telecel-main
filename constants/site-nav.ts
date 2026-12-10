import {
  CASE_STUDIES_PAGE,
  INSIGHTS_PAGE,
  LEADERSHIP_PAGE,
  LEGAL_PAGES,
  PLATFORM_PAGE,
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  USE_CASE_PAGES,
  WHY_TELECEL_PAGE,
  marketingChildPath,
  marketingSectionPath,
  type MarketingChildPage,
  type MarketingPathPage,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { CONTACT, showHeld } from "@/constants/text-pack";

/**
 * Public sitemap from the approved TGS text pack & developer brief.
 * Navbar, footer and sitemap.xml read from here. `live: true` includes the
 * URL in sitemap.xml (anchors are never listed). Only mark pages live when
 * they have real indexable content — wireframes and stub legal copy stay off.
 *
 * Imports only the slim `marketing-pages` catalog — never `page-blueprints` —
 * so client chrome does not ship blueprint meta/section notes.
 */
export type SiteNavLink = {
  label: string;
  href: string;
  live?: boolean;
};

export type SiteNavSection = SiteNavLink & {
  children?: readonly SiteNavLink[];
};

function navLinksFromChildren(
  hubPath: string,
  pages: readonly MarketingChildPage[],
  live = false,
): SiteNavLink[] {
  return pages.map((page) => ({
    label: page.title,
    href: marketingChildPath(hubPath, page.slug),
    ...(live ? { live: true as const } : {}),
  }));
}

function navLinksFromPaths(
  pages: readonly MarketingPathPage[],
  live = false,
): SiteNavLink[] {
  return pages.map((page) => ({
    label: page.title,
    href: page.path,
    ...(live ? { live: true as const } : {}),
  }));
}

/**
 * Approved top navigation (brief §02): Platform | Services | Solutions |
 * Use Cases | Why Telecel Global | Insights | Contact. Home is reached
 * through the logo.
 */
export const SITE_NAV: readonly SiteNavSection[] = [
  {
    label: "Platform",
    href: PLATFORM_PAGE.path,
    live: true,
    children: [
      {
        label: PLATFORM_PAGE.title,
        href: PLATFORM_PAGE.path,
        live: true,
      },
      {
        label: "How We Work",
        href: `${PLATFORM_PAGE.path}#how-we-work`,
      },
    ],
  },
  {
    label: "Services",
    href: ROUTES.services,
    live: true,
    children: navLinksFromChildren(ROUTES.services, SERVICE_PILLAR_PAGES, true),
  },
  {
    label: "Solutions",
    href: ROUTES.solutions,
    live: true,
    children: navLinksFromChildren(ROUTES.solutions, SOLUTION_PAGES, true),
  },
  {
    label: "Use Cases",
    href: ROUTES.useCases,
    live: true,
    // One page now: each use case is a section (anchor) on the hub.
    children: USE_CASE_PAGES.map((page) => ({
      label: page.title,
      href: marketingSectionPath(ROUTES.useCases, page.slug),
      live: true as const,
    })),
  },
  {
    label: WHY_TELECEL_PAGE.title,
    href: WHY_TELECEL_PAGE.path,
    live: true,
    children: [
      {
        label: "Our Approach",
        href: `${WHY_TELECEL_PAGE.path}#approach`,
      },
      {
        label: LEADERSHIP_PAGE.title,
        href: LEADERSHIP_PAGE.path,
      },
      {
        label: "Global Reach",
        href: `${WHY_TELECEL_PAGE.path}#global-reach`,
      },
      // Partners & Ecosystem: subject to clearance (shown in dev/staging only).
      ...(showHeld
        ? [
            {
              label: "Partners & Ecosystem",
              href: `${WHY_TELECEL_PAGE.path}#partners`,
            },
          ]
        : []),
    ],
  },
  {
    label: "Insights",
    href: INSIGHTS_PAGE.path,
    live: true,
    children: [
      { label: "News", href: INSIGHTS_PAGE.path, live: true },
      // Case Studies: "when approved" (shown in dev/staging only, never indexed).
      ...(showHeld
        ? [{ label: CASE_STUDIES_PAGE.title, href: CASE_STUDIES_PAGE.path }]
        : []),
    ],
  },
  {
    label: "Contact",
    href: ROUTES.contact,
    live: true,
  },
];

/** Primary conversion CTAs — shown in the header and footer. */
export const SITE_CTAS = {
  talkToSales: {
    label: CONTACT.cta,
    href: `${ROUTES.contact}?intent=sales`,
  },
  requestDemo: {
    label: CONTACT.secondaryCta,
    href: `${ROUTES.contact}?intent=demo`,
  },
} as const;

/** Legal stubs until approved copy ships — linked in footer, not in sitemap. */
export const SITE_LEGAL_LINKS: readonly SiteNavLink[] =
  navLinksFromPaths(LEGAL_PAGES);

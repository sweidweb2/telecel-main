/**
 * Permanent redirects from the previous site's URLs (developer brief §05:
 * "redirects for changed URLs"). Add one row per retired URL once the old
 * site's URL list is supplied; next.config.ts serves them as 308s.
 *
 * Example: { source: "/our-services/sms", destination: "/services/interactions-voice-messaging" }
 */
export type SiteRedirect = { source: string; destination: string };

export const LEGACY_REDIRECTS: readonly SiteRedirect[] = [
  // Use cases became sections of one page; old detail URLs scroll to theirs.
  // Literal paths: next.config.ts loads this file without the "@/" alias.
  {
    source: "/use-cases/grow-international-revenue",
    destination: "/use-cases#grow-international-revenue",
  },
  {
    source: "/use-cases/modernize-customer-engagement",
    destination: "/use-cases#modernize-customer-engagement",
  },
  {
    source: "/use-cases/secure-messaging-traffic",
    destination: "/use-cases#secure-messaging-traffic",
  },
  {
    source: "/use-cases/scale-across-markets",
    destination: "/use-cases#scale-across-markets",
  },
  {
    source: "/use-cases/build-resilient-infrastructure",
    destination: "/use-cases#build-resilient-infrastructure",
  },
  {
    source: "/use-cases/launch-new-digital-services",
    destination: "/use-cases#launch-new-digital-services",
  },
];

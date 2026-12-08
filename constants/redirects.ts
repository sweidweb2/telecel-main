/**
 * Permanent redirects from the previous site's URLs (developer brief §05:
 * "redirects for changed URLs"). Add one row per retired URL once the old
 * site's URL list is supplied; next.config.ts serves them as 308s.
 *
 * Example: { source: "/our-services/sms", destination: "/services/interactions-voice-messaging" }
 */
export type SiteRedirect = { source: string; destination: string };

export const LEGACY_REDIRECTS: readonly SiteRedirect[] = [];

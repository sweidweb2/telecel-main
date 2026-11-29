import { HOME } from "@/constants/text-pack";

const LOCAL_SITE_URL = "http://localhost:3000";

export const SITE_NAME = "Telecel Global";

/** Approved homepage SEO fields (text pack). */
export const SITE_TITLE = HOME.seo.metaTitle;
export const SITE_TAGLINE = HOME.seo.metaDescription;

/**
 * Staging/UAT must not be indexed: set NEXT_PUBLIC_ALLOW_INDEXING=false there.
 * Vercel preview deployments are never indexed.
 */
export function indexingAllowed(): boolean {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false") return false;
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
    return false;
  return true;
}
export const DEFAULT_OG_IMAGE = "/opengraph-image.png";

export function siteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  try {
    return new URL(configured || LOCAL_SITE_URL);
  } catch {
    return new URL(LOCAL_SITE_URL);
  }
}

export function absoluteUrl(path: string = "/"): string {
  return new URL(path, siteUrl()).toString();
}

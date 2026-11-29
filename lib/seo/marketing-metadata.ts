import type { Metadata } from "next";

import {
  absoluteUrl,
  DEFAULT_OG_IMAGE,
  indexingAllowed,
  SITE_NAME,
} from "@/lib/seo/site";

type BuildMarketingMetadataInput = {
  /** Site path, e.g. `/services/cybersecurity` or `/`. */
  path: string;
  title: string;
  description: string;
  /** Absolute or root-relative image URL for OG/Twitter. */
  image?: string;
  ogType?: "website" | "article";
  /** Set when the CMS marks a page noindex. */
  noIndex?: boolean;
};

/** Canonical, Open Graph and Twitter metadata for a public page. */
export function buildMarketingMetadata({
  path,
  title,
  description,
  image,
  ogType = "website",
  noIndex = false,
}: BuildMarketingMetadataInput): Metadata {
  const imageUrl = image?.trim() || DEFAULT_OG_IMAGE;
  // Approved meta titles already carry "| Telecel Global"; never template twice.
  const fullTitle = title.includes(SITE_NAME)
    ? title
    : `${title} | ${SITE_NAME}`;
  const url = absoluteUrl(path);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots:
      noIndex || !indexingAllowed()
        ? { index: false, follow: indexingAllowed() }
        : undefined,
    openGraph: {
      type: ogType,
      siteName: SITE_NAME,
      locale: "en_GB",
      url,
      title: fullTitle,
      description,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

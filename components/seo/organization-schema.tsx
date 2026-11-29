import { WHY } from "@/constants/text-pack";
import { absoluteUrl, SITE_NAME } from "@/lib/seo/site";

/**
 * Organization + WebSite structured data (brief §05 "schema where
 * appropriate"). Uses the approved About text only; no invented contact
 * points, addresses or social profiles.
 */
export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": absoluteUrl("/#organization"),
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/icon.png"),
        description: WHY.about,
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: SITE_NAME,
        url: absoluteUrl("/"),
        publisher: { "@id": absoluteUrl("/#organization") },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      // JSON from constants only; escape "<" so it can never close the tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\u003c"),
      }}
    />
  );
}

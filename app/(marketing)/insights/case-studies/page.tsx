import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
import { MarketingPageHeader } from "@/components/marketing/page-blueprint";
import { TalkToSalesSection } from "@/components/marketing/talk-to-sales-section";
import { CASE_STUDIES_PAGE } from "@/constants/marketing-pages";
import { showHeld } from "@/constants/text-pack";
import { buildMarketingMetadata } from "@/lib/seo/marketing-metadata";

export const metadata = buildMarketingMetadata({
  path: CASE_STUDIES_PAGE.path,
  title: CASE_STUDIES_PAGE.title,
  description: CASE_STUDIES_PAGE.title,
  noIndex: true,
});

/**
 * Case Studies: "when approved" (text pack §7, brief §03). The template slot
 * renders in dev/staging only; production returns 404 until a case study is
 * approved. Never invent cases.
 */
export default function Page() {
  if (!showHeld) notFound();

  return (
    <main>
      {/* White placeholder hero until Case Studies has designed night treatment. */}
      <MarketingPageHeader
        eyebrow="Insights"
        title={CASE_STUDIES_PAGE.title}
        description="Pending approval"
      />
      <section aria-label={CASE_STUDIES_PAGE.title}>
        <Container className="py-16 lg:py-24">
          {/* Template slot: one card per approved case study. */}
          <ul className="grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((slot) => (
              <li
                key={slot}
                aria-hidden="true"
                className="aspect-[4/3] rounded-[22px] border border-dashed"
              />
            ))}
          </ul>
        </Container>
      </section>
      <TalkToSalesSection />
    </main>
  );
}

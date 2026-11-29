import { notFound } from "next/navigation";

import { Container } from "@/components/layout/container";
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
      <header className="night-hero on-night bg-[var(--night)] text-white">
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
            Insights
          </p>
          <h1 className="mt-6 font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em]">
            {CASE_STUDIES_PAGE.title}
          </h1>
          <span className="mt-6 inline-flex rounded-full border border-white/30 px-3 py-1 font-mono text-[0.6875rem] tracking-[0.12em] uppercase">
            Pending approval
          </span>
        </Container>
      </header>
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

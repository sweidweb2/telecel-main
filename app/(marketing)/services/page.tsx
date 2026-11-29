import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { PillarCards } from "@/components/marketing/pillar-cards";
import { TalkToSalesSection } from "@/components/marketing/talk-to-sales-section";
import { SERVICES_HUB_BLUEPRINT } from "@/constants/page-blueprints";

export const metadata = marketingPageMetadata(SERVICES_HUB_BLUEPRINT);

/** Services hub: the five approved pillars, each opening its landing page. */
export default function Page() {
  return (
    <main>
      <section
        aria-labelledby="services-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
            {SERVICES_HUB_BLUEPRINT.eyebrow}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="services-title"
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {SERVICES_HUB_BLUEPRINT.title}
            </h1>
            <p className="max-w-[48ch] font-mono text-xs leading-6 tracking-[0.08em] text-white/60 lg:col-span-5">
              {SERVICES_HUB_BLUEPRINT.description}
            </p>
          </div>
        </Container>
      </section>
      <section aria-label="Service pillars" className="border-b">
        <Container className="py-16 lg:py-24">
          <PillarCards />
        </Container>
      </section>
      <TalkToSalesSection />
    </main>
  );
}

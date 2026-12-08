import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { ServicesCarousel } from "@/components/marketing/services-carousel";
import { WhatsNextSection } from "@/components/marketing/whats-next-section";
import { SERVICES_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { HOME } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(SERVICES_HUB_BLUEPRINT);

/** Services hub: hero, then the five pillars as a carousel. */
export default function Page() {
  return (
    <main>
      <section
        aria-labelledby="services-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="text-xs font-medium tracking-[0.14em] text-white/55 uppercase">
            {SERVICES_HUB_BLUEPRINT.eyebrow}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="services-title"
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {SERVICES_HUB_BLUEPRINT.title}
            </h1>
            <p className="max-w-[52ch] leading-7 text-white/70 lg:col-span-5">
              {SERVICES_HUB_BLUEPRINT.description}
            </p>
          </div>
        </Container>
      </section>

      {/* 2 · The five service pillars as an endless horizontal carousel. */}
      <section
        aria-labelledby="services-pillars"
        className="overflow-x-clip border-b bg-background"
      >
        <Container className="pt-16 lg:pt-24">
          <h2
            id="services-pillars"
            className="max-w-[20ch] font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-5xl"
          >
            {HOME.pillars.title}
          </h2>
        </Container>
        <ServicesCarousel className="mt-10 pb-16 lg:mt-14 lg:pb-24" />
      </section>

      {/* Keep last: closing band right before the footer. */}
      <WhatsNextSection />
    </main>
  );
}

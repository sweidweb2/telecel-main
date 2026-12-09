import { Container } from "@/components/layout/container";
import { marketingPageMetadata } from "@/components/marketing/page-blueprint";
import { ServicesCarousel } from "@/components/marketing/services-carousel";
import { ServicesConnected } from "@/components/marketing/services/services-connected";
import { ServicesDeliver } from "@/components/marketing/services/services-deliver";
import { ServicesHero } from "@/components/marketing/services/services-hero";
import { WhatsNextSection } from "@/components/marketing/whats-next-section";
import { SERVICES_HUB_BLUEPRINT } from "@/constants/page-blueprints";
import { HOME } from "@/constants/text-pack";

export const metadata = marketingPageMetadata(SERVICES_HUB_BLUEPRINT);

/** Services hub: editorial top (hero, banner, audiences, What we deliver),
 * then the five pillars as a carousel and the closing band. */
export default function Page() {
  return (
    <main>
      {/* 1–4 · Editorial top on a rounded panel: split headline, circuit
          banner, who we serve, and the "What we deliver" tabs. */}
      <div className="bg-ink/[0.07] px-2 py-2 sm:px-[2%] sm:py-5">
        <div className="mx-auto max-w-[1360px] overflow-hidden rounded-[28px] bg-surface pb-24">
          <ServicesHero />
          <ServicesDeliver />
        </div>
      </div>

      {/* 5 · Photo + red offer card, then the pillars as tiles, on the
          same grey as the editorial frame above. */}
      <ServicesConnected />

      {/* 6 · The five service pillars as an endless horizontal carousel,
          on white so it reads apart from the grey band above. */}
      <section
        aria-labelledby="services-pillars"
        className="overflow-x-clip border-b bg-background"
      >
        <Container className="pt-16 lg:pt-24">
          <h2
            id="services-pillars"
            className="max-w-[20ch] font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-5xl"
          >
            {HOME.hero.primaryCta}
          </h2>
        </Container>
        <ServicesCarousel className="mt-10 pb-16 lg:mt-14 lg:pb-24" />
      </section>

      {/* Keep last: closing band right before the footer. */}
      <WhatsNextSection />
    </main>
  );
}

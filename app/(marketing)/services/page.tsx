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
      {/* Bands alternate white / surface like home and platform:
          1–3 · white: split headline, circuit banner, who we serve. */}
      <div className="border-b bg-background">
        <ServicesHero />
      </div>

      {/* 4 · surface: the "What we deliver" tabs (.wwd in globals.css). */}
      <ServicesDeliver />

      {/* 5 · white: photo + black offer card, then the pillars as tiles. */}
      <ServicesConnected />

      {/* 6 · surface: the five service pillars as an endless carousel. */}
      <section
        aria-labelledby="services-pillars"
        className="overflow-x-clip border-b bg-surface"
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

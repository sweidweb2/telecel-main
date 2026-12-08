import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CtaSection } from "@/components/marketing/cta-section";
import { TestimonialsSection } from "@/components/marketing/testimonials-section";
import { WhyFeatureCards } from "@/components/marketing/why-feature-cards";
import { WhyPartners } from "@/components/marketing/why-sections";
import { WhyHero } from "@/components/marketing/why-hero";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { ROUTES } from "@/constants/routes";
import { LEADERS } from "@/constants/why-telecel";
import { WHY, showHeld } from "@/constants/text-pack";
import type { PageBlueprintConfig } from "@/types/marketing-blueprint";

function PageHeader({ config }: { config: PageBlueprintConfig }) {
  return (
    <header className="border-b bg-surface">
      <Container className="py-12 sm:py-14 lg:py-20">
        {config.eyebrow ? <Text variant="brand">{config.eyebrow}</Text> : null}
        <Heading
          level="display"
          as="h1"
          className="mt-5 max-w-[22ch] text-balance"
        >
          {config.title}
        </Heading>
        {config.description ? (
          <Text variant="lead" className="mt-5 max-w-[56ch]">
            {config.description}
          </Text>
        ) : null}
      </Container>
    </header>
  );
}

/** Why Telecel Global: the rotating stories hero, Our Approach, Global
 * Reach, Leadership, then (held until cleared) Partners & Ecosystem and
 * placeholder testimonials. */
export function WhyTelecelPage({ config }: { config: PageBlueprintConfig }) {
  return (
    <main>
      <section aria-label={config.eyebrow ?? "Why Telecel Global"}>
        <Container className="pt-8 pb-16 sm:pt-12 lg:pb-24">
          <WhyHero eyebrow={config.eyebrow ?? "Why Telecel Global"} />
        </Container>
      </section>

      {/* 2 Our Approach, 3 Global Reach, 4 Leadership: stacked feature
          cards; 5 Partners & Ecosystem only once cleared. */}
      <WhyFeatureCards />
      {showHeld ? <WhyPartners /> : null}

      {/* Placeholder testimonials: dev and staging only until real,
          cleared quotes replace them (constants/testimonials). */}
      {showHeld ? <TestimonialsSection /> : null}
    </main>
  );
}

/** Leadership: profile grid once supplied; an honest holding state before. */
export function LeadershipPage({ config }: { config: PageBlueprintConfig }) {
  return (
    <main>
      <PageHeader config={config} />
      <section aria-label="Leadership profiles">
        <Container className="py-16 lg:py-24">
          {LEADERS.length > 0 ? (
            <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {LEADERS.map((leader) => (
                <li key={leader.name} className="border-t pt-6">
                  <h2 className="text-xl font-medium">{leader.name}</h2>
                  <p className="mt-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">
                    {leader.role}
                  </p>
                  <p className="mt-4 text-muted-foreground">{leader.bio}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="max-w-[56ch] border-t pt-8">
              <Text variant="lead">{WHY.leadership.intro}</Text>
              <Link
                href={`${ROUTES.contact}?intent=sales`}
                className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-brand-hover underline-offset-4 hover:underline"
              >
                Talk to Sales
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            </div>
          )}
        </Container>
      </section>
      <CtaSection />
    </main>
  );
}

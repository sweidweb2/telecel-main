import type React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CtaSection } from "@/components/marketing/cta-section";
import { EngagementObject } from "@/components/marketing/objects/engagement-object";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { approvedClaims } from "@/constants/evidence";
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

/**
 * Why Telecel Global (approved text pack): hero and intro, Our Approach,
 * About, Global Reach (approved claims only), Leadership and Partners &
 * Ecosystem (held until cleared).
 */
export function WhyTelecelPage({ config }: { config: PageBlueprintConfig }) {
  const claims = approvedClaims();
  return (
    <main>
      <section
        aria-labelledby="why-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-12 pb-16 sm:pt-16 lg:pt-24 lg:pb-24">
          <p className="text-xs font-medium tracking-[0.14em] text-white/55 uppercase">
            {config.eyebrow ?? "Why Telecel Global"}
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="why-title"
              className="max-w-[18ch] font-heading text-[length:clamp(2.25rem,5vw,4.75rem)] leading-[1.02] font-medium tracking-[-0.025em] text-balance lg:col-span-8"
            >
              {WHY.hero}
            </h1>
            <p className="max-w-[48ch] text-lg leading-8 text-white/70 lg:col-span-4">
              {WHY.intro}
            </p>
          </div>
        </Container>
        {showHeld ? (
          <div className="border-t border-white/10">
            <Container className="py-10 lg:py-14">
              <EngagementObject />
            </Container>
          </div>
        ) : null}
      </section>

      <section
        id="approach"
        aria-labelledby="why-approach"
        className="scroll-mt-28 border-b"
      >
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <h2
              id="why-approach"
              className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl lg:sticky lg:top-32"
            >
              Our Approach
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ol className="relative border-l border-ink/15 pl-8 sm:pl-12">
              <span
                aria-hidden="true"
                className="rule-fill absolute top-0 -left-px h-full w-0.5 bg-brand"
              />
              {WHY.items.map((item, i) => (
                <li
                  key={item.title}
                  className="scroll-rise relative pb-14 last:pb-0"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-3 -left-[37px] size-2.5 rounded-full bg-brand ring-4 ring-background sm:-left-[53px]"
                  />
                  <h3 className="font-heading text-2xl font-medium tracking-[-0.02em] sm:text-[2rem] sm:leading-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[52ch] text-lg leading-8 text-muted-foreground">
                    {item.copy}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-16 max-w-[24ch] font-heading text-3xl leading-[1.15] font-medium tracking-[-0.02em] text-brand sm:text-[2.75rem]">
              {WHY.closing}
            </p>
          </div>
        </Container>
      </section>

      <section
        id={claims.length > 0 ? "about" : "global-reach"}
        aria-labelledby="why-about"
        className="scroll-mt-28 border-b bg-surface"
      >
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <h2
            id="why-about"
            className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl lg:col-span-4"
          >
            About Telecel Global
          </h2>
          <p className="max-w-[46ch] font-heading text-xl leading-[1.5] font-normal tracking-[-0.005em] text-foreground/85 sm:text-2xl sm:leading-[1.5] lg:col-span-8">
            {WHY.about}
          </p>
        </Container>
      </section>

      {claims.length > 0 ? (
        <section
          id="global-reach"
          aria-labelledby="why-reach"
          className="scroll-mt-28 border-b bg-[var(--night)] text-white"
        >
          <Container className="py-16 lg:py-24">
            <h2
              id="why-reach"
              className="max-w-[22ch] font-heading text-3xl leading-tight font-medium sm:text-5xl"
            >
              Global Reach
            </h2>
            <dl className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {claims.map((claim) => (
                <div key={claim.id}>
                  <dt className="font-mono text-xs tracking-wide text-white/70 uppercase">
                    {claim.label}
                  </dt>
                  <dd className="mt-2 font-heading text-4xl">{claim.value}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </section>
      ) : null}

      <section
        id="leadership"
        aria-labelledby="why-leadership"
        className="scroll-mt-28 border-b"
      >
        <Container className="grid gap-6 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <Heading level="section" as="h2" id="why-leadership">
              {WHY.leadership.headline}
            </Heading>
            <Text variant="lead" className="mt-4 max-w-[56ch]">
              {WHY.leadership.intro}
            </Text>
          </div>
          <Link
            href={ROUTES.leadership}
            className="inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline lg:col-span-4 lg:justify-self-end"
          >
            Leadership
            <ArrowRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </Container>
      </section>

      {showHeld ? (
        <section
          id="partners"
          aria-labelledby="why-partners"
          className="scroll-mt-28 border-b bg-surface"
        >
          <Container className="py-16 lg:py-24">
            <p
              className="inline-flex rounded-full border border-dashed border-brand px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.12em] text-brand uppercase"
              title={WHY.partners.hold}
            >
              Pending approval
            </p>
            <Heading level="section" as="h2" id="why-partners" className="mt-4">
              {WHY.partners.headline}
            </Heading>
            <Text variant="lead" className="mt-4 max-w-[56ch]">
              {WHY.partners.intro}
            </Text>
          </Container>
        </section>
      ) : null}

      <CtaSection />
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

import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/marketing/contact-form";
import { HeroFilm } from "@/components/marketing/home/hero-film";
import { HeroGlobe } from "@/components/marketing/home/hero-globe";
import { OneRelationship } from "@/components/marketing/home/one-relationship";
import { Switchboard } from "@/components/marketing/home/switchboard";
import { PillarCards } from "@/components/marketing/pillar-cards";
import { approvedClaims } from "@/constants/evidence";
import { HERO_FILM_ENABLED } from "@/constants/hero-film";
import { contactHref } from "@/constants/journeys";
import { marketingChildPath } from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Homepage, in the approved text pack order: hero, customer challenge, five
 * service pillars, outcomes, buyer pathways, delivery model, proof, Why
 * Telecel Global, final CTA and inquiry form. Every string comes from
 * constants/text-pack.ts.
 */

/** Focus ring for links that sit on the night ground. */
const ON_NIGHT_LINK =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white";

/** Headline split so each word can rise in on its own beat. */
const HERO_WORDS = HOME.hero.headline.split(" ");

/** Each outcome opens its matching use-case page. */
const OUTCOME_LINKS = [
  "grow-international-revenue",
  "scale-across-markets",
  "build-resilient-infrastructure",
  "launch-new-digital-services",
  "modernize-customer-engagement",
] as const;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function vars(v: Record<string, number | string>) {
  return v as CSSProperties;
}

const H2 =
  "font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl";

export function HomePage() {
  const claims = approvedClaims();

  return (
    <main>
      {/* 1 · Hero — night ground; the globe turns on the right. The header
          joins this ground through .home-hero (globals.css). */}
      <section
        aria-labelledby="home-title"
        className="home-hero on-night relative isolate overflow-hidden bg-[var(--night)] text-white"
      >
        {/* The approved hero film replaces the globe once it is delivered. */}
        {HERO_FILM_ENABLED ? <HeroFilm /> : <HeroGlobe />}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-[5] bg-[linear-gradient(180deg,var(--night)_0_40%,rgb(12_12_13/0.75)_52%,transparent_70%)] lg:hidden"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-[5] hidden bg-[linear-gradient(90deg,var(--night)_0_34%,rgb(12_12_13/0.78)_47%,transparent_65%)] lg:block"
        />
        <Container className="flex min-h-[calc(100svh-var(--header-height))] flex-col justify-center pt-14 pb-12 sm:pt-16 lg:py-[clamp(3rem,8svh,6rem)]">
          <div className="max-w-[46rem]">
            <p className="home-fade font-mono text-xs tracking-[0.24em] text-white/70">
              {HOME.hero.eyebrow}
            </p>
            <h1
              id="home-title"
              className="mt-6 font-heading text-[length:clamp(2.25rem,min(5.4vw,9.5svh),5.25rem)] leading-[1.0] font-medium tracking-[-0.025em]"
            >
              <span className="sr-only">{HOME.hero.headline}</span>
              {HERO_WORDS.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  aria-hidden="true"
                  className="inline-block overflow-hidden pr-[0.2em] pb-[0.1em] align-bottom"
                >
                  <span
                    className={cn(
                      "home-word inline-block",
                      i >= HERO_WORDS.length - 3 && "text-brand",
                    )}
                    style={vars({ "--i": i })}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </h1>
            <p className="home-fade mt-6 max-w-[48ch] text-base leading-7 text-white/80 [--d:140ms] sm:text-lg sm:leading-8">
              {HOME.hero.subline}
            </p>
            <p className="home-fade mt-5 max-w-[60ch] font-mono text-xs leading-6 tracking-[0.08em] text-white/55 [--d:200ms]">
              {HOME.hero.serviceLine}
            </p>
            <div className="home-fade mt-8 flex flex-col gap-3 [--d:260ms] min-[380px]:flex-row sm:mt-10">
              <Link
                href={ROUTES.services}
                className={cn(
                  "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 text-base font-medium text-white transition-colors duration-200 hover:bg-brand-hover",
                  ON_NIGHT_LINK,
                )}
              >
                {HOME.hero.primaryCta}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
              <a
                href="#home-inquiry"
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 text-base font-medium transition-colors duration-200 hover:border-white hover:bg-white hover:text-[var(--night)]",
                  ON_NIGHT_LINK,
                )}
              >
                {HOME.hero.secondaryCta}
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2 · Customer challenge — the value statement beside the one
          managed relationship graphic. */}
      <section aria-labelledby="home-challenge" className="border-b">
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:items-center lg:py-28">
          <div className="lg:col-span-5">
            <h2 id="home-challenge" className={cn(H2, "max-w-[16ch]")}>
              {HOME.challenge.headline}
            </h2>
            <p className="mt-6 max-w-[52ch] text-lg leading-8 text-muted-foreground">
              {HOME.challenge.body}
            </p>
          </div>
          <div className="lg:col-span-7">
            <OneRelationship />
          </div>
        </Container>
      </section>

      {/* 3 · Five service pillars, in the approved order. */}
      <section
        aria-labelledby="home-pillars"
        className="border-b bg-background"
      >
        <Container className="py-16 lg:py-28">
          <h2
            id="home-pillars"
            tabIndex={-1}
            className={cn(
              H2,
              "max-w-[20ch] scroll-mt-8 outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink focus-visible:outline-solid",
            )}
          >
            {HOME.pillars.title}
          </h2>
          <PillarCards className="mt-12" />
        </Container>
      </section>

      {/* 4 · Outcomes — scannable, each opens its use-case page. */}
      <section aria-labelledby="home-outcomes" className="border-b bg-surface">
        <Container className="py-16 lg:py-24">
          <h2 id="home-outcomes" className={cn(H2, "max-w-[18ch]")}>
            {HOME.outcomes.title}
          </h2>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {HOME.outcomes.items.map((item, i) => (
              <li key={item.title}>
                <Link
                  href={marketingChildPath(ROUTES.useCases, OUTCOME_LINKS[i])}
                  className="group flex h-full flex-col rounded-[22px] border bg-background p-6 transition-colors duration-200 hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="font-mono text-xs tracking-[0.14em] text-brand">
                    {pad(i + 1)}
                  </span>
                  <span className="mt-8 font-heading text-xl leading-tight font-semibold tracking-[-0.01em]">
                    {item.title}
                  </span>
                  <span className="outcome-copy mt-3 text-sm leading-6 text-muted-foreground">
                    {item.copy}
                  </span>
                  <span className="mt-auto pt-6">
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-5 text-muted-foreground transition-[translate,color] duration-200 group-hover:text-foreground motion-safe:group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5 · Buyer pathways — the patch panel, approved audience copy. */}
      <section
        aria-labelledby="home-switch"
        className="on-night bg-[var(--night)] text-white"
      >
        <Container className="py-16 lg:py-24">
          <h2 id="home-switch" className={cn(H2, "max-w-[18ch]")}>
            {HOME.solutions.title}
          </h2>
          <div className="mt-12">
            <Switchboard />
          </div>
        </Container>
      </section>

      {/* 6 · Delivery model — five steps on one line, a signal running it. */}
      <section
        aria-labelledby="home-delivery"
        className="on-night border-t border-white/10 bg-[var(--night)] text-white"
      >
        <Container className="py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="home-delivery" className={cn(H2, "max-w-[16ch]")}>
              {HOME.delivery.title}
            </h2>
            <Link
              href={`${ROUTES.platform}#how-we-work`}
              className={cn(
                "inline-flex min-h-11 items-center gap-2 font-medium underline-offset-4 hover:underline",
                ON_NIGHT_LINK,
              )}
            >
              How We Work
              <ArrowRightIcon aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <ol
            role="list"
            className="relative mt-14 grid gap-y-10 border-l border-white/20 pl-7 xl:mt-20 xl:grid-cols-5 xl:gap-x-6 xl:border-l-0 xl:pl-0 xl:before:absolute xl:before:inset-x-0 xl:before:top-0 xl:before:h-0.5 xl:before:bg-gradient-to-r xl:before:from-[var(--brand-on-night)] xl:before:via-white/20 xl:before:to-white/20"
          >
            <span aria-hidden="true" className="rail-run hidden xl:block" />
            {HOME.delivery.steps.map((step, index) => (
              <li key={step.key} className="relative xl:pt-7">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1.5 -left-[33px] size-2.5 rounded-full xl:-top-[5px] xl:left-0 xl:size-3",
                    index === 0 ? "bg-[var(--brand-on-night)]" : "bg-white",
                  )}
                />
                <span
                  aria-hidden="true"
                  className="font-mono text-xs tracking-[0.14em] text-[var(--brand-on-night)]"
                >
                  {pad(index + 1)}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-medium tracking-tight xl:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[32ch] leading-7 text-white/75">
                  {step.copy}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7 · Proof and differentiation — non-numeric labels; approved
          claims (RFQ §4.3) appear only once cleared. */}
      <section aria-labelledby="home-proof" className="border-b">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <h2 id="home-proof" className={cn(H2, "max-w-[20ch]")}>
              {HOME.proof.headline}
            </h2>
            <p className="mt-6 max-w-[60ch] text-lg leading-8 text-muted-foreground">
              {HOME.proof.body}
            </p>
          </div>
          <ul className="self-end border-t border-ink lg:col-span-5">
            {HOME.proof.labels.map((label) => (
              <li
                key={label}
                className="flex items-center gap-3 border-b py-4 font-medium"
              >
                <span
                  aria-hidden="true"
                  className="size-1.5 shrink-0 bg-brand"
                />
                {label}
              </li>
            ))}
          </ul>
          {claims.length > 0 ? (
            <dl className="grid grid-cols-2 gap-6 lg:col-span-12 lg:grid-cols-4">
              {claims.map((claim) => (
                <div key={claim.id}>
                  <dt className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                    {claim.label}
                  </dt>
                  <dd className="mt-1 font-heading text-4xl">{claim.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Container>
      </section>

      {/* 8 · Why Telecel Global — the red band. */}
      <section aria-labelledby="home-why" className="bg-brand text-white">
        <Container className="py-16 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 id="home-why" className={H2}>
              {HOME.why.title}
            </h2>
            <Link
              href={ROUTES.whyTelecelGlobal}
              aria-label={HOME.why.title}
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/50 transition-colors duration-200 hover:bg-white hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowRightIcon aria-hidden="true" className="size-5" />
            </Link>
          </div>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5">
            {HOME.why.items.map((item) => (
              <li
                key={item.title}
                className="flex flex-col rounded-[22px] bg-[var(--night)] p-6"
              >
                <span
                  aria-hidden="true"
                  className="block h-0.5 w-8 bg-[var(--brand-on-night)]"
                />
                <h3 className="mt-6 font-heading text-xl leading-tight font-semibold tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/75">
                  {item.copy}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 9 · Final CTA and the routed inquiry form. */}
      <section aria-labelledby="home-inquiry" className="bg-surface">
        <Container className="grid gap-3 py-16 lg:grid-cols-12 lg:py-24">
          <div className="on-night flex flex-col rounded-[22px] bg-[var(--night)] p-7 text-white sm:p-10 lg:col-span-5">
            <h2
              id="home-inquiry"
              tabIndex={-1}
              className="scroll-mt-6 font-heading text-[length:clamp(2.25rem,3.4vw,3.25rem)] leading-[1.0] font-semibold tracking-[-0.03em] outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white focus-visible:outline-solid lg:scroll-mt-[4.5rem]"
            >
              {HOME.final.headline}
            </h2>
            <p className="mt-6 max-w-[40ch] leading-7 text-white/75">
              {HOME.final.body}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
              <Link
                href={contactHref(undefined, "sales")}
                className={cn(
                  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand px-6 font-medium text-white transition-colors duration-200 hover:bg-brand-hover",
                  ON_NIGHT_LINK,
                )}
              >
                {HOME.final.primaryCta}
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href={contactHref(undefined, "demo")}
                className={cn(
                  "inline-flex h-12 items-center justify-center rounded-full border border-white/30 px-6 font-medium transition-colors duration-200 hover:border-white hover:bg-white hover:text-[var(--night)]",
                  ON_NIGHT_LINK,
                )}
              >
                {HOME.final.secondaryCta}
              </Link>
            </div>
          </div>
          <div className="rounded-[22px] border bg-background p-6 sm:p-10 lg:col-span-7">
            <ContactForm sourcePath={ROUTES.home} />
          </div>
        </Container>
      </section>
    </main>
  );
}

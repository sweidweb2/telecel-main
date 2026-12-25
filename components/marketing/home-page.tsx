import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  BuildingIcon,
  CloudIcon,
  GlobeIcon,
  HandshakeIcon,
  WebhookIcon,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { BLOG_LABELS } from "@/components/marketing/blog-labels";
import { ContactForm } from "@/components/marketing/contact-form";
import { CapabilityTabs } from "@/components/marketing/home/capability-tabs";
import { CableLineProcess } from "@/components/marketing/cable-line-process";
import { HeroFilm } from "@/components/marketing/home/hero-film";
import { ServiceLinks } from "./service-links";
import { OneRelationship } from "@/components/marketing/home/one-relationship";
import { ProofGlobe } from "@/components/marketing/home/proof-globe";
import { Switchboard } from "@/components/marketing/home/switchboard";
import { InsightCard } from "@/components/marketing/insights/insight-card";
import { PillarCards } from "@/components/marketing/pillar-cards";
import { approvedClaims } from "@/constants/evidence";
import { OutcomeList } from "./home/outcome-list";
import { ROUTES } from "@/constants/routes";
import type { HomeContent } from "@/constants/page-content";
import { BRAND_IDEA, HOME, PLATFORM } from "@/constants/text-pack";
import { cn } from "@/lib/utils";
import type { ArticleListItem } from "@/types/article";

/**
 * Homepage, in the approved text pack order: hero, customer challenge, five
 * service pillars, outcomes, buyer pathways, delivery model, latest
 * insights, proof, final CTA and inquiry form. Every string comes from
 * constants/text-pack.ts.
 */

/** Focus ring for links that sit on the night ground. */
const ON_NIGHT_LINK =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white";

/** "More ways to grow revenue. One managed relationship." on two lines. */
const OPERATOR_LINES = PLATFORM.lines.operator
  .split(/(?<=\.)\s+/)
  .filter(Boolean);

/** One icon per approved proof label, in the labels' order. */
const PROOF_ICONS = [
  BuildingIcon,
  GlobeIcon,
  WebhookIcon,
  CloudIcon,
  HandshakeIcon,
];

function vars(v: Record<string, number | string>) {
  return v as CSSProperties;
}

const H2 =
  "font-heading text-4xl leading-[1.02] font-semibold tracking-[-0.03em] sm:text-6xl";

/** `home` is the approved text with any CMS changes (data/page-content). */
export function HomePage({
  home = HOME,
  insights = [],
}: {
  home?: HomeContent;
  /** Newest published insights for the insights section. */
  insights?: ArticleListItem[];
}) {
  const claims = approvedClaims();
  /** Proof headline with its last two words in red. */
  const PROOF_WORDS = home.proof.headline.split(" ");
  const PROOF_HEAD = PROOF_WORDS.slice(0, -2).join(" ") + " ";
  const PROOF_TAIL = PROOF_WORDS.slice(-2).join(" ");

  return (
    <main>
      <div className="overflow-x-clip">
        <section
          aria-labelledby="home-title"
          className="home-hero on-night relative isolate text-white"
        >
          <HeroFilm />
          <div className="fiber-stage">
            <Container className="fiber-copy">
              <p className="signal-label">{home.hero.eyebrow}</p>
              <h1 id="home-title">{home.hero.headline}</h1>
              <p className="fiber-summary">{home.hero.subline}</p>
              <p className="fiber-services">{home.hero.serviceLine}</p>
              <div className="fiber-actions">
                <Link
                  href={ROUTES.services}
                  data-track="cta_click"
                  data-track-label="explore_services"
                  className={cn("bg-brand hover:bg-brand-hover", ON_NIGHT_LINK)}
                >
                  {home.hero.primaryCta}
                  <ArrowRightIcon size={18} aria-hidden="true" />
                </Link>
                <a
                  href="#home-inquiry"
                  data-track="cta_click"
                  data-track-label="talk_to_sales"
                  className={cn(
                    "border border-white/50 hover:bg-white hover:text-black",
                    ON_NIGHT_LINK,
                  )}
                >
                  {home.hero.secondaryCta}
                </a>
              </div>
            </Container>
          </div>
          <ServiceLinks />
        </section>
        <section
          aria-labelledby="home-challenge"
          className="relative z-[1] border-b"
        >
          <Container className="py-16 lg:pt-32 lg:pb-24">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <h2
                id="home-challenge"
                className={cn(H2, "max-w-[16ch] lg:col-span-7")}
              >
                {home.challenge.headline}
              </h2>
              <p className="max-w-[52ch] text-lg leading-8 text-muted-foreground lg:col-span-5">
                {home.challenge.body}
              </p>
            </div>
            <div className="mt-14 lg:mt-20">
              <OneRelationship eyebrow={home.hero.eyebrow} />
            </div>
          </Container>
        </section>
      </div>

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
            {home.pillars.title}
          </h2>
          <PillarCards className="mt-12" items={home.pillars.items} />
        </Container>
      </section>

      {/* 4 · Outcomes: one full-width list; each row opens its use case. */}
      <section aria-labelledby="home-outcomes" className="border-b bg-surface">
        <Container className="outcome-section py-16 lg:py-24">
          <h2 id="home-outcomes" className={cn(H2, "max-w-[18ch]")}>
            {home.outcomes.title}
          </h2>
          <OutcomeList items={home.outcomes.items} />
        </Container>
      </section>

      {/* 4b · Capability explorer: Services / Solutions toggle, each with
          its own sub-tabs and a related use case. */}
      <section
        aria-labelledby="home-capabilities"
        className="border-b bg-background"
      >
        <Container className="py-16 lg:py-24">
          <h2
            id="home-capabilities"
            className={cn(H2, "mx-auto mb-12 max-w-[22ch] text-center")}
          >
            {PLATFORM.lines.commercial}
          </h2>
          <CapabilityTabs />
        </Container>
      </section>

      {/* 5 · Buyer pathways — the patch panel, approved audience copy. */}
      <section
        aria-labelledby="home-switch"
        className="border-b bg-background text-foreground"
      >
        <Container className="py-16 lg:py-20">
          <h2 id="home-switch" className={cn(H2, "max-w-[18ch]")}>
            {home.solutions.title}
          </h2>
          <div className="mt-12">
            <Switchboard variant="light" items={home.solutions.items} />
          </div>
        </Container>
      </section>

      {/* 6 · Delivery model: the same cable-line process as Platform. */}
      <CableLineProcess
        title={home.delivery.title}
        steps={home.delivery.steps}
      />

      {/* 7 · Latest insights: the three newest articles; hidden when the
          CMS has none (or is unreachable). */}
      {insights.length > 0 ? (
        <section
          aria-labelledby="home-insights"
          className="border-b bg-surface text-foreground"
        >
          <Container className="py-16 lg:py-20">
            <div className="flex items-end justify-between gap-6">
              <h2 id="home-insights" className={H2}>
                {BLOG_LABELS.latestInsights}
              </h2>
              <Link
                href={ROUTES.insights}
                aria-label={BLOG_LABELS.allInsights}
                className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <ArrowRightIcon aria-hidden="true" className="size-5" />
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
              {insights.map((article, i) => (
                <li
                  key={article.id}
                  className="scroll-rise"
                  style={vars({ "--i": i })}
                >
                  <InsightCard article={article} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 8 · Proof and differentiation: a light dotted globe rising behind
          the statement, the approved proof labels as floating cards.
          Approved claims (RFQ §4.3) take the stat slots only once cleared;
          until then the approved body copy stands there. */}
      <section
        aria-labelledby="home-proof"
        className="relative isolate overflow-hidden border-b bg-background"
      >
        <ProofGlobe className="absolute inset-0 -z-10" />
        <Container className="flex flex-col py-16 lg:min-h-[52rem] lg:py-24">
          <h2
            id="home-proof"
            className="mx-auto max-w-[24ch] text-center font-heading text-[length:clamp(2rem,4vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.025em]"
          >
            {PROOF_HEAD}
            <span className="text-brand">{PROOF_TAIL}</span>
          </h2>
          <div className="mt-[18rem] grid gap-12 sm:mt-[22rem] lg:mt-auto lg:grid-cols-12 lg:items-end lg:gap-10 lg:pt-24">
            {/* a soft white glow keeps the copy legible over the dots */}
            <div className="relative lg:col-span-5 before:pointer-events-none before:absolute before:-inset-x-16 before:-inset-y-12 before:-z-10 before:bg-[radial-gradient(closest-side,#fff_55%,transparent)]">
              <p className="font-heading text-3xl leading-[1.15] font-medium tracking-[-0.02em] sm:text-[2.5rem]">
                {OPERATOR_LINES.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              {claims.length > 0 ? (
                <dl className="mt-8 grid grid-cols-2 gap-6">
                  {claims.map((claim) => (
                    <div
                      key={claim.id}
                      className="border-l-2 border-brand pl-5"
                    >
                      <dd className="font-heading text-4xl font-semibold text-brand">
                        {claim.value}
                      </dd>
                      <dt className="mt-2 text-sm leading-6 text-muted-foreground">
                        {claim.label}
                      </dt>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-6 max-w-[48ch] border-l-2 border-brand pl-5 leading-7 text-muted-foreground">
                  {home.proof.body}
                </p>
              )}
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {home.proof.labels.map((label, i) => {
                const Icon = PROOF_ICONS[i % PROOF_ICONS.length];
                return (
                  <li
                    key={label}
                    className={cn(
                      "scroll-rise flex flex-col gap-6 rounded-[18px] border border-ink/10 bg-white/75 p-5 shadow-[0_12px_40px_-24px_rgb(23_23_23/0.35)] backdrop-blur-md sm:p-6",
                      i % 2 === 1 && "sm:translate-y-8",
                      i === home.proof.labels.length - 1 &&
                        "sm:col-span-2 sm:w-[calc(50%-0.375rem)] sm:justify-self-start",
                    )}
                    style={vars({ "--i": i })}
                  >
                    <span className="flex size-11 items-center justify-center rounded-full border border-brand/30 text-brand">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="font-heading text-lg leading-snug font-medium">
                      {label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="home-why" className="border-t bg-surface">
        <Container className="home-reasons py-16 lg:py-24">
          <h2 id="home-why" className={H2}>
            <Link href={ROUTES.whyTelecelGlobal}>
              {home.why.title}
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </h2>
          <ol>
            {home.why.items.map((reason, i) => (
              <li key={i}>
                <span aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      {/* 9 · Final CTA and the routed inquiry form: the form carries the
          Talk to Sales / Request a Demo choice. */}
      <section
        aria-labelledby="home-inquiry"
        className="on-night bg-[var(--night)] text-white"
      >
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2
                id="home-inquiry"
                tabIndex={-1}
                className="scroll-mt-4 font-heading text-[length:clamp(2.5rem,4.4vw,4rem)] leading-[1.0] font-medium tracking-[-0.03em] outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-white focus-visible:outline-solid"
              >
                {home.final.headline}
              </h2>
              <p className="mt-6 max-w-[40ch] text-lg leading-8 text-white/75">
                {home.final.body}
              </p>
              {/* The brand idea, used once on the site as the closing line
                  (text pack, Brand use). */}
              <p className="mt-12 flex items-center gap-4 font-heading text-[1.5rem] font-medium tracking-[-0.01em] text-white">
                <span aria-hidden="true" className="h-px w-10 bg-[#e32526]" />
                {BRAND_IDEA}
              </p>
            </div>
          </div>
          <div className="contact-panel lg:col-span-7">
            <ContactForm sourcePath={ROUTES.home} />
          </div>
        </Container>
      </section>
    </main>
  );
}

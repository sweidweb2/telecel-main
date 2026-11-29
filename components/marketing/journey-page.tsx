import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CtaSection } from "@/components/marketing/cta-section";
import { buttonVariants } from "@/components/ui/button";
import { contactHref, type Journey } from "@/constants/journeys";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { ROUTE_TARGETS } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type RelatedLink = { href: string; title: string };

/**
 * Buyer (Solutions) and outcome (Use Cases) detail page: hero, narrative,
 * priority service routes, related pages and a pre-filled CTA.
 */
export function JourneyPage({
  hub,
  title,
  heroLine,
  intro,
  journey,
  related,
  relatedLabel,
  signature,
  routes,
  routesLabel,
  close,
}: {
  hub: { href: string; label: string };
  title: string;
  /** Trade-language H1; the catalogue title stays in the breadcrumb. */
  heroLine?: string;
  /** Kept for the route signature; the night hero uses the intro. */
  description?: string;
  intro: string;
  journey: Journey;
  related: readonly RelatedLink[];
  relatedLabel: string;
  /** Kept for the route signature; the close now offers one action. */
  showDemo?: boolean;
  /** The page's interactive object, shown in the night hero. */
  signature?: ReactNode;
  /** Approved route / service labels for this page, in order. */
  routes: readonly string[];
  /** Section label for the routes ("Priority routes", "Relevant services"). */
  routesLabel: string;
  /** Approved closing copy. */
  close: { title: string; body?: string };
}) {
  const primaryHref = contactHref(journey.pillars[0]);
  const pillars = journey.pillars.map((slug) =>
    SERVICE_PILLAR_PAGES.find((page) => page.slug === slug)!,
  );

  return (
    <main>
      <section
        aria-labelledby="journey-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
              <li>
                <Link
                  href={hub.href}
                  className="hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {hub.label}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {title}
              </li>
            </ol>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="journey-title"
              className="max-w-[20ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {heroLine ?? title}
            </h1>
            <div className="lg:col-span-5">
              <p className="max-w-[48ch] leading-7 text-white/70">{intro}</p>
              <Link
                href={primaryHref}
                className={cn(
                  buttonVariants({ size: "cta" }),
                  "mt-6 h-12 rounded-full px-6 text-base focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white",
                )}
              >
                {journey.ctaLabel}
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </div>
          </div>
          {signature ? <div className="mt-10 lg:mt-12">{signature}</div> : null}
        </Container>
      </section>

      <section aria-labelledby="journey-services" className="border-b">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2
              id="journey-services"
              className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
            >
              {routesLabel}
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {routes.map((route) => {
                const target = ROUTE_TARGETS[route];
                // held modules (e.g. Fintech in production) link to the pillar
                const anchor =
                  target?.anchor &&
                  SERVICE_PILLARS[target.pillar].groups.some(
                    (group) => group.id === target.anchor,
                  )
                    ? `#${target.anchor}`
                    : "";
                const chip =
                  "inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-sm font-medium";
                return (
                  <li key={route}>
                    {target ? (
                      <Link
                        href={`${marketingChildPath(ROUTES.services, target.pillar)}${anchor}`}
                        className={cn(
                          chip,
                          "group transition-colors duration-200 hover:bg-ink hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 bg-brand"
                        />
                        {route}
                        <ArrowRightIcon
                          aria-hidden="true"
                          className="size-3.5 opacity-50 transition-transform duration-200 group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5"
                        />
                      </Link>
                    ) : (
                      <span className={chip}>
                        <span
                          aria-hidden="true"
                          className="size-1.5 bg-brand"
                        />
                        {route}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            {related.length > 0 ? (
              <div className="mt-8">
                <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-muted-foreground uppercase">
                  {relatedLabel}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {related.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-11 items-center rounded-full border border-ink/20 px-4 text-sm font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-background"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
          <ol className="border-t border-ink lg:col-span-8">
            {pillars.map((page) => (
              <li key={page.slug} className="border-b">
                <Link
                  href={marketingChildPath(ROUTES.services, page.slug)}
                  className="group relative grid gap-2 overflow-hidden py-6 focus-visible:-outline-offset-4 focus-visible:outline-white sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <span
                    aria-hidden="true"
                    className="home-row-fill absolute inset-0 bg-[var(--night)] dark:bg-white/[0.06]"
                  />
                  <span className="relative font-mono text-xs tracking-[0.12em] text-muted-foreground transition-colors duration-[280ms] group-hover:text-[var(--brand-on-night)] group-focus-visible:text-[var(--brand-on-night)] sm:col-span-1 sm:pl-3">
                    {SERVICE_PILLARS[page.slug].code}
                  </span>
                  <span className="relative font-heading text-2xl font-medium tracking-tight transition-colors duration-[280ms] group-hover:text-white group-focus-visible:text-white sm:col-span-5">
                    {page.title}
                  </span>
                  <span className="relative text-muted-foreground transition-colors duration-[280ms] group-hover:text-white/75 group-focus-visible:text-white/75 sm:col-span-5">
                    {SERVICE_PILLARS[page.slug].intro}
                  </span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="relative size-5 text-muted-foreground transition-[translate,color] duration-[280ms] group-hover:text-white group-focus-visible:text-white motion-safe:group-hover:translate-x-1 sm:col-span-1 sm:justify-self-end sm:mr-3"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="journey-close">
        <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <h2
              id="journey-close"
              className="font-heading text-[length:clamp(2.25rem,6vw,5rem)] leading-[0.98] font-medium tracking-tight"
            >
              {close.title}
            </h2>
            {close.body ? (
              <p className="mt-5 max-w-[52ch] text-lg leading-8 text-muted-foreground">
                {close.body}
              </p>
            ) : null}
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href={primaryHref}
              className={cn(
                buttonVariants({ size: "cta" }),
                "h-12 rounded-full px-6 text-base",
              )}
            >
              {journey.ctaLabel}
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}

/** Hub index (Solutions / Use Cases): an editorial list of child pages. */
export function JourneyIndex({
  eyebrow,
  title,
  description,
  items,
  signature,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  items: readonly { href: string; title: string; summary?: string }[];
  /** Optional interactive object shown in the night hero. */
  signature?: ReactNode;
}) {
  return (
    <main>
      <section
        aria-labelledby="hub-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
            {eyebrow}
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="hub-title"
              className="max-w-[18ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {title}
            </h1>
            {description ? (
              <p className="max-w-[48ch] leading-7 text-white/70 lg:col-span-5">
                {description}
              </p>
            ) : null}
          </div>
          {signature ? <div className="mt-10 lg:mt-12">{signature}</div> : null}
        </Container>
      </section>
      <section aria-label={`${eyebrow} index`} className="border-b">
        <Container className="py-16 lg:py-24">
          <ul className="border-t border-ink">
            {items.map((item) => (
              <li key={item.href} className="border-b">
                <Link
                  href={item.href}
                  className="group relative grid gap-2 overflow-hidden py-7 focus-visible:-outline-offset-4 focus-visible:outline-white sm:grid-cols-12 sm:items-center sm:gap-6"
                >
                  <span
                    aria-hidden="true"
                    className="home-row-fill absolute inset-0 bg-[var(--night)] dark:bg-white/[0.06]"
                  />
                  <span className="relative font-heading text-2xl font-medium tracking-tight transition-colors duration-[280ms] group-hover:text-white group-focus-visible:text-white sm:col-span-5 sm:pl-3 sm:text-3xl">
                    {item.title}
                  </span>
                  <span className="relative text-muted-foreground transition-colors duration-[280ms] group-hover:text-white/75 group-focus-visible:text-white/75 sm:col-span-6">
                    {item.summary}
                  </span>
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="relative size-5 text-muted-foreground transition-[translate,color] duration-[280ms] group-hover:text-white group-focus-visible:text-white motion-safe:group-hover:translate-x-1 sm:col-span-1 sm:mr-3 sm:justify-self-end"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaSection />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { SOLUTION_JOURNEYS, contactHref } from "@/constants/journeys";
import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  USE_CASE_PAGES,
  marketingChildPath,
  marketingSectionPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import {
  HOME,
  PILLAR_ORDER,
  PILLAR_SHORT,
  SOLUTIONS,
  SOLUTIONS_CTA,
  USE_CASES,
  type PillarSlug,
  type SolutionSlug,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

import { RouteMap } from "./route-map";
import { SolutionCta } from "./solution-cta";
import { USE_CASE_PHOTOS } from "./use-case-photos";
import {
  AUDIENCE_ICONS,
  Eyebrow,
  FOCUS_RING,
  H2,
  PrimaryCta,
  SecondaryCta,
  pad,
  routeTarget,
} from "./shared";

const TINT = "bg-surface";
const PLAIN = "bg-background";

/** An approved route label as a chip; linked when it maps to a module. */
function RouteChip({ route }: { route: string }) {
  const target = routeTarget(route);
  const base =
    "inline-flex min-h-10 items-center gap-2 rounded-full border border-hairline bg-surface px-4 text-sm font-medium text-ink";
  const dot = <span aria-hidden="true" className="size-1.5 bg-brand" />;
  if (!target) {
    return (
      <span className={base}>
        {dot}
        {route}
      </span>
    );
  }
  return (
    <Link
      href={target.href}
      className={cn(
        base,
        "group transition-colors duration-200 hover:border-ink/40",
        FOCUS_RING,
        "focus-visible:outline-offset-2",
      )}
    >
      {dot}
      {route}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-3.5 text-muted-foreground transition-[translate,color] duration-200 group-hover:text-ink motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  );
}

/**
 * Solution (audience) page, built only from approved copy and the approved
 * routing: hero with the route diagram, priority service lines with the
 * routes that lead into each, related use cases, the other audiences, and
 * the customer-page CTA.
 */
export function SolutionDetail({ slug }: { slug: SolutionSlug }) {
  const page = SOLUTION_PAGES.find((p) => p.slug === slug)!;
  const pack = SOLUTIONS[slug];
  const journey = SOLUTION_JOURNEYS[slug];
  const salesHref = contactHref(journey.pillars[0]);
  const Icon = AUDIENCE_ICONS[slug];

  // Approved routes grouped under the service line they lead into: the
  // priority lines first (numbered), then any other line a route leads to.
  const routesFor = (pillar: PillarSlug) =>
    pack.routes.filter((route) => routeTarget(route)?.pillar === pillar);
  const extraPillars = PILLAR_ORDER.filter(
    (pillar) =>
      !journey.pillars.includes(pillar) && routesFor(pillar).length > 0,
  );
  const rows = [
    ...journey.pillars.map((pillar, i) => ({
      pillar,
      rank: i as number | null,
    })),
    ...extraPillars.map((pillar) => ({ pillar, rank: null })),
  ];

  const others = SOLUTION_PAGES.filter((p) => p.slug !== slug);

  // Related use cases in the approved order, with their hub index.
  const related = journey.related.flatMap((useCase) => {
    const index = USE_CASE_PAGES.findIndex((p) => p.slug === useCase);
    return index < 0 ? [] : [{ ...USE_CASE_PAGES[index], index }];
  });

  return (
    <main className="text-ink">
      {/* 1 · Hero: copy beside the route diagram */}
      <section
        aria-labelledby="solution-title"
        className={cn("border-b border-hairline", TINT)}
      >
        <Container className="pt-8 pb-16 sm:pt-10 lg:pt-12 lg:pb-24">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-muted-foreground">
              <li>
                <Link
                  href={ROUTES.solutions}
                  className={cn("rounded-sm hover:text-ink", FOCUS_RING)}
                >
                  Solutions
                </Link>
              </li>
              <li aria-hidden="true" className="text-hairline">
                /
              </li>
              <li aria-current="page" className="text-ink">
                {page.title}
              </li>
            </ol>
          </nav>

          <div className="mt-10 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-6">
              <Eyebrow className="flex items-center gap-2.5">
                <Icon aria-hidden="true" className="size-4" strokeWidth={2} />
                {page.title}
              </Eyebrow>
              <h1
                id="solution-title"
                className="mt-5 max-w-[17ch] font-heading text-[length:clamp(2.375rem,4.8vw,4rem)] leading-[1.03] font-medium tracking-[-0.03em] text-balance"
              >
                {pack.headline}
              </h1>
              <p className="mt-7 max-w-[50ch] text-[17px] leading-[1.65] text-muted-foreground">
                {pack.intro}
              </p>
              <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <PrimaryCta href={salesHref}>{journey.ctaLabel}</PrimaryCta>
                <SecondaryCta href="#priority-routes">
                  View priority routes
                </SecondaryCta>
              </div>
            </div>
            <div className="lg:col-span-6 lg:pl-6">
              <RouteMap slug={slug} />
            </div>
          </div>
        </Container>
      </section>

      {/* 2 · Priority routes, grouped by service line */}
      <section
        id="priority-routes"
        aria-labelledby="priority-routes-title"
        className={cn("scroll-mt-24 border-b border-hairline", PLAIN)}
      >
        <Container className="grid gap-12 py-16 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <Eyebrow>{page.title}</Eyebrow>
              <h2 id="priority-routes-title" className={cn(H2, "mt-4")}>
                Priority routes
              </h2>
              <p className="mt-5 max-w-[30ch] leading-[1.65] text-muted-foreground">
                {pack.routes.length} routes across {rows.length} service lines,
                in priority order.
              </p>
            </div>
          </div>

          <ol className="border-t border-ink lg:col-span-8">
            {rows.map(({ pillar, rank }) => {
              const title = SERVICE_PILLAR_PAGES.find(
                (p) => p.slug === pillar,
              )!.title;
              const routes = routesFor(pillar);
              return (
                <li
                  key={pillar}
                  className="grid gap-5 border-b border-hairline py-9 sm:grid-cols-[3.5rem_minmax(0,1fr)] lg:py-11"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "inline-flex size-10 items-center justify-center rounded-lg font-mono text-xs font-medium",
                      rank === 0
                        ? "bg-brand text-brand-foreground"
                        : rank === null
                          ? "border border-dashed border-ink/25 text-muted-foreground"
                          : "border border-ink/20 text-ink",
                    )}
                  >
                    {rank === null ? "+" : pad(rank + 1)}
                  </span>
                  <div>
                    <h3 className="font-heading text-2xl leading-tight font-medium tracking-[-0.015em] sm:text-[1.75rem]">
                      <span className="sr-only">
                        {rank === null
                          ? "Related routes: "
                          : `Priority ${rank + 1}: `}
                      </span>
                      {title}
                    </h3>
                    <p className="mt-3 max-w-[60ch] leading-[1.65] text-muted-foreground">
                      {SERVICE_PILLARS[pillar].intro}
                    </p>
                    {routes.length > 0 ? (
                      <ul
                        aria-label={`Routes into ${title}`}
                        className="mt-6 flex flex-wrap gap-2"
                      >
                        {routes.map((route) => (
                          <li key={route}>
                            <RouteChip route={route} />
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <Link
                      href={marketingChildPath(ROUTES.services, pillar)}
                      className={cn(
                        "group mt-7 inline-flex items-center gap-2 rounded-sm text-[15px] font-semibold",
                        FOCUS_RING,
                      )}
                    >
                      Explore {PILLAR_SHORT[pillar]}
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 text-brand transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* 3 · Related use cases */}
      {related.length > 0 ? (
        <section
          aria-labelledby="related-title"
          className={cn("border-b border-hairline", TINT)}
        >
          <Container className="py-16 lg:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <Eyebrow>{page.title}</Eyebrow>
                <h2 id="related-title" className={cn(H2, "mt-4")}>
                  Use Cases
                </h2>
              </div>
              <Link
                href={ROUTES.useCases}
                className={cn(
                  "group inline-flex items-center gap-2 rounded-sm text-[15px] font-semibold",
                  FOCUS_RING,
                )}
              >
                All use cases
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </div>
            <ul
              className={cn(
                "mt-10 grid gap-4 lg:mt-12",
                related.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2",
              )}
            >
              {related.map(({ slug: useCase, title, index }) => {
                const photo = USE_CASE_PHOTOS[useCase];
                return (
                  <li key={useCase}>
                    <Link
                      href={marketingSectionPath(ROUTES.useCases, useCase)}
                      className={cn(
                        "group flex h-full flex-col overflow-hidden rounded-[20px] bg-background ring-1 ring-hairline transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgb(23_23_23/0.35)]",
                        FOCUS_RING,
                      )}
                    >
                      <span className="relative block aspect-[16/10] overflow-hidden bg-ink/5">
                        <Image
                          src={`${photo.src}?auto=format&fit=crop&w=960&h=600&q=70`}
                          alt=""
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 92vw, 30vw"
                          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.04]"
                          style={{ objectPosition: photo.position }}
                        />
                        <span className="absolute top-4 left-4 rounded-full bg-[var(--night)]/75 px-3 py-1 font-mono text-xs text-white backdrop-blur-sm">
                          Use case {pad(index + 1)}
                        </span>
                      </span>
                      <span className="flex flex-1 flex-col p-6 sm:p-7">
                        <span className="flex items-start justify-between gap-4 font-heading text-xl leading-tight font-medium tracking-[-0.01em]">
                          {title}
                          <ArrowRightIcon
                            aria-hidden="true"
                            className="mt-1 size-4 shrink-0 -rotate-45 text-ink transition-[rotate,color] duration-300 group-hover:rotate-0 group-hover:text-brand"
                          />
                        </span>
                        <span className="mt-3 text-[15px] leading-[1.6] text-muted-foreground">
                          {USE_CASES[useCase].headline}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* 4 · The other audiences */}
      <section aria-labelledby="other-solutions-title" className={PLAIN}>
        <Container className="py-14 lg:py-20">
          <h2
            id="other-solutions-title"
            className="text-[13px] font-semibold tracking-[0.16em] text-muted-foreground uppercase"
          >
            Solutions by customer
          </h2>
          <ul className="mt-6 border-t border-ink">
            {others.map((other) => {
              const OtherIcon = AUDIENCE_ICONS[other.slug];
              return (
                <li key={other.slug} className="border-b border-hairline">
                  <Link
                    href={marketingChildPath(ROUTES.solutions, other.slug)}
                    className="group relative grid items-center gap-2 overflow-hidden py-6 focus-visible:-outline-offset-4 focus-visible:outline-ink sm:grid-cols-12 sm:gap-6"
                  >
                    <span
                      aria-hidden="true"
                      className="home-row-fill pointer-events-none absolute inset-0"
                    />
                    <span className="relative flex items-center gap-4 font-heading text-xl font-medium tracking-[-0.01em] sm:col-span-5 sm:pl-3 sm:text-2xl">
                      <OtherIcon
                        aria-hidden="true"
                        className="size-5 shrink-0 text-ink/50 transition-colors group-hover:text-brand"
                        strokeWidth={1.5}
                      />
                      {other.title}
                    </span>
                    <span className="relative text-muted-foreground sm:col-span-6">
                      {SOLUTIONS[other.slug].headline}
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="relative hidden size-5 text-muted-foreground transition-[translate,color] duration-[280ms] group-hover:text-brand motion-safe:group-hover:translate-x-1 sm:col-span-1 sm:mr-3 sm:block sm:justify-self-end"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 5 · Customer-page CTA */}
      <SolutionCta
        title={HOME.final.headline}
        body={SOLUTIONS_CTA}
        salesHref={salesHref}
      />
    </main>
  );
}

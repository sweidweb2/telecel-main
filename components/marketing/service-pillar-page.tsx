import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { CloudObject } from "@/components/marketing/pillars/cloud-object";
import { IotObject } from "@/components/marketing/pillars/iot-object";
import { MessagingObject } from "@/components/marketing/pillars/messaging-object";
import { NetworkObject } from "@/components/marketing/pillars/network-object";
import { SecurityObject } from "@/components/marketing/pillars/security-object";
import { buttonVariants } from "@/components/ui/button";
import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import {
  SERVICE_PILLARS,
  pillarContactHref,
  type ServicePillar,
} from "@/constants/service-pillars";
import { HOME, showHeld } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type PillarSlug = ServicePillar["slug"];

/**
 * Each pillar opens on the mechanism of what it sells: a tangible object in
 * the night band, in the spirit of the platform layers stack.
 */
const PILLAR_OBJECT: Record<
  PillarSlug,
  ComponentType<{ className?: string }>
> = {
  "interactions-voice-messaging": MessagingObject,
  cybersecurity: SecurityObject,
  "cloud-data-centre": CloudObject,
  "network-enterprise-connectivity": NetworkObject,
  "iot-digital-services": IotObject,
};

/** Approved page CTA label (text pack). */
const CTA_LABEL = HOME.final.primaryCta;

/** Marks an item held for approval (dev/staging only; hidden in production). */
function HoldBadge({ note }: { note: string }) {
  return (
    <span
      title={note}
      className="ml-3 inline-flex rounded-full border border-dashed border-brand px-2 py-0.5 align-middle font-mono text-[0.625rem] tracking-[0.12em] text-brand uppercase"
    >
      Pending approval
    </span>
  );
}

const ON_NIGHT_LINK =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-white";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * Service pillar page: night hero with the pillar's signature object, a spec
 * sheet of what is included, buyer chips, sibling lines and one close.
 */
export function ServicePillarPage({
  pillar,
  title,
}: {
  pillar: ServicePillar;
  title: string;
  /** Kept for the route signature; the hero uses the pillar intro. */
  description?: string;
}) {
  const contactHref = pillarContactHref(pillar.slug);
  const buyers = SOLUTION_PAGES.filter((page) =>
    pillar.buyers.includes(page.slug),
  );
  const siblings = SERVICE_PILLAR_PAGES.filter(
    (page) => page.slug !== pillar.slug,
  );
  const PillarObject = PILLAR_OBJECT[pillar.slug];

  return (
    <main>
      <section
        aria-labelledby="pillar-title"
        className="night-hero on-night bg-[var(--night)] text-white"
      >
        <Container className="pt-8 pb-12 sm:pt-10 lg:pt-12 lg:pb-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
              <li>
                <Link
                  href={ROUTES.services}
                  className={cn("hover:text-white", ON_NIGHT_LINK)}
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white/80">
                {pillar.code} · {title}
              </li>
            </ol>
          </nav>
          <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <h1
              id="pillar-title"
              className="max-w-[20ch] font-heading text-[length:clamp(2.125rem,4.2vw,3.75rem)] leading-[1.03] font-medium tracking-[-0.02em] text-balance lg:col-span-7"
            >
              {pillar.headline}
            </h1>
            <div className="lg:col-span-5">
              <p className="max-w-[48ch] leading-7 text-white/70">
                {pillar.intro}
              </p>
              <Link
                href={contactHref}
                className={cn(
                  buttonVariants({ size: "cta" }),
                  "group mt-6 h-12 rounded-full px-6 text-base",
                  ON_NIGHT_LINK,
                )}
              >
                {CTA_LABEL}
                <ArrowRightIcon
                  data-icon="inline-end"
                  className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
          {/* the signature object: an optional enhancement with its own
              explanatory copy, shown in dev/staging until cleared */}
          {showHeld ? (
            <div className="mt-10 lg:mt-12">
              <PillarObject />
            </div>
          ) : null}
        </Container>
      </section>

      {/* The approved sitemap sub-services, each an anchored module with the
          detailed approved services beneath it (brief §02). */}
      <section aria-labelledby="pillar-index" className="border-b">
        <Container className="grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2
                id="pillar-index"
                className="font-heading text-3xl leading-tight font-medium tracking-tight sm:text-5xl"
              >
                {title}
              </h2>
              <nav aria-label={title} className="mt-8 hidden lg:block">
                <ol className="border-t">
                  {pillar.groups.map((group, index) => (
                    <li key={group.id} className="border-b">
                      <a
                        href={`#${group.id}`}
                        className="flex items-baseline gap-3 py-2.5 text-sm text-muted-foreground transition-colors hover:text-ink focus-visible:text-ink"
                      >
                        <span className="font-mono text-xs tracking-[0.12em]">
                          {pad(index + 1)}
                        </span>
                        {group.name}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </div>
          <div className="border-t border-ink lg:col-span-8">
            {pillar.groups.map((group, index) => {
              const single =
                group.items.length === 1 && group.items[0].name === group.name;
              return (
                <section
                  key={group.id}
                  id={group.id}
                  aria-labelledby={`${group.id}-title`}
                  className="scroll-mt-32 border-b py-6"
                >
                  <h3
                    id={`${group.id}-title`}
                    className="flex items-baseline gap-4 font-heading text-xl font-medium tracking-tight sm:text-2xl"
                  >
                    <span className="w-10 shrink-0 font-mono text-xs tracking-[0.12em] text-brand">
                      {pad(index + 1)}
                    </span>
                    <span>
                      {group.name}
                      {single && group.items[0].hold ? (
                        <HoldBadge note={group.items[0].hold} />
                      ) : null}
                    </span>
                  </h3>
                  {single ? (
                    <p className="mt-2 pl-14 leading-7 text-muted-foreground">
                      {group.items[0].summary}
                    </p>
                  ) : (
                    <dl className="mt-4 grid gap-px pl-14 sm:grid-cols-2 sm:gap-x-8">
                      {group.items.map((service) => (
                        <div key={service.name} className="border-t py-4">
                          <dt className="font-medium">
                            {service.name}
                            {service.hold ? (
                              <HoldBadge note={service.hold} />
                            ) : null}
                          </dt>
                          <dd className="mt-1.5 text-sm leading-6 text-muted-foreground">
                            {service.summary}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Who takes it, and the lines that sit next to it. */}
      <section aria-labelledby="pillar-buyers" className="border-b bg-surface">
        <Container className="grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-4">
            <h2
              id="pillar-buyers"
              className="font-heading text-2xl font-medium tracking-tight sm:text-3xl"
            >
              Solutions
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {buyers.map((buyer) => (
                <li key={buyer.slug}>
                  <Link
                    href={marketingChildPath(ROUTES.solutions, buyer.slug)}
                    className="inline-flex min-h-11 items-center rounded-full border border-ink/20 bg-background px-4 text-sm font-medium transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-background"
                  >
                    {buyer.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-labelledby="pillar-siblings" className="lg:col-span-8">
            <h2
              id="pillar-siblings"
              className="font-heading text-2xl font-medium tracking-tight sm:text-3xl"
            >
              {HOME.pillars.title}
            </h2>
            <ul className="mt-5 grid gap-px border-y border-ink bg-border sm:grid-cols-2">
              {siblings.map((page) => (
                <li key={page.slug} className="bg-surface">
                  <Link
                    href={marketingChildPath(ROUTES.services, page.slug)}
                    className="group flex min-h-16 items-center justify-between gap-4 px-1 py-4 sm:px-4"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs tracking-[0.12em] text-muted-foreground group-hover:text-brand">
                        {SERVICE_PILLARS[page.slug].code}
                      </span>
                      <span className="font-medium">{page.title}</span>
                    </span>
                    <ArrowRightIcon
                      aria-hidden="true"
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-ink motion-safe:group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Close: one action, in this pillar's terms. */}
      <section aria-labelledby="pillar-close">
        <Container className="grid gap-8 py-16 lg:grid-cols-12 lg:items-end lg:py-24">
          <div className="lg:col-span-8">
            <h2
              id="pillar-close"
              className="font-heading text-[length:clamp(2.25rem,6vw,5rem)] leading-[0.98] font-medium tracking-tight"
            >
              {pillar.cta.headline}
            </h2>
            <p className="mt-5 max-w-[52ch] text-lg leading-8 text-muted-foreground">
              {pillar.cta.body}
            </p>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Link
              href={contactHref}
              className={cn(
                buttonVariants({ size: "cta" }),
                "group h-12 rounded-full px-6 text-base",
              )}
            >
              {CTA_LABEL}
              <ArrowRightIcon
                data-icon="inline-end"
                className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}

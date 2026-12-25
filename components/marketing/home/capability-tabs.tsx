"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { LineGlyph } from "./line-glyph";
import Link from "next/link";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRightIcon } from "lucide-react";

import { SOLUTION_JOURNEYS } from "@/constants/journeys";
import {
  SOLUTION_PAGES,
  USE_CASE_PAGES,
  marketingChildPath,
  marketingSectionPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import {
  AUDIENCE_SHORT,
  HOME,
  PILLAR_ORDER,
  PILLAR_SHORT,
  PILLARS,
  SOLUTIONS,
  USE_CASES,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Homepage capability explorer: a two-way toggle (Services / Solutions), each
 * with its own row of sub-tabs. Every panel pairs the approved headline,
 * intro and CTA with a related use-case card. There are no approved metrics
 * or case studies (RFQ §4.3), so the stat slots carry sub-services or
 * priority pillars and the card carries a use case instead.
 */

type PillarSlug = (typeof PILLAR_ORDER)[number];
type SolutionSlug = (typeof SOLUTION_PAGES)[number]["slug"];
type UseCaseSlug = keyof typeof USE_CASES;

/** The use case each pillar leads into; one each, none repeated. */
const PILLAR_USE_CASE: Record<PillarSlug, UseCaseSlug> = {
  "cloud-data-centre": "build-resilient-infrastructure",
  cybersecurity: "secure-messaging-traffic",
  "iot-digital-services": "launch-new-digital-services",
  "network-enterprise-connectivity": "scale-across-markets",
  "interactions-voice-messaging": "modernize-customer-engagement",
};

/**
 * Photo per pillar: free Unsplash photos (Unsplash License, no attribution
 * required), served (and resized) by Unsplash's CDN, so `unoptimized`. Page on unsplash.com/photos/<id>.
 */
const PHOTO: Record<PillarSlug, string> = {
  // server-room-aisle-with-metal-equipment-racks-lVZjvw-u9V8
  "cloud-data-centre":
    "https://images.unsplash.com/photo-1584169417032-d34e8d805e8b",
  // red-padlock-on-black-computer-keyboard-mT7lXZPjk7U
  cybersecurity: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7",
  // fiber-optic-cables-in-network-switch-eVWWr6nmDf8
  "network-enterprise-connectivity":
    "https://images.unsplash.com/photo-1594915440248-1e419eba6611",
  // a-smiling-woman-wearing-a-headset-at-a-computer-wnpf3Q5pkXA
  "interactions-voice-messaging":
    "https://images.unsplash.com/photo-1766066014237-00645c74e9c6",
  // shanghai-city-skyline-at-night-JQRyYCC2OIM
  "iot-digital-services":
    "https://images.unsplash.com/photo-1513061379709-ef0cd1695189",
};

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

export function CapabilityTabs() {
  return (
    <Tabs.Root defaultValue="services" className="flex flex-col">
      {/* Top toggle: a pill that slides between the two views. */}
      <Tabs.List
        aria-label="Explore by"
        className="relative mx-auto grid w-full max-w-md grid-cols-2 rounded-full border border-ink/10 bg-surface p-1.5"
      >
        <Tabs.Indicator className="absolute top-1.5 bottom-1.5 left-[var(--active-tab-left)] w-[var(--active-tab-width)] rounded-full bg-ink transition-[left,width] duration-300 ease-out motion-reduce:transition-none" />
        {(["services", "solutions"] as const).map((value) => (
          <Tabs.Tab
            key={value}
            value={value}
            className={cn(
              "relative z-10 h-11 rounded-full px-5 text-base font-medium text-ink/60 capitalize transition-colors duration-200 hover:text-ink data-active:text-white data-active:hover:text-white",
              FOCUS_RING,
            )}
          >
            {value}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      <Tabs.Panel value="services" className="outline-none">
        <SubTabs
          label="Services"
          items={PILLAR_ORDER.map((slug) => ({
            value: slug,
            label: PILLAR_SHORT[slug],
            panel: <PillarPanel slug={slug} />,
          }))}
        />
      </Tabs.Panel>
      <Tabs.Panel value="solutions" className="outline-none">
        <SubTabs
          label="Solutions"
          items={SOLUTION_PAGES.map(({ slug }) => ({
            value: slug,
            label: AUDIENCE_SHORT[slug],
            panel: <SolutionPanel slug={slug} />,
          }))}
        />
      </Tabs.Panel>
    </Tabs.Root>
  );
}

function SubTabs({
  label,
  items,
}: {
  label: string;
  items: { value: string; label: string; panel: ReactNode }[];
}) {
  return (
    <Tabs.Root defaultValue={items[0].value} className="mt-10 flex flex-col">
      <div className="cap-choices">
        <Tabs.List
          aria-label={label}
          className="relative mx-auto flex w-max min-w-full justify-center border-b border-ink/10 sm:min-w-0"
        >
          <Tabs.Indicator className="absolute -bottom-px left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-brand transition-[left,width] duration-300 ease-out motion-reduce:transition-none" />
          {items.map((item) => (
            <Tabs.Tab
              key={item.value}
              value={item.value}
              className={cn(
                "relative h-12 px-4 text-[15px] whitespace-nowrap text-ink/60 transition-colors duration-200 hover:text-ink data-active:font-medium data-active:text-brand sm:px-7 sm:text-lg",
                FOCUS_RING,
              )}
            >
              {item.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </div>
      {items.map((item) => (
        <Tabs.Panel
          key={item.value}
          value={item.value}
          className="cap-panel mt-10 grid gap-4 outline-none lg:grid-cols-12"
        >
          {item.panel}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

function PillarPanel({ slug }: { slug: PillarSlug }) {
  const pillar = PILLARS[slug];
  const subs = SERVICE_PILLARS[slug].subServices.slice(0, 2);
  return (
    <>
      <MainCard
        headline={pillar.headline}
        body={pillar.intro}
        cta={HOME.pillars.items[slug].cta}
        href={marketingChildPath(ROUTES.services, slug)}
        facts={subs.map((sub) => ({ title: sub.name, copy: sub.summary }))}
      />
      <UseCaseCard useCase={PILLAR_USE_CASE[slug]} glyph={slug} />
    </>
  );
}

function SolutionPanel({ slug }: { slug: SolutionSlug }) {
  const solution = SOLUTIONS[slug];
  const journey = SOLUTION_JOURNEYS[slug];
  return (
    <>
      <MainCard
        headline={solution.headline}
        body={solution.intro}
        cta={HOME.solutions.items[slug].cta}
        href={marketingChildPath(ROUTES.solutions, slug)}
        facts={journey.pillars.slice(0, 2).map((pillar) => ({
          title: PILLAR_SHORT[pillar],
          copy: HOME.pillars.items[pillar].copy,
        }))}
      />
      <UseCaseCard
        useCase={journey.related[0]}
        glyph={journey.pillars[0]}
        routes={solution.routes}
      />
    </>
  );
}

function MainCard({
  headline,
  body,
  cta,
  href,
  facts,
}: {
  headline: string;
  body: string;
  cta: string;
  href: string;
  facts: { title: string; copy: string }[];
}) {
  return (
    <div className="flex flex-col rounded-[22px] border border-ink/10 bg-surface p-6 sm:p-10 lg:col-span-7">
      <h3 className="max-w-[26ch] font-heading text-2xl leading-[1.2] font-medium tracking-[-0.015em] sm:text-[2rem]">
        {headline}
      </h3>
      <p className="mt-4 max-w-[56ch] leading-7 text-muted-foreground sm:text-lg sm:leading-8">
        {body}
      </p>
      <Link
        href={href}
        className={cn(
          "group mt-6 inline-flex w-fit items-center gap-1.5 font-medium text-brand underline-offset-4 hover:underline",
          FOCUS_RING,
        )}
      >
        {cta}
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </Link>
      <dl className="mt-auto grid gap-6 pt-12 sm:grid-cols-2 sm:gap-8">
        {facts.map((fact) => (
          <div key={fact.title} className="border-l-2 border-brand pl-5">
            <dt className="font-heading text-xl leading-tight font-semibold text-ink sm:text-2xl">
              {fact.title}
            </dt>
            <dd className="mt-2 text-sm leading-6 text-muted-foreground">
              {fact.copy}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function UseCaseCard({
  useCase,
  glyph,
  routes,
}: {
  useCase: UseCaseSlug;
  glyph: PillarSlug;
  routes?: readonly string[];
}) {
  const page = USE_CASE_PAGES.find((p) => p.slug === useCase)!;
  const data = USE_CASES[useCase];
  const chips = routes ?? data.services;
  const [failed, setFailed] = useState(false);
  return (
    <Link
      href={marketingSectionPath(ROUTES.useCases, useCase)}
      className={cn(
        "group flex flex-col rounded-[22px] border border-ink/10 bg-background p-5 transition-colors duration-200 hover:border-brand sm:p-6 lg:col-span-5",
        FOCUS_RING,
      )}
    >
      <span className="relative block aspect-[16/9] overflow-hidden rounded-xl bg-surface">
        {failed ? (
          <LineGlyph slug={glyph} className="size-full" />
        ) : (
          <Image
            onError={() => setFailed(true)}
            src={`${PHOTO[glyph]}?auto=format&fit=crop&w=960&h=540&q=70`}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 1024px) 90vw, 32rem"
            className="object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.04]"
          />
        )}
      </span>
      <span className="mt-6 w-fit rounded bg-ink/[0.06] px-2.5 py-1 text-xs font-medium tracking-[0.08em] text-ink/70 uppercase">
        Use case
      </span>
      <span className="mt-4 font-heading text-2xl leading-tight font-semibold tracking-[-0.01em]">
        {page.title}
      </span>
      <span className="mt-3 leading-7 text-muted-foreground">
        {data.summary}
      </span>
      <span className="mt-5 flex flex-wrap gap-2">
        {chips.map((chip) => (
          <span
            key={chip}
            className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/75"
          >
            {chip}
          </span>
        ))}
      </span>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-8 font-medium text-brand">
        View use case
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
        />
      </span>
    </Link>
  );
}

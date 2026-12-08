"use client";

import Link from "next/link";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRightIcon } from "lucide-react";

import { marketingChildPath } from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import {
  HOME,
  PILLAR_ORDER,
  PILLAR_SHORT,
  PLATFORM,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Services hub, "What we deliver": the approved platform line (one word in
 * red) over tabs for the five pillars. Each tab shows the
 * pillar's approved copy, its first sub-services, the Explore CTA and a dark
 * isometric card with the pillar's badge.
 */

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** Sub-services listed per tab; the pillar page lists them all. */
const MAX_LISTED = 4;

/** Short label glowing on each pillar's dark card. */
const BADGE: Record<(typeof PILLAR_ORDER)[number], string> = {
  "cloud-data-centre": "CLOUD",
  cybersecurity: "SECURE",
  "iot-digital-services": "IoT",
  "network-enterprise-connectivity": "NETWORK",
  "interactions-voice-messaging": "CPaaS",
};

/** "One managed platform for … digital services." */
const HEADLINE = PLATFORM.lines.primary.split(" ");
const RED_WORD = HEADLINE.indexOf("managed");

/** Receding floor lines behind the isometric block (viewBox 300 × 380). */
const FLOOR = Array.from(
  { length: 12 },
  (_, i) => `M0 ${250 + i * 12} L300 ${220 + i * 16}`,
);

export function ServicesDeliver() {
  return (
    <section aria-labelledby="services-deliver" className="flex px-[6%] pt-24">
      <div className="flex min-w-0 flex-1 flex-col gap-7">
        <p className="text-[13px] font-semibold text-muted-foreground">
          · What we deliver
        </p>
        <h2
          id="services-deliver"
          className="max-w-[24ch] font-heading text-[length:clamp(2.25rem,4.2vw,3.25rem)] leading-[1.08] font-medium tracking-[-0.02em] text-ink"
        >
          {HEADLINE.map((word, i) => (
            <span
              key={`${word}-${i}`}
              className={cn(i === RED_WORD && "text-brand")}
            >
              {word}
              {i < HEADLINE.length - 1 ? " " : ""}
            </span>
          ))}
        </h2>

        <Tabs.Root
          defaultValue={PILLAR_ORDER[0]}
          className="flex flex-col gap-7"
        >
          <Tabs.List
            aria-label="Service areas"
            className="relative flex gap-7 overflow-x-auto border-b border-hairline [scrollbar-width:none]"
          >
            <Tabs.Indicator className="absolute -bottom-px left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-ink transition-[left,width] duration-300 ease-out motion-reduce:transition-none" />
            {PILLAR_ORDER.map((slug) => (
              <Tabs.Tab
                key={slug}
                value={slug}
                className={cn(
                  "shrink-0 pb-3.5 text-[15px] font-medium whitespace-nowrap text-ink/45 transition-colors duration-200 hover:text-ink data-active:font-semibold data-active:text-ink",
                  FOCUS_RING,
                )}
              >
                {PILLAR_SHORT[slug]}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          {PILLAR_ORDER.map((slug) => {
            const href = marketingChildPath(ROUTES.services, slug);
            const item = HOME.pillars.items[slug];
            return (
              <Tabs.Panel
                key={slug}
                value={slug}
                className="flex flex-wrap items-start gap-8 outline-none"
              >
                <div className="flex flex-[1_1_280px] flex-col gap-5">
                  <p className="leading-[1.65] text-muted-foreground">
                    {item.copy}
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {SERVICE_PILLARS[slug].subServices
                      .slice(0, MAX_LISTED)
                      .map((service) => (
                        <li
                          key={service.name}
                          className="flex items-center gap-2.5 text-sm text-ink/85"
                        >
                          <span
                            aria-hidden="true"
                            className="size-1.5 shrink-0 bg-brand"
                          />
                          {service.name}
                        </li>
                      ))}
                  </ul>
                  <Link
                    href={href}
                    className={cn(
                      "inline-flex h-[46px] w-fit items-center gap-2 rounded-[10px] border border-hairline bg-background px-5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink",
                      FOCUS_RING,
                    )}
                  >
                    {item.cta} →
                  </Link>
                </div>

                <Link
                  href={href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="group relative h-[380px] flex-[1_1_280px] overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_60%,#3a0d0f_0%,#0b0b0c_70%)]"
                >
                  <svg
                    viewBox="0 0 300 380"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 size-full"
                  >
                    {FLOOR.map((d) => (
                      <path
                        key={d}
                        d={d}
                        stroke="rgb(255 255 255 / 0.1)"
                        fill="none"
                      />
                    ))}
                    <path
                      d="M150 110 L230 155 L230 245 L150 290 L70 245 L70 155 Z"
                      fill="#141416"
                      stroke="rgb(255 255 255 / 0.3)"
                    />
                    <path
                      d="M150 110 L230 155 L150 200 L70 155 Z"
                      fill="#1e1e21"
                      stroke="rgb(255 255 255 / 0.3)"
                    />
                    <path
                      d="M150 200 L150 290"
                      stroke="rgb(255 255 255 / 0.3)"
                    />
                  </svg>
                  <span className="chip-glow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] rounded-lg bg-brand px-3 py-1.5 font-heading text-xl font-semibold text-white">
                    {BADGE[slug]}
                  </span>
                  <span className="absolute right-3.5 bottom-3.5 flex size-11 items-center justify-center rounded-xl bg-white text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                    <ArrowUpRightIcon className="size-5" />
                  </span>
                </Link>
              </Tabs.Panel>
            );
          })}
        </Tabs.Root>
      </div>
    </section>
  );
}

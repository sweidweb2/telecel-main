import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";

import photo from "@/public/images/marketing/services-connected.webp";

/** All six tiles share one shape: same surface, radius and height. */
const TILE =
  "group flex h-full min-h-[148px] flex-col justify-between gap-6 rounded-2xl border border-hairline bg-surface p-5 transition-colors duration-200 hover:border-brand/40 hover:bg-brand/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:p-6";

const TILES = [
  ...SERVICE_PILLAR_PAGES.map((page) => ({
    title: page.title,
    href: marketingChildPath(ROUTES.services, page.slug),
  })),
  { title: "Not sure where to start?", href: SITE_CTAS.talkToSales.href },
];

/**
 * Services hub — "Stay connected": a photo with an overlapping brand-red
 * offer card, then a tile grid of the five service pillars plus a
 * Talk to Sales tile.
 */
export function ServicesConnected() {
  return (
    <section
      aria-labelledby="services-connected"
      className="border-b bg-background text-ink"
    >
      <Container className="py-16 lg:py-24">
        <h2
          id="services-connected"
          className="text-center font-heading text-[length:clamp(2rem,4.4vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-balance"
        >
          Keep your business connected
        </h2>

        {/* Photo with the red card overlapping its right edge on desktop. */}
        <div className="relative mt-10 lg:mt-12 lg:flex lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl lg:aspect-[710/365] lg:w-[58%]">
            <Image
              src={photo}
              alt="Two colleagues high-fiving across a desk with a laptop"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[35%_center]"
            />
          </div>
          <div className="relative -mt-10 mx-3 rounded-2xl bg-brand p-7 text-white sm:mx-8 sm:p-10 lg:mx-0 lg:-ml-[7%] lg:w-[49%] lg:p-10">
            <h3 className="font-heading text-[length:clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-semibold tracking-[-0.02em]">
              One managed relationship
            </h3>
            <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.5] text-white/95">
              Start with the services your business needs today. Then add cloud,
              security, IoT and more as you grow, all through one Telecel Global
              team.
            </p>
            <Link
              href={SITE_CTAS.talkToSales.href}
              className="mt-6 inline-flex h-11 items-center rounded-full bg-background px-6 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-background/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {SITE_CTAS.talkToSales.label}
            </Link>
          </div>
        </div>

        <ul className="mx-auto mt-16 grid max-w-[920px] auto-rows-fr gap-4 sm:grid-cols-2 lg:mt-24 lg:grid-cols-3 lg:gap-6">
          {TILES.map((tile) => (
            <li key={tile.href}>
              <Link href={tile.href} className={TILE}>
                <span className="font-heading text-2xl leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-brand">
                  {tile.title}
                </span>
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 self-end text-ink transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

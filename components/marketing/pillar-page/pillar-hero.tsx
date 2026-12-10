import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  Cloud,
  Cpu,
  MessagesSquare,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Container } from "@/components/layout/container";
import { ROUTES } from "@/constants/routes";
import type { ServicePillar } from "@/constants/service-pillars";
import { HOME, type PillarSlug } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/** One mark per service line. */
export const PILLAR_ICONS: Record<PillarSlug, LucideIcon> = {
  "cloud-data-centre": Cloud,
  cybersecurity: ShieldCheck,
  "iot-digital-services": Cpu,
  "network-enterprise-connectivity": Network,
  "interactions-voice-messaging": MessagesSquare,
};

/**
 * Hero photography (Unsplash licence, served by its CDN), one per pillar,
 * chosen to be used nowhere else on the site.
 */
const HERO_PHOTO: Record<PillarSlug, { src: string; position?: string }> = {
  // black-and-white server rack
  "cloud-data-centre": {
    src: "https://images.unsplash.com/photo-1484557052118-f32bd25b45b5",
  },
  // padlock on a laptop in red light trails
  cybersecurity: {
    src: "https://images.unsplash.com/photo-1614064548237-096f735f344f",
  },
  // smart lock opened from a phone
  "iot-digital-services": {
    src: "https://images.unsplash.com/photo-1558002038-1055907df827",
    position: "60% 50%",
  },
  // blue patch cables in a numbered panel
  "network-enterprise-connectivity": {
    src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8",
  },
  // team in conversation at their desks
  "interactions-voice-messaging": {
    src: "https://images.unsplash.com/photo-1556761175-b413da4baf72",
  },
};

export const FOCUS =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink";

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Visible groups in the floating card before "+N more". */
const CARD_GROUPS = 4;

/**
 * Pillar hero: breadcrumb, pillar pill, approved headline and intro, the
 * CTA, and a facts row derived from the catalogue. On the right, the
 * pillar photo with a floating "included" card that jumps to each group.
 */
export function PillarHero({
  pillar,
  title,
  audiences,
  contactHref,
  servicesId,
}: {
  pillar: ServicePillar;
  title: string;
  audiences: number;
  contactHref: string;
  /** Anchor of the services section. */
  servicesId: string;
}) {
  const Icon = PILLAR_ICONS[pillar.slug];
  const photo = HERO_PHOTO[pillar.slug];
  const shown = pillar.groups.slice(0, CARD_GROUPS);
  const more = pillar.groups.length - shown.length;
  const facts = [
    { value: pillar.subServices.length, label: "Services" },
    { value: pillar.groups.length, label: "Service areas" },
    { value: audiences, label: "Customer types" },
  ];

  return (
    <section
      aria-labelledby="pillar-title"
      className="border-b border-hairline bg-surface text-ink"
    >
      <Container className="pt-8 pb-16 sm:pt-10 lg:pt-12 lg:pb-24">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-muted-foreground">
            <li>
              <Link
                href={ROUTES.services}
                className={cn("rounded-sm hover:text-ink", FOCUS)}
              >
                Services
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink">
              {title}
            </li>
          </ol>
        </nav>

        <div className="mt-10 grid items-center gap-14 lg:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="inline-flex h-10 items-center gap-2.5 rounded-full border-[1.5px] border-[#df2022] px-4 text-[14px] font-semibold text-[#df2022] dark:border-brand dark:text-brand">
              <Icon
                aria-hidden="true"
                className="size-[17px]"
                strokeWidth={2}
              />
              {title}
            </p>
            <h1
              id="pillar-title"
              className="mt-6 max-w-[16ch] font-heading text-[length:clamp(2.375rem,4.6vw,4rem)] leading-[1.03] font-medium tracking-[-0.03em] text-balance"
            >
              {pillar.headline}
            </h1>
            <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.65] text-muted-foreground">
              {pillar.intro}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href={contactHref}
                className={cn(
                  "group inline-flex h-14 items-center gap-3 rounded-full bg-[#df2022] px-7 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-[#c4181a]",
                  FOCUS,
                )}
              >
                {HOME.final.primaryCta}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
                />
              </Link>
              <a
                href={`#${servicesId}`}
                className={cn(
                  "rounded-sm text-[15px] font-semibold underline decoration-ink/25 underline-offset-[6px] transition-colors hover:decoration-ink",
                  FOCUS,
                )}
              >
                Explore the services
              </a>
            </div>

            <dl className="mt-12 grid max-w-[520px] grid-cols-3 border-t border-ink/15 pt-6">
              {facts.map((fact, i) => (
                <div
                  key={fact.label}
                  className={cn(i > 0 && "border-l border-ink/15 pl-5")}
                >
                  <dd className="m-0 font-heading text-[2.25rem] leading-none font-medium tracking-[-0.02em]">
                    {pad(fact.value)}
                  </dd>
                  <dt className="mt-2 text-[13px] font-medium text-muted-foreground">
                    {fact.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative lg:col-span-6 lg:pl-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-ink/10 sm:aspect-[5/4]">
              <Image
                src={`${photo.src}?auto=format&fit=crop&w=1400&h=1120&q=72`}
                alt=""
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover"
                style={{ objectPosition: photo.position }}
              />
            </div>

            {/* floating "included" card */}
            <nav
              aria-label={`${title}: service areas`}
              className="relative mx-4 -mt-24 rounded-[16px] bg-background p-5 shadow-[0_24px_60px_-28px_rgb(23_23_23/0.45)] ring-1 ring-hairline sm:mx-8 sm:p-6 lg:absolute lg:-bottom-10 lg:-left-6 lg:mx-0 lg:mt-0 lg:w-[min(360px,80%)]"
            >
              <p className="m-0 flex items-center justify-between text-[13px] font-semibold text-muted-foreground">
                Included
                <span className="font-mono text-xs text-[#df2022] dark:text-brand">
                  {pad(pillar.groups.length)}
                </span>
              </p>
              <ol className="mt-3 border-t border-hairline">
                {shown.map((group, i) => (
                  <li key={group.id} className="border-b border-hairline">
                    <a
                      href={`#${group.id}`}
                      className={cn(
                        "group flex items-center gap-3 rounded-sm py-2.5 text-[15px] font-medium transition-colors hover:text-[#c81a1c] dark:hover:text-brand",
                        FOCUS,
                      )}
                    >
                      <span className="w-6 shrink-0 font-mono text-xs text-muted-foreground">
                        {pad(i + 1)}
                      </span>
                      <span className="flex-1">{group.name}</span>
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 text-muted-foreground transition-[translate,color] duration-200 group-hover:text-current motion-safe:group-hover:translate-x-0.5"
                      />
                    </a>
                  </li>
                ))}
              </ol>
              {more > 0 ? (
                <a
                  href={`#${servicesId}`}
                  className={cn(
                    "mt-3 inline-flex rounded-sm text-[13px] font-semibold text-muted-foreground hover:text-ink",
                    FOCUS,
                  )}
                >
                  +{more} more
                </a>
              ) : null}
            </nav>
          </div>
        </div>
      </Container>
    </section>
  );
}

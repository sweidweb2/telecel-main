import { LineGlyph } from "../home/line-glyph";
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

export const FOCUS =
  "focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-solid focus-visible:outline-ink";

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function PillarHero({
  pillar,
  title,
  contactHref,
  servicesId,
}: {
  pillar: ServicePillar;
  title: string;
  contactHref: string;
  /** Anchor of the services section. */
  servicesId: string;
}) {
  return (
    <section
      aria-labelledby="pillar-title"
      className="pillar-intro border-b border-hairline bg-surface text-ink"
    >
      <div className="container-site pt-7 pb-10 lg:pb-16">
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

        <div className="mt-8 grid items-center gap-8 lg:mt-10 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h1
              id="pillar-title"
              className="max-w-[18ch] font-heading text-[length:clamp(2.375rem,4.6vw,4rem)] leading-[1.03] font-medium tracking-[-0.03em] text-balance"
            >
              {pillar.headline}
            </h1>
            <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground">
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
                {HOME.hero.primaryCta}
              </a>
            </div>
          </div>

          <div className="pillar-figure" aria-hidden="true">
            <svg
              viewBox="0 0 480 420"
              fill="none"
              className="absolute inset-0 size-full"
            >
              {[150, 178, 206].map((r) => (
                <circle
                  key={r}
                  cx="240"
                  cy="210"
                  r={r}
                  stroke="white"
                  strokeOpacity={r === 178 ? 0.32 : 0.14}
                  strokeDasharray={r === 178 ? "2 6" : undefined}
                />
              ))}
              <path
                d="M 34 210 A206 206 0 0 1 240 4 M 418 210 A178 178 0 0 1 240 388"
                stroke="#ff4646"
                strokeWidth="2"
              />
              {[
                [34, 210],
                [240, 4],
                [418, 210],
                [240, 388],
              ].map(([x, y]) => (
                <circle key={y + ":" + x} cx={x} cy={y} r="4" fill="#ff4545" />
              ))}
            </svg>
            <LineGlyph hero slug={pillar.slug} className="h-[78%] w-[86%]" />
          </div>
        </div>
        <nav aria-label={title + " service areas"} className="pillar-jumps">
          {pillar.groups.map((group, i) => (
            <a key={group.id} href={"#" + group.id}>
              <span aria-hidden="true">{pad(i + 1)}</span>
              {group.name}
              <ArrowRightIcon size={16} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

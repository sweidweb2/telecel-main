import Link from "next/link";
import {
  ArrowUpRightIcon,
  Building2,
  Landmark,
  Network,
  RadioTower,
  type LucideIcon,
} from "lucide-react";

import { marketingChildPath } from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import {
  ROUTE_TARGETS,
  type PillarSlug,
  type SolutionSlug,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/** One mark per audience, shared by the services hub and the solutions pages. */
export const AUDIENCE_ICONS: Record<SolutionSlug, LucideIcon> = {
  "mobile-operators": RadioTower,
  enterprises: Building2,
  "governments-institutions": Landmark,
  "wholesale-aggregators": Network,
};

export const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** Two-digit index, e.g. 01. */
export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * Where an approved route label leads: its pillar page, plus the module
 * anchor when that module is live (held modules fall back to the pillar).
 */
export function routeTarget(
  route: string,
): { pillar: PillarSlug; href: string } | undefined {
  const target = ROUTE_TARGETS[route];
  if (!target) return undefined;
  const live =
    target.anchor &&
    SERVICE_PILLARS[target.pillar].groups.some(
      (group) => group.id === target.anchor,
    );
  return {
    pillar: target.pillar,
    href: `${marketingChildPath(ROUTES.services, target.pillar)}${live ? `#${target.anchor}` : ""}`,
  };
}

/** Small red label above a heading. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[13px] font-semibold tracking-[0.16em] text-brand uppercase",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** The solid ink pill with a white arrow disc (as on the platform hero). */
export function PrimaryCta({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-[54px] items-center justify-between gap-3 rounded-full bg-ink pr-2 pl-6 text-[15px] font-semibold whitespace-nowrap text-background transition-colors duration-200 hover:bg-brand hover:text-brand-foreground sm:justify-center",
        FOCUS_RING,
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="inline-flex size-[38px] items-center justify-center rounded-full bg-background text-ink"
      >
        <ArrowUpRightIcon className="size-[17px] stroke-2 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}

/** Quiet outline pill for the secondary action. */
export function SecondaryCta({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-[54px] items-center justify-center rounded-full border border-ink/25 px-6 text-[15px] font-medium whitespace-nowrap text-ink transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-background",
        FOCUS_RING,
      )}
    >
      {children}
    </Link>
  );
}

/** Section heading scale shared by the solutions pages. */
export const H2 =
  "font-heading text-[length:clamp(1.875rem,3.4vw,2.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-balance";

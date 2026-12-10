import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { marketingChildPath } from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";
import {
  CONTACT,
  HOME,
  PILLAR_ORDER,
  PILLAR_SHORT,
  PLATFORM,
} from "@/constants/text-pack";
import { cn } from "@/lib/utils";

type WhatsNextSectionProps = {
  id?: string;
  className?: string;
};

/** Approved copy only: the platform line and the contact page intro. */
const COLUMNS = [
  {
    title: PLATFORM.headline,
    copy: PLATFORM.lines.commercial,
    link: { label: PLATFORM.title, href: ROUTES.platform },
  },
  {
    title: CONTACT.hero,
    copy: CONTACT.intro,
    link: { label: CONTACT.cta, href: SITE_CTAS.talkToSales.href },
  },
] as const;

/** The approved closing headline, its last two words in red. */
const HEADLINE_WORDS = HOME.final.headline.split(" ");

/**
 * Closing "What's next?" band for the services hub: three ruled columns on
 * night — platform, contact, and a jump-to-service picker in place of a
 * newsletter field.
 */
export function WhatsNextSection({
  id = "whats-next",
  className,
}: WhatsNextSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn(
        "on-night relative overflow-hidden bg-[var(--night)] text-white",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-40 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(227,37,38,0.28),transparent)]"
      />

      <Container className="relative py-16 lg:py-20">
        <h2
          id={titleId}
          className="text-center font-heading text-[length:clamp(2.25rem,4.5vw,3.25rem)] leading-tight font-medium tracking-[-0.02em]"
        >
          {HEADLINE_WORDS.slice(0, -2).join(" ")}{" "}
          <span className="text-[var(--brand-on-night)]">
            {HEADLINE_WORDS.slice(-2).join(" ")}
          </span>
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {COLUMNS.map((column) => (
            <Column key={column.title} title={column.title} copy={column.copy}>
              <Link
                href={column.link.href}
                className="group inline-flex items-center gap-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {column.link.label}
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className="size-4 text-[var(--brand-on-night)] transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                />
              </Link>
            </Column>
          ))}

          <Column title={HOME.pillars.title} copy={HOME.hero.serviceLine}>
            <ul className="flex flex-wrap gap-2">
              {PILLAR_ORDER.map((slug) => (
                <li key={slug}>
                  <Link
                    href={marketingChildPath(ROUTES.services, slug)}
                    className="inline-flex h-10 items-center rounded-full border border-white/25 px-4 text-sm font-medium text-white transition-colors duration-200 hover:border-[#e32526] hover:bg-[#e32526] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    {PILLAR_SHORT[slug]}
                  </Link>
                </li>
              ))}
            </ul>
          </Column>
        </div>
      </Container>
    </section>
  );
}

function Column({
  title,
  copy,
  children,
}: {
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <div className="relative pl-6">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-[var(--brand-on-night)] via-[var(--brand-on-night)]/60 to-transparent"
      />
      <h3 className="font-heading text-[length:clamp(1.5rem,2.2vw,1.875rem)] font-medium tracking-tight">
        {title}
      </h3>
      <p className="mt-3 max-w-[46ch] leading-[1.65] text-white/70">{copy}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}

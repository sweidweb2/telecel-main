import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import { SITE_LEGAL_LINKS, SITE_NAV } from "@/constants/site-nav";
import { BRAND_IDEA } from "@/constants/text-pack";

const LINK =
  "transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * Night footer in three rows: the five service lines as a rate-sheet strip,
 * one line each for buyers and the rest of the site, then the legal line.
 * Kept short so it ends a page instead of becoming one. Social links and
 * legal wording come from Telecel (CMS Site settings); none are invented.
 */
export function SiteFooter() {
  const rest = SITE_NAV.filter(
    (s) =>
      s.href !== ROUTES.home &&
      s.href !== ROUTES.services &&
      s.href !== ROUTES.solutions,
  );

  return (
    <footer className="mt-auto bg-[var(--night)] text-white/60">
      <Container className="py-14 lg:py-16">
        <nav aria-label="Service lines">
          <ul className="grid border-t border-white/20 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_PILLAR_PAGES.map((page) => (
              <li
                key={page.slug}
                className="border-b border-white/10 lg:border-b-0"
              >
                <Link
                  href={marketingChildPath(ROUTES.services, page.slug)}
                  prefetch={false}
                  className={`group block min-h-11 py-4 pr-4 ${LINK}`}
                >
                  <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/40 transition-colors duration-150 group-hover:text-[var(--brand-on-night)]">
                    {SERVICE_PILLARS[page.slug].code}
                  </span>
                  <span className="mt-1.5 block text-sm leading-snug text-white/85 group-hover:text-white">
                    {page.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 grid gap-6 text-sm lg:grid-cols-12">
          <nav aria-label="Solutions" className="lg:col-span-7">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              <li className="flex min-h-11 items-center font-mono text-[0.6875rem] tracking-[0.14em] text-white/40 uppercase">
                Solutions
              </li>
              {SOLUTION_PAGES.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={marketingChildPath(ROUTES.solutions, page.slug)}
                    prefetch={false}
                    className={`inline-flex min-h-11 items-center ${LINK}`}
                  >
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav
            aria-label="Company"
            className="lg:col-span-5 lg:justify-self-end"
          >
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {rest.map((section) => (
                <li key={section.href}>
                  <Link
                    href={section.href}
                    prefetch={false}
                    className={`inline-flex min-h-11 items-center ${LINK}`}
                  >
                    {section.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Logo variant="reversed" size="md" />
            {/* Brand idea, used once as the closing line (text pack, Brand use). */}
            <p className="font-heading text-sm font-medium tracking-tight text-white">
              {BRAND_IDEA}
            </p>
            <p className="text-xs">
              © {new Date().getFullYear()} Telecel Global
            </p>
          </div>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {SITE_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className={`inline-flex min-h-11 items-center text-xs ${LINK}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}

import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import {
  SERVICE_PILLAR_PAGES,
  SOLUTION_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SITE_LEGAL_LINKS, SITE_NAV } from "@/constants/site-nav";
import { BRAND_IDEA } from "@/constants/text-pack";

const LINK =
  "inline-flex min-h-10 items-center text-[15px] text-white/70 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const HEAD = "text-xs font-medium tracking-[0.14em] text-white/45 uppercase";

type Column = { title: string; links: { href: string; label: string }[] };

/**
 * Night footer: the brand column (logo and the "Connecting Energies" closing
 * line) beside Services, Solutions and the rest of the site,
 * then the legal row. Nothing here is invented copy.
 */
export function SiteFooter() {
  const columns: Column[] = [
    {
      title: "Services",
      links: SERVICE_PILLAR_PAGES.map((page) => ({
        href: marketingChildPath(ROUTES.services, page.slug),
        label: page.title,
      })),
    },
    {
      title: "Solutions",
      links: SOLUTION_PAGES.map((page) => ({
        href: marketingChildPath(ROUTES.solutions, page.slug),
        label: page.title,
      })),
    },
    {
      title: "Telecel Global",
      links: SITE_NAV.filter(
        (s) => s.href !== ROUTES.services && s.href !== ROUTES.solutions,
      ).map((s) => ({ href: s.href, label: s.label })),
    },
  ];

  return (
    <footer className="mt-auto border-t border-white/10 bg-[var(--night)] text-white">
      <Container className="pt-16 pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <Logo variant="reversed" size="lg" />
            {/* Brand idea, used once as the closing line (text pack, Brand use). */}
            <p className="mt-6 font-heading text-[1.375rem] font-medium tracking-[-0.01em] text-[#dadada]">
              {BRAND_IDEA}
            </p>
          </div>
          {columns.map((column, i) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className={
                i === 0
                  ? "col-span-2 lg:col-span-3"
                  : i === 1
                    ? "lg:col-span-3"
                    : "lg:col-span-2"
              }
            >
              <p className={HEAD}>{column.title}</p>
              <ul className="mt-5 grid gap-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className={LINK}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/12 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Telecel Global</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6">
            {SITE_LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="inline-flex min-h-10 items-center transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

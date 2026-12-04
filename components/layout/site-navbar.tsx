import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { HeaderSalesCta } from "@/components/layout/header-sales-cta";
import { SiteHeaderShell } from "@/components/layout/site-header-shell";
import { SiteMobileNav } from "@/components/layout/site-mobile-nav";
import { SiteNavDesktop } from "@/components/layout/site-nav-desktop";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS, SITE_NAV } from "@/constants/site-nav";

/**
 * Marketing header shell (Server Component). Interactive pieces are islands:
 * scroll hide/show, desktop active state + mobile Sheet. Nav data comes from
 * the slim `site-nav` → `marketing-pages` catalog, never `page-blueprints`.
 */
export function SiteNavbar() {
  // Contact stays off the bar. Talk to Sales already opens that page.
  const items = SITE_NAV.filter((item) => item.href !== ROUTES.contact);

  return (
    <SiteHeaderShell>
      <Container className="flex h-[72px] items-center gap-6 min-[75rem]:h-[88px]">
        <Link
          href={ROUTES.home}
          aria-label="Telecel Global home"
          className="-m-1 shrink-0 rounded-sm p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Logo size="header" priority className="site-logo-color" />
          <Logo
            size="header"
            variant="reversed"
            priority
            className="site-logo-rev hidden"
          />
        </Link>

        <SiteNavDesktop items={items} />

        <div className="ml-auto hidden items-center gap-3 min-[75rem]:flex">
          <HeaderSalesCta />
        </div>

        <SiteMobileNav
          items={items}
          talkToSales={SITE_CTAS.talkToSales}
          requestDemo={SITE_CTAS.requestDemo}
        />
      </Container>
    </SiteHeaderShell>
  );
}

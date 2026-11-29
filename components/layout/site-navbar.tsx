import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { HeaderSalesCta } from "@/components/layout/header-sales-cta";
import { SiteMobileNav } from "@/components/layout/site-mobile-nav";
import { SiteNavDesktop } from "@/components/layout/site-nav-desktop";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS, SITE_NAV } from "@/constants/site-nav";

/**
 * Marketing header shell (Server Component). Interactive pieces are islands:
 * desktop active state + mobile Sheet. Nav data comes from the slim
 * `site-nav` → `marketing-pages` catalog, never `page-blueprints`.
 */
export function SiteNavbar() {
  return (
    <header className="site-header sticky top-0 z-40 border-b bg-background">
      <Container className="flex h-[72px] items-center gap-8 min-[75rem]:h-[88px]">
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

        <SiteNavDesktop items={SITE_NAV} />

        {/* Brief §02: seven items plus the Talk to Sales button. Staff reach
            the CMS at /login directly. */}
        <div className="ml-auto hidden items-center gap-3 min-[75rem]:flex">
          <HeaderSalesCta />
        </div>

        <SiteMobileNav
          items={SITE_NAV}
          talkToSales={SITE_CTAS.talkToSales}
          requestDemo={SITE_CTAS.requestDemo}
        />
      </Container>
    </header>
  );
}

"use client";

import { usePathname } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";

/** On the homepage the sales form is on the page itself; elsewhere /contact. */
export const HOME_INQUIRY_HASH = "#home-inquiry";

export function salesHref(pathname: string | null) {
  return pathname === ROUTES.home
    ? HOME_INQUIRY_HASH
    : SITE_CTAS.talkToSales.href;
}

/** Header "Talk to Sales" — a plain anchor so a same-page jump moves focus. */
export function HeaderSalesCta() {
  const pathname = usePathname();
  return (
    <a href={salesHref(pathname)} className={buttonVariants({ size: "cta" })}>
      {SITE_CTAS.talkToSales.label}
    </a>
  );
}

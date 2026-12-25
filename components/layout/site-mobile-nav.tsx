"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDownIcon, MenuIcon } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ROUTES } from "@/constants/routes";
import type { SiteNavSection } from "@/constants/site-nav";
import { isNavActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Cta = { label: string; href: string };

type SiteMobileNavProps = {
  items: readonly SiteNavSection[];
  talkToSales: Cta;
  requestDemo: Cta;
};

/**
 * Mobile menu island — Sheet + pathname only.
 * Prefetch off: sheet lists hubs and children; avoid warming every static route.
 */
export function SiteMobileNav({
  items,
  talkToSales,
  requestDemo,
}: SiteMobileNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const pendingJump = useRef(false);
  // the current section starts expanded
  const [expanded, setExpanded] = useState<string | null>(
    () => items.find((item) => isNavActive(pathname, item.href))?.href ?? null,
  );

  return (
    <div className="max-[23rem]:ml-auto min-[75rem]:hidden">
      <Sheet
        open={open}
        onOpenChange={(next) => {
          // reopen on the section you are in
          if (next)
            setExpanded(
              items.find((item) => isNavActive(pathname, item.href))?.href ??
                null,
            );
          setOpen(next);
        }}
        onOpenChangeComplete={(isOpen) => {
          if (isOpen || !pendingJump.current) return;
          pendingJump.current = false;
          // after the dialog has restored focus, land on the page's form
          requestAnimationFrame(() => {
            const target = document.getElementById("home-inquiry");
            if (!target) return;
            history.pushState(null, "", "#home-inquiry");
            target.scrollIntoView();
            target.focus({ preventScroll: true });
          });
        }}
      >
        <SheetTrigger
          className={cn(
            buttonVariants({ variant: "ink-outline", size: "cta" }),
            "px-4 max-sm:px-3",
          )}
          aria-label="Open menu"
        >
          <MenuIcon className="size-5" />
          <span className="hidden sm:inline">Menu</span>
        </SheetTrigger>
        <SheetContent
          side="right"
          className={cn(
            "mobile-sheet on-night !w-full gap-0 p-0 sm:!max-w-none",
            pathname === ROUTES.home &&
              "[--brand-hover:#b5121b] [--primary:#e32526]",
          )}
        >
          <SheetHeader className="h-[72px] flex-row items-center justify-between gap-3 border-b px-5 pr-14">
            <Link
              href={ROUTES.home}
              aria-label="Telecel Global Services home"
              onClick={() => setOpen(false)}
              className="inline-flex shrink-0 items-center"
            >
              <Logo size="md" variant="reversed" />
            </Link>
            <SheetTitle className="sr-only">Menu</SheetTitle>
          </SheetHeader>
          <nav
            aria-label="Primary"
            className="flex flex-1 flex-col overflow-y-auto px-5"
          >
            {items.map((item) => {
              const isExpanded = expanded === item.href;
              const panelId = `m-${item.href.replace(/\W+/g, "")}`;
              return (
                <div key={item.href} className="border-b">
                  {item.children?.length ? (
                    <>
                      <div className="flex items-center gap-3">
                        <Link
                          href={item.href}
                          prefetch={false}
                          onClick={() => setOpen(false)}
                          aria-current={
                            pathname === item.href ? "page" : undefined
                          }
                          className="flex min-h-16 flex-1 items-center font-heading text-[22px] font-medium text-ink aria-[current=page]:text-[#ff6668]"
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          aria-label={item.label + " submenu"}
                          onClick={() =>
                            setExpanded(isExpanded ? null : item.href)
                          }
                          data-active={
                            isNavActive(pathname, item.href)
                              ? "true"
                              : undefined
                          }
                          className="grid size-11 place-items-center rounded-full border border-white/20 text-white aria-expanded:border-white/50 aria-expanded:bg-white/10"
                        >
                          <ChevronDownIcon
                            aria-hidden="true"
                            className={cn(
                              "size-5 transition-transform duration-200",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </button>
                      </div>
                      <ul
                        id={panelId}
                        hidden={!isExpanded}
                        className="mb-5 border-l-2 border-brand pl-4"
                      >
                        {item.children
                          .filter(
                            (child) =>
                              child.href !== item.href ||
                              child.label !== item.label,
                          )
                          .map((child) => (
                            <li key={child.href + child.label}>
                              <Link
                                href={child.href}
                                prefetch={false}
                                onClick={() => setOpen(false)}
                                aria-current={
                                  pathname === child.href ? "page" : undefined
                                }
                                className="flex min-h-11 items-center text-base text-ink/75 hover:text-ink aria-[current=page]:font-medium aria-[current=page]:text-brand"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      prefetch={false}
                      onClick={() => setOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="flex min-h-14 items-center font-heading text-[22px] font-medium tracking-[-0.01em] text-ink aria-[current=page]:text-brand"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="grid shrink-0 gap-3 border-t p-5 min-[23rem]:grid-cols-2 min-[23rem]:[&_a]:px-2">
            {pathname === ROUTES.home ? (
              <a
                href="#home-inquiry"
                onClick={(event) => {
                  event.preventDefault();
                  pendingJump.current = true;
                  setOpen(false);
                }}
                className={buttonVariants({ size: "cta" })}
              >
                {talkToSales.label}
              </a>
            ) : (
              <Link
                href={talkToSales.href}
                prefetch={false}
                onClick={() => setOpen(false)}
                className={buttonVariants({ size: "cta" })}
              >
                {talkToSales.label}
              </Link>
            )}
            <Link
              href={requestDemo.href}
              prefetch={false}
              onClick={() => setOpen(false)}
              className={buttonVariants({
                size: "cta",
                variant: "ink-outline",
              })}
            >
              {requestDemo.label}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

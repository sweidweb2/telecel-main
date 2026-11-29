"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";

import { ROUTES } from "@/constants/routes";
import type { SiteNavSection } from "@/constants/site-nav";
import {
  PILLARS,
  PILLAR_ORDER,
  SITEMAP_SERVICES,
  showHeld,
  type PillarSlug,
} from "@/constants/text-pack";
import { isNavActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

type SiteNavDesktopProps = {
  items: readonly SiteNavSection[];
};

/** Same anchor ids as the pillar page modules (constants/service-pillars). */
function anchorId(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const HELD = new Set(
  PILLAR_ORDER.flatMap((slug) =>
    PILLARS[slug].services.filter((s) => s.hold).map((s) => s.name),
  ),
);

/** Sitemap sub-services shown under a pillar; fully held entries hide in production. */
function sitemapEntries(slug: PillarSlug) {
  return SITEMAP_SERVICES[slug].filter(
    (group) => showHeld || group.services.some((name) => !HELD.has(name)),
  );
}

const CLOSE_DELAY = 140;

/**
 * Desktop primary navigation (brief §05): seven items, each opening a
 * keyboard-operable mega menu with the approved second level. Hover opens
 * it; the chevron button toggles it (Enter/Space/ArrowDown); Escape closes
 * and returns focus; leaving with Tab closes it.
 */
export function SiteNavDesktop({ items }: SiteNavDesktopProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);

  // route change closes the menu (deferred: no sync setState in the effect)
  useEffect(() => {
    const id = window.setTimeout(() => setOpen(null), 0);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function openNow(key: string) {
    window.clearTimeout(closeTimer.current);
    setOpen(key);
  }

  function closeSoon() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), CLOSE_DELAY);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>, key: string) {
    if (event.key === "Escape" && open === key) {
      event.preventDefault();
      setOpen(null);
      document
        .querySelector<HTMLButtonElement>(`[data-menu-button="${key}"]`)
        ?.focus();
    }
  }

  return (
    <nav
      ref={navRef}
      aria-label="Primary"
      className="hidden flex-1 items-center justify-center gap-1 min-[75rem]:flex"
    >
      {items.map((item) => {
        const active = isNavActive(pathname, item.href);
        const key = item.href;
        const isOpen = open === key;
        const panelId = `mega-${key.replace(/\W+/g, "") || "home"}`;
        const hasMenu = Boolean(item.children?.length);

        return (
          <div
            key={key}
            className="flex items-center"
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && hasMenu) openNow(key);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") closeSoon();
            }}
            onKeyDown={(e) => onKeyDown(e, key)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                if (open === key) setOpen(null);
              }
            }}
          >
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-2 pl-2.5 text-[15px] font-medium text-ink/80 transition-colors duration-150 hover:text-ink",
                !hasMenu && "pr-2.5",
                "after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-150",
                "hover:after:scale-x-100",
                (active || isOpen) && "text-ink after:scale-x-100",
              )}
            >
              {item.label}
            </Link>
            {hasMenu ? (
              <button
                type="button"
                data-menu-button={key}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={`${item.label} menu`}
                onClick={() => (isOpen ? setOpen(null) : openNow(key))}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    openNow(key);
                    requestAnimationFrame(() =>
                      document
                        .querySelector<HTMLElement>(`#${panelId} a`)
                        ?.focus(),
                    );
                  }
                }}
                className="grid size-7 place-items-center rounded-sm text-ink/60 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-ring"
              >
                <ChevronDownIcon
                  aria-hidden="true"
                  className={cn(
                    "size-3.5 transition-transform duration-200",
                    isOpen && "rotate-180",
                  )}
                />
              </button>
            ) : null}
            {hasMenu ? (
              <div
                id={panelId}
                hidden={!isOpen}
                onClick={(e) => {
                  if ((e.target as Element).closest("a")) setOpen(null);
                }}
                className="mega-panel absolute inset-x-0 top-full border-t border-b bg-background text-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.45)]"
              >
                <MegaPanel item={item} />
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

function MegaPanel({ item }: { item: SiteNavSection }) {
  const children = item.children ?? [];
  const isServices = item.href === ROUTES.services;

  return (
    <div className="mx-auto grid w-full max-w-[90rem] gap-10 px-6 py-8 lg:grid-cols-12 xl:px-10">
      <div className="lg:col-span-3">
        <Link
          href={item.href}
          className="group inline-flex items-center gap-2 font-heading text-2xl font-medium tracking-tight hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {item.label}
          <ArrowRightIcon
            aria-hidden="true"
            className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1"
          />
        </Link>
      </div>
      {isServices ? (
        <ul className="grid gap-x-6 gap-y-8 lg:col-span-9 lg:grid-cols-5">
          {PILLAR_ORDER.map((slug) => {
            const pillar = children.find((c) => c.href.endsWith(`/${slug}`));
            if (!pillar) return null;
            return (
              <li key={slug}>
                <Link
                  href={pillar.href}
                  className="block border-t border-ink pt-3 text-sm font-semibold leading-snug hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {pillar.label}
                </Link>
                <ul className="mt-3 grid gap-1.5">
                  {sitemapEntries(slug).map((group) => (
                    <li key={group.name}>
                      <Link
                        href={`${pillar.href}#${anchorId(group.name)}`}
                        className="text-[13px] leading-snug text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        {group.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="grid content-start gap-x-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
          {children.map((child) => (
            <li key={child.href + child.label}>
              <Link
                href={child.href}
                className="group flex min-h-12 items-center justify-between gap-4 border-t py-3 text-[15px] font-medium transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {child.label}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:text-brand motion-safe:group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

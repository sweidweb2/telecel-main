"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightIcon, ChevronDownIcon } from "lucide-react";

import { HEADER_HIDDEN_EVENT } from "@/components/layout/site-header-shell";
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
import { subscribeScroll } from "@/lib/scroll-store";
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

/** Sitemap sub-services under a pillar; fully held entries hide in production. */
function sitemapEntries(slug: PillarSlug) {
  return SITEMAP_SERVICES[slug].filter(
    (group) => showHeld || group.services.some((name) => !HELD.has(name)),
  );
}

const CLOSE_DELAY = 140;
const OPEN_DELAY = 150;

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** The chevron's ring sits inside its own box, clear of the label. */
const CHEVRON_FOCUS =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

/**
 * Desktop primary navigation (brief §05): seven items, each opening the
 * approved second level. Services opens a full-width mega panel on the page
 * grid; the others open a compact dropdown under their item. Hover opens;
 * the chevron button toggles (Enter/Space/ArrowDown); Escape closes and
 * returns focus; leaving with Tab, clicking outside or scrolling away closes.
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
    const startY = window.scrollY;
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(null);
    }
    function onScroll(y: number) {
      if (Math.abs(y - startY) > 80) setOpen(null);
    }
    document.addEventListener("pointerdown", onPointerDown);
    function onHeaderHidden() {
      setOpen(null);
    }
    const unsubscribe = subscribeScroll(onScroll);
    window.addEventListener(HEADER_HIDDEN_EVENT, onHeaderHidden);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      unsubscribe();
      window.removeEventListener(HEADER_HIDDEN_EVENT, onHeaderHidden);
    };
  }, [open]);

  function openNow(key: string) {
    window.clearTimeout(closeTimer.current);
    setOpen(key);
  }

  /** Hover intent: a short pause before opening, so passing over items
   * does not flash menus open; once a menu is open, neighbours open at once. */
  function openSoon(key: string) {
    window.clearTimeout(closeTimer.current);
    if (open) return setOpen(key);
    closeTimer.current = window.setTimeout(() => setOpen(key), OPEN_DELAY);
  }

  function closeSoon() {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      // keyboard focus inside the menu keeps it open; blur or Escape closes
      if (navRef.current?.contains(document.activeElement)) return;
      setOpen(null);
    }, CLOSE_DELAY);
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
      {/* Scrim under an open menu: the page recedes, the panel leads. */}
      <div
        aria-hidden="true"
        data-open={open ? "true" : "false"}
        className={cn(
          "nav-scrim pointer-events-none fixed inset-x-0 top-[var(--header-height)] bottom-0 -z-10",
          // the full panel takes the page; a short list only dims it
          open === ROUTES.services
            ? "bg-black/60 backdrop-blur-md"
            : "bg-black/40 backdrop-blur-[4px]",
        )}
      />
      {items.map((item) => {
        const active = isNavActive(pathname, item.href);
        const key = item.href;
        const isOpen = open === key;
        const panelId = `menu-${key.replace(/\W+/g, "") || "home"}`;
        const hasMenu = Boolean(item.children?.length);
        const mega = item.href === ROUTES.services;
        const alignRight = items.indexOf(item) >= items.length - 2;
        const lit = open ? isOpen : active;

        return (
          <div
            key={key}
            className={cn("flex items-center", !mega && "relative")}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && hasMenu) openSoon(key);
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
                "relative py-2 pl-2 text-sm font-medium whitespace-nowrap text-ink/75 min-[84rem]:pl-2.5 min-[84rem]:text-[15px] transition-colors duration-150 hover:text-ink",
                !hasMenu && "pr-2 min-[84rem]:pr-2.5",
                "after:absolute after:inset-x-2.5 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-200",
                lit && "text-ink after:scale-x-100",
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
                className={cn(
                  "ml-0.5 grid size-7 shrink-0 place-items-center min-[84rem]:ml-1 rounded-sm text-ink/55 transition-colors hover:text-ink",
                  CHEVRON_FOCUS,
                )}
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
                data-open={isOpen ? "true" : "false"}
                onClick={(e) => {
                  if ((e.target as Element).closest("a")) setOpen(null);
                }}
                className={cn(
                  "nav-panel absolute bg-background text-foreground",
                  mega
                    ? "inset-x-0 top-full border-t border-b"
                    : cn(
                        "top-[calc(100%+26px)] w-[min(22rem,calc(100vw-40px))] rounded-b-2xl",
                        alignRight ? "-right-3" : "-left-3",
                      ) +
                        "  border border-t-0 shadow-[0_24px_48px_-20px_rgb(0_0_0/0.55)] before:absolute before:inset-x-0 before:-top-[26px] before:h-[26px] before:content-['']",
                )}
              >
                {mega ? (
                  <ServicesPanel item={item} />
                ) : (
                  <ListPanel item={item} />
                )}
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}

function ServicesPanel({ item }: { item: SiteNavSection }) {
  const children = item.children ?? [];
  return (
    <div className="container-site max-h-[calc(100dvh-var(--header-height)-16px)] overflow-y-auto overscroll-contain py-8">
      <Link
        href={item.href}
        className={cn(
          "group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
          FOCUS,
        )}
      >
        {item.label}
        <ArrowRightIcon
          aria-hidden="true"
          className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
        />
      </Link>
      <ul className="mt-6 grid grid-cols-5 gap-6">
        {PILLAR_ORDER.map((slug) => {
          const pillar = children.find((c) => c.href.endsWith(`/${slug}`));
          if (!pillar) return null;
          return (
            <li key={slug}>
              <Link
                href={pillar.href}
                className={cn(
                  "group flex min-h-14 items-start border-b pb-3",
                  FOCUS,
                )}
              >
                <span className="text-base leading-snug font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-brand">
                  {pillar.label}
                </span>
              </Link>
              <ul className="mt-2 grid">
                {sitemapEntries(slug).map((group) => (
                  <li key={group.name}>
                    <Link
                      href={`${pillar.href}#${anchorId(group.name)}`}
                      className={cn(
                        "block py-1.5 text-[15px] leading-[1.35] text-foreground/75 transition-colors hover:text-foreground",
                        FOCUS,
                      )}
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
    </div>
  );
}

function ListPanel({ item }: { item: SiteNavSection }) {
  const children = item.children ?? [];
  // the section's own page leads, styled as an overview (like the Services
  // panel), unless one of the children already is that page
  const overview = children.some((c) => c.href === item.href)
    ? null
    : { href: item.href, label: item.label };
  return (
    <div className="p-2">
      {overview ? (
        <Link
          href={overview.href}
          className={cn(
            "group mx-3 mb-2 flex min-h-11 items-center gap-2 border-b text-sm text-muted-foreground transition-colors hover:text-foreground",
            FOCUS,
          )}
        >
          {overview.label}
          <ArrowRightIcon
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
          />
        </Link>
      ) : null}
      <ul>
        {children.map((child) => (
          <li key={child.href + child.label}>
            <Link
              href={child.href}
              className={cn(
                "group flex min-h-12 items-center justify-between gap-4 rounded-lg px-3 text-[15px] font-medium transition-colors hover:bg-accent",
                FOCUS,
              )}
            >
              {child.label}
              <ArrowRightIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-brand opacity-0 transition-[opacity,translate] duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

"use client";

import { useEffect, useRef, type ReactNode } from "react";

import { subscribeScroll } from "@/lib/scroll-store";

/** Pixels of sustained scroll in one direction before we flip hide/show. */
const SCROLL_DISTANCE = 10;
/** Always visible within this distance of the page top. */
const TOP_ZONE = 24;

/** Dispatched on window when the header hides, so open menus can close. */
export const HEADER_HIDDEN_EVENT = "site-header:hidden";

type SiteHeaderShellProps = {
  children: ReactNode;
};

/**
 * Sticky marketing header that slides away on scroll-down and returns on a
 * short scroll-up. Visibility is a data attribute written straight to the
 * element, so scrolling never re-renders React. Keyboard focus reveals it.
 */
export function SiteHeaderShell({ children }: SiteHeaderShellProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;

    let lastY = window.scrollY;
    let anchorY = lastY;
    let direction: "up" | "down" | null = null;
    let hidden = false;

    function setHidden(next: boolean) {
      if (next === hidden || !header) return;
      hidden = next;
      header.dataset.hidden = String(next);
      if (next) window.dispatchEvent(new Event(HEADER_HIDDEN_EVENT));
    }

    const unsubscribe = subscribeScroll((y) => {
      if (y < TOP_ZONE) {
        setHidden(false);
        direction = null;
      } else if (y > lastY) {
        if (direction !== "down") {
          direction = "down";
          anchorY = lastY;
        }
        // never slide away from a control that holds keyboard focus
        if (y - anchorY > SCROLL_DISTANCE && !header?.matches(":focus-within"))
          setHidden(true);
      } else if (y < lastY) {
        if (direction !== "up") {
          direction = "up";
          anchorY = lastY;
        }
        if (anchorY - y > SCROLL_DISTANCE) setHidden(false);
      }
      lastY = y;
    });

    const reveal = () => setHidden(false);
    header.addEventListener("focusin", reveal);

    return () => {
      unsubscribe();
      header.removeEventListener("focusin", reveal);
    };
  }, []);

  return (
    <header
      ref={ref}
      data-hidden="false"
      className="site-header sticky top-0 z-40 border-b bg-background transition-transform duration-300 ease-out motion-reduce:transition-none data-[hidden=true]:pointer-events-none data-[hidden=true]:-translate-y-full"
    >
      {children}
    </header>
  );
}

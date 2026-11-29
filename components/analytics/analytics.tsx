"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

import { HOME } from "@/constants/text-pack";
import { GA_ID, track, type AnalyticsEvent } from "@/lib/analytics";

/** Approved CTA labels; a click on a link with one of these is a CTA click. */
const CTA_LABELS = new Set<string>([
  HOME.hero.primaryCta,
  HOME.hero.secondaryCta,
  HOME.final.primaryCta,
  HOME.final.secondaryCta,
  ...Object.values(HOME.pillars.items).map((item) => item.cta),
  ...Object.values(HOME.solutions.items).map((item) => item.cta),
]);

const CONSENT_KEY = "tg-analytics-consent";

type Consent = "granted" | "denied" | null;

function readConsent(): Consent {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Consent-aware GA4 (brief §05). Nothing loads until NEXT_PUBLIC_GA_ID is set
 * and the visitor accepts. Clicks on elements carrying `data-track` are sent
 * as events, so server components can opt in without client code.
 */
export function Analytics() {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // read stored consent after mount (localStorage is client-only)
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(readConsent());
    setReady(true);
  }, []);

  useEffect(() => {
    if (consent !== "granted") return;
    function onClick(event: MouseEvent) {
      const el = event.target as Element | null;
      const target = el?.closest<HTMLElement>("[data-track]");
      if (target) {
        track(target.dataset.track as AnalyticsEvent, {
          label: target.dataset.trackLabel,
          location: window.location.pathname,
        });
        return;
      }
      const link = el?.closest<HTMLElement>("a, button");
      const label = link?.textContent?.trim() ?? "";
      if (CTA_LABELS.has(label)) {
        track("cta_click", { label, location: window.location.pathname });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [consent]);

  function choose(value: "granted" | "denied") {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch {
      /* storage blocked: keep the choice for this visit only */
    }
    setConsent(value);
  }

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}
      {ready && consent === null ? (
        <div
          role="region"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-[90] mx-auto flex max-w-2xl flex-col gap-3 rounded-2xl border bg-background p-4 text-sm shadow-lg sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-muted-foreground">
            We use analytics cookies to understand how the site is used.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => choose("denied")}
              className="h-10 rounded-md border px-4 font-medium hover:border-ink"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="h-10 rounded-md bg-ink px-4 font-medium text-background"
            >
              Accept
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}

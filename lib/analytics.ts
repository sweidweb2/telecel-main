/**
 * GA4 events required by the developer brief §05: service card click, CTA
 * clicks, form start, validation errors, successful submission and video
 * visibility. Never send personally identifying form values.
 */
export type AnalyticsEvent =
  | "service_card_click"
  | "cta_click"
  | "form_start"
  | "form_validation_error"
  | "generate_lead"
  | "video_visible";

type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";

/** No-op until GA4 is configured and the visitor has consented. */
export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", event, params);
}

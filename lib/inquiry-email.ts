import "server-only";

/**
 * Routes each new inquiry to the right business team by email (developer
 * brief §05/§06: "working form routing to the correct B2B business team").
 * Sent through Resend's HTTP API, so no SDK is needed. Unset keys mean the
 * inquiry is still saved to the dashboard and no email is attempted.
 */

export type InquiryEmail = {
  id: string;
  intent: "sales" | "demo" | "general";
  fullName: string;
  company: string;
  jobRole: string;
  email: string;
  countryCode: string;
  areaOfInterest: string;
  businessNeed: string;
  preferredContactMethod: string;
  sourcePath: string;
};

const INTENT_LABEL: Record<InquiryEmail["intent"], string> = {
  sales: "Talk to Sales",
  demo: "Request a Demo",
  general: "General inquiry",
};

function list(value: string | undefined) {
  return (value ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Only explicitly configured business teams may receive lead data. */
const AREA_RECIPIENTS: Record<string, string> = {
  "cloud-data-centre": "INQUIRY_EMAIL_CLOUD",
  cybersecurity: "INQUIRY_EMAIL_CYBERSECURITY",
  "iot-digital-services": "INQUIRY_EMAIL_IOT",
  "network-enterprise-connectivity": "INQUIRY_EMAIL_NETWORK",
  "interactions-voice-messaging": "INQUIRY_EMAIL_MESSAGING",
  other: "INQUIRY_EMAIL_OTHER",
};
export function recipientsFor(
  intent: InquiryEmail["intent"],
  env: NodeJS.ProcessEnv = process.env,
  area?: string,
): string[] {
  if (area && Object.hasOwn(AREA_RECIPIENTS, area)) {
    const key = AREA_RECIPIENTS[area];
    const team = list(env[key + "_" + intent.toUpperCase()]);
    if (team.length) return team;
    const shared = list(env[key]);
    if (shared.length) return shared;
  }
  const own =
    intent === "demo"
      ? list(env.INQUIRY_EMAIL_DEMO)
      : intent === "general"
        ? list(env.INQUIRY_EMAIL_GENERAL)
        : [];
  return own.length ? own : list(env.INQUIRY_EMAIL_SALES);
}

function escape(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strips CR/LF so user text can never add headers to the subject. */
function oneLine(text: string) {
  return text.replace(/[\r\n]+/g, " ").trim();
}

export function buildInquiryEmail(inquiry: InquiryEmail, siteUrl: string) {
  const label = INTENT_LABEL[inquiry.intent];
  const subject = oneLine(
    `${label}: ${inquiry.company} (${inquiry.fullName})`,
  ).slice(0, 200);
  const link = `${siteUrl.replace(/\/$/, "")}/dashboard/inquiries/${inquiry.id}`;
  const rows: [string, string][] = [
    ["Request", label],
    ["Name", inquiry.fullName],
    ["Company", inquiry.company],
    ["Role", inquiry.jobRole],
    ["Email", inquiry.email],
    ["Country", inquiry.countryCode],
    ["Area of interest", inquiry.areaOfInterest],
    ["Preferred contact", inquiry.preferredContactMethod],
    ["Sent from", inquiry.sourcePath],
  ];
  const text = [
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Business need:",
    inquiry.businessNeed,
    "",
    `Open in the dashboard: ${link}`,
  ].join("\n");
  const html = `<table cellpadding="6" style="font:14px/1.5 Arial,sans-serif;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" style="color:#706f6f;font-weight:normal">${escape(k)}</th><td>${escape(v)}</td></tr>`,
    )
    .join(
      "",
    )}</table><p style="font:14px/1.5 Arial,sans-serif"><strong>Business need</strong><br>${escape(
    inquiry.businessNeed,
  ).replace(
    /\n/g,
    "<br>",
  )}</p><p style="font:14px/1.5 Arial,sans-serif"><a href="${escape(link)}">Open in the dashboard</a></p>`;
  return { subject, text, html };
}

export type SendResult =
  | { ok: true }
  | { ok: false; reason: "not_configured" | "failed"; detail?: string };

export async function sendInquiryEmail(
  inquiry: InquiryEmail,
  env: NodeJS.ProcessEnv = process.env,
  fetcher: typeof fetch = fetch,
): Promise<SendResult> {
  const key = env.RESEND_API_KEY?.trim();
  const from = env.INQUIRY_EMAIL_FROM?.trim();
  const to = recipientsFor(inquiry.intent, env, inquiry.areaOfInterest);
  if (!key || !from || to.length === 0) {
    return { ok: false, reason: "not_configured" };
  }
  const siteUrl = env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const { subject, text, html } = buildInquiryEmail(inquiry, siteUrl);
  try {
    const res = await fetcher("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `inquiry-${inquiry.id}`,
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: inquiry.email,
        subject,
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      return { ok: false, reason: "failed", detail: `HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      reason: "failed",
      detail: error instanceof Error ? error.name : "unknown",
    };
  }
}

import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import {
  buildInquiryEmail,
  recipientsFor,
  sendInquiryEmail,
  type InquiryEmail,
} from "./inquiry-email";

const inquiry: InquiryEmail = {
  id: "abc-123",
  intent: "demo",
  fullName: "Sam <script>",
  company: "Acme\r\nBcc: x@y.z",
  jobRole: "CTO",
  email: "sam@acme.test",
  countryCode: "GB",
  areaOfInterest: "cloud",
  businessNeed: "Line one\nLine two & more",
  preferredContactMethod: "email",
  sourcePath: "/contact",
};

const env = (extra: Record<string, string> = {}) =>
  ({
    RESEND_API_KEY: "re_test",
    INQUIRY_EMAIL_FROM: "Website <web@telecel.test>",
    INQUIRY_EMAIL_SALES: "sales@telecel.test, lead@telecel.test",
    NEXT_PUBLIC_SITE_URL: "https://staging.telecel.test/",
    ...extra,
  }) as unknown as NodeJS.ProcessEnv;

describe("recipientsFor", () => {
  it("routes by area and intent before falling back to a general mailbox", () => {
    const cfg = env({
      INQUIRY_EMAIL_CLOUD: "cloud@example.test",
      INQUIRY_EMAIL_CLOUD_DEMO: "demo-cloud@example.test",
      INQUIRY_EMAIL_DEMO: "demo@example.test",
    });
    expect(recipientsFor("demo", cfg, "cloud-data-centre")).toEqual([
      "demo-cloud@example.test",
    ]);
    expect(recipientsFor("sales", cfg, "cloud-data-centre")).toEqual([
      "cloud@example.test",
    ]);
    expect(recipientsFor("demo", cfg, "cybersecurity")).toEqual([
      "demo@example.test",
    ]);
    expect(recipientsFor("demo", cfg, "__proto__")).toEqual([
      "demo@example.test",
    ]);
  });
  it("uses the intent's own list when set", () => {
    expect(
      recipientsFor("demo", env({ INQUIRY_EMAIL_DEMO: "demo@telecel.test" })),
    ).toEqual(["demo@telecel.test"]);
  });
  it("falls back to sales", () => {
    expect(recipientsFor("general", env())).toEqual([
      "sales@telecel.test",
      "lead@telecel.test",
    ]);
  });
});

describe("buildInquiryEmail", () => {
  it("escapes HTML and keeps the subject on one line", () => {
    const mail = buildInquiryEmail(inquiry, "https://x.test/");
    expect(mail.subject).not.toMatch(/[\r\n]/);
    expect(mail.subject.startsWith("Request a Demo:")).toBe(true);
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).toContain("&lt;script&gt;");
    expect(mail.html).toContain("Line one<br>Line two &amp; more");
    expect(mail.text).toContain("https://x.test/dashboard/inquiries/abc-123");
  });
});

describe("sendInquiryEmail", () => {
  it("skips when not configured", async () => {
    const fetcher = vi.fn();
    const res = await sendInquiryEmail(
      inquiry,
      {} as NodeJS.ProcessEnv,
      fetcher,
    );
    expect(res).toEqual({ ok: false, reason: "not_configured" });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("posts to Resend with reply-to and an idempotency key", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response("{}"));
    const res = await sendInquiryEmail(inquiry, env(), fetcher);
    expect(res).toEqual({ ok: true });
    const [url, init] = fetcher.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    expect(init.headers["Idempotency-Key"]).toBe("inquiry-abc-123");
    const body = JSON.parse(init.body);
    expect(body.reply_to).toBe("sam@acme.test");
    expect(body.to).toEqual(["sales@telecel.test", "lead@telecel.test"]);
  });

  it("reports provider errors", async () => {
    const fetcher = vi
      .fn()
      .mockResolvedValue(new Response("no", { status: 422 }));
    expect(await sendInquiryEmail(inquiry, env(), fetcher)).toEqual({
      ok: false,
      reason: "failed",
      detail: "HTTP 422",
    });
  });
});

import { getPageContent } from "@/data/page-content";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/marketing/contact-form";
import { AREA_OF_INTEREST_OPTIONS } from "@/constants/inquiries";
import { ROUTES } from "@/constants/routes";
import { CONTACT } from "@/constants/text-pack";
import { buildMarketingMetadata } from "@/lib/seo/marketing-metadata";
import type { InquiryIntent } from "@/types/inquiry";

export const metadata = buildMarketingMetadata({
  path: ROUTES.contact,
  title: "Contact",
  description: CONTACT.intro,
});

function resolveIntent(raw: string | undefined): InquiryIntent {
  if (raw === "demo") return "demo";
  return "sales";
}

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const [params, { overview }] = await Promise.all([
    searchParams,
    getPageContent("contact"),
  ]);
  const intentRaw = Array.isArray(params.intent)
    ? params.intent[0]
    : params.intent;
  const intent = resolveIntent(intentRaw);
  const areaRaw = Array.isArray(params.area) ? params.area[0] : params.area;
  const area = AREA_OF_INTEREST_OPTIONS.find(
    (item) => item.value === areaRaw,
  )?.value;
  const needRaw = Array.isArray(params.need) ? params.need[0] : params.need;
  // optional prefilled business need (?need=); plain text, capped
  const need = needRaw ? needRaw.slice(0, 500) : undefined;

  return (
    <main>
      <section className="night-hero contact-stage">
        <Container className="grid items-start gap-8 py-10 lg:grid-cols-12 lg:py-16">
          <div className="on-night text-white lg:sticky lg:top-32 lg:col-span-5 lg:pr-8">
            <p className="signal-label uppercase">Contact</p>
            <h1 className="mt-6 max-w-[16ch] font-heading text-[length:clamp(2.125rem,4vw,3.5rem)] leading-[1.04] font-medium tracking-[-0.02em] text-balance">
              {overview.hero}
            </h1>
            <p className="mt-6 max-w-[40ch] leading-7 text-white/70">
              {overview.intro}
            </p>
            {/* where a request is routed: the approved categories */}
            <ul className="mt-8 grid max-w-sm grid-cols-1 gap-y-3 border-l border-white/25 pl-4">
              {CONTACT.routing.map((category) => (
                <li
                  key={category}
                  className="flex items-center gap-3 text-sm text-white/90"
                >
                  <span
                    aria-hidden="true"
                    className="size-1.5 bg-[var(--brand-on-night)]"
                  />
                  {category}
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-panel lg:col-span-7">
            <ContactForm
              key={`${intent}-${area ?? ""}`}
              defaultIntent={intent}
              defaultArea={area}
              defaultNeed={need}
            />
          </div>
        </Container>
      </section>
    </main>
  );
}

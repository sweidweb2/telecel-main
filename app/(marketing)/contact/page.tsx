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
  const params = await searchParams;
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
      <section className="night-hero border-b bg-surface lg:bg-[linear-gradient(90deg,var(--night)_0_41.66%,var(--surface)_41.66%)]">
        <Container className="grid lg:grid-cols-12">
          <div className="on-night -mx-5 bg-[var(--night)] px-5 py-12 text-white sm:-mx-6 sm:px-6 lg:col-span-5 lg:mx-0 lg:bg-transparent lg:py-20 lg:pr-12 lg:pl-0">
            <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/55 uppercase">
              Contact
            </p>
            <h1 className="mt-6 max-w-[16ch] font-heading text-[length:clamp(2.125rem,4vw,3.5rem)] leading-[1.04] font-medium tracking-[-0.02em] text-balance">
              {CONTACT.hero}
            </h1>
            <p className="mt-6 max-w-[40ch] leading-7 text-white/70">
              {CONTACT.intro}
            </p>
            {/* where a request is routed: the approved categories */}
            <ul className="mt-10 max-w-sm border-t border-white/15">
              {CONTACT.routing.map((category) => (
                <li
                  key={category}
                  className="flex items-center gap-3 border-b border-white/15 py-3 text-sm text-white/80"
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
          <div className="py-10 lg:col-span-7 lg:py-20 lg:pl-12">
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

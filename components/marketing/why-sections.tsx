import { Container } from "@/components/layout/container";
import {
  PLACEHOLDER_PARTNERS,
  PlaceholderLogo,
} from "@/components/marketing/placeholder-logos";
import { WHY } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Why Telecel Global, Partners & Ecosystem: approved copy with placeholder
 * partner logos, held until legal and commercial clearance (the page gates
 * it, so none of this reaches production).
 */

const H2 =
  "mt-4 font-heading text-[length:clamp(1.75rem,2.8vw,2.625rem)] leading-[1.1] font-medium tracking-[-0.025em]";

/** 5 · Partners & Ecosystem: held until legal and commercial clearance. */
export function WhyPartners() {
  return (
    <section
      id="partners"
      aria-labelledby="why-partners"
      className="scroll-mt-28 border-t border-hairline bg-surface"
    >
      <Container className="py-20 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <div className="max-w-[40rem]">
            <p
              className="inline-flex rounded-full border border-dashed border-brand px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.12em] text-brand uppercase"
              title={WHY.partners.hold}
            >
              Pending approval
            </p>
            <h2 id="why-partners" className={cn(H2, "text-ink")}>
              {WHY.partners.headline}
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-6 text-ink/75">
              {WHY.partners.intro}
            </p>
          </div>
        </div>
        {/* Placeholder brands until cleared partner marks replace them. */}
        <ul
          aria-label="Partners (placeholder logos)"
          className="mt-14 grid grid-cols-3 gap-x-6 gap-y-10 sm:grid-cols-6 lg:grid-cols-9 lg:gap-y-14"
        >
          {PLACEHOLDER_PARTNERS.map((partner, i) => (
            <li
              key={partner.name}
              className="scroll-rise flex h-16 items-center justify-center px-2"
              style={{ "--i": i % 9 } as React.CSSProperties}
            >
              <PlaceholderLogo {...partner} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

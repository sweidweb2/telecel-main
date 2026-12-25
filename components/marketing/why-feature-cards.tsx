import type { WhyContent } from "@/constants/page-content";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { approvedClaims } from "@/constants/evidence";
import { ROUTES } from "@/constants/routes";
import { SITE_CTAS } from "@/constants/site-nav";
import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Why Telecel Global sections 2 to 4 (Our Approach, Global Reach,
 * Leadership) as large stacked feature cards: each has its own soft
 * gradient, a pill label, title, approved copy and a CTA on the left, and
 * an isometric illustration on the right, straight on the card. Each card keeps
 * its section anchor for the site menu.
 */

type Feature = {
  id: string;
  label: string;
  title: string;
  copy: string;
  cta: { label: string; href: string };
  /**
   * Illustration on the right; `contain` marks an opaque image on white,
   * blended into the tint. Without art the card runs full width.
   */
  art?: { src: string; contain?: boolean };
  /** A coded illustration shown in place of `art`. */
  visual?: React.ReactNode;
  /** Card ground and the pill dot colour. */
  tone: { card: string; dot: string };
  extra?: React.ReactNode;
};

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-ink";

/** The four approach points as one row of white cards. */
function ApproachPoints({ items }: { items: WhyContent["overview"]["items"] }) {
  return (
    <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <li
          key={item.title}
          className="flex flex-col rounded-[20px] bg-background/85 p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
        >
          <span
            aria-hidden="true"
            className="font-heading text-sm font-semibold text-brand"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-8 font-heading text-lg leading-tight font-medium text-ink">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-[1.6] text-muted-foreground">
            {item.copy}
          </p>
        </li>
      ))}
    </ol>
  );
}

function ReachClaims() {
  const claims = approvedClaims();
  if (claims.length === 0) return null;
  return (
    <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-ink/10 pt-6">
      {claims.map((claim) => (
        <div key={claim.id}>
          <dd className="font-heading text-3xl font-medium text-ink">
            {claim.value}
          </dd>
          <dt className="mt-1 text-sm text-muted-foreground">{claim.label}</dt>
        </div>
      ))}
    </dl>
  );
}

function features(content: WhyContent): Feature[] {
  return [
    {
      id: "approach",
      label: "Our Approach",
      title: "Our Approach",
      copy: content.overview.closing,
      cta: SITE_CTAS.talkToSales,
      tone: {
        card: "bg-[linear-gradient(135deg,#fde9e7_0%,#fff6f4_50%,#ffffff_100%)]",
        dot: "bg-brand",
      },
      extra: <ApproachPoints items={content.overview.items} />,
    },
    {
      id: "global-reach",
      label: "Global Reach",
      title: "About Telecel Global",
      copy: content.overview.about,
      cta: { label: HOME.hero.primaryCta, href: ROUTES.services },
      art: {
        src: "/illustrations/global-connectivity-diorama.jpg",
        contain: true,
      },
      tone: {
        card: "bg-[linear-gradient(135deg,#e4eefc_0%,#f4f8ff_50%,#ffffff_100%)]",
        dot: "bg-[#3b6fd8]",
      },
      extra: <ReachClaims />,
    },
    {
      id: "leadership",
      label: "Leadership",
      title: content.leadership.headline,
      copy: content.leadership.intro,
      cta: { label: "Meet the leaders", href: ROUTES.leadership },
      // generated isometric illustration, cut out on a transparent ground
      art: { src: "/illustrations/leadership-isometric.webp" },
      tone: {
        card: "bg-[linear-gradient(135deg,#efe7fb_0%,#f9f5ff_50%,#ffffff_100%)]",
        dot: "bg-[#7c4dd6]",
      },
    },
  ];
}

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const headingId = `why-${feature.id}`;
  const wide = !feature.art && !feature.visual;

  const intro = (
    <div>
      <p className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1.5 text-xs font-medium text-ink shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
        <span
          aria-hidden="true"
          className={cn("size-1.5 rounded-full", feature.tone.dot)}
        />
        {feature.label}
      </p>
      <h2
        id={headingId}
        className="mt-5 max-w-[20ch] font-heading text-[length:clamp(1.75rem,2.8vw,2.5rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
      >
        {feature.title}
      </h2>
      <p className="mt-4 max-w-[54ch] text-[15px] leading-6 text-ink/70">
        {feature.copy}
      </p>
    </div>
  );

  const cta = (
    <Link
      href={feature.cta.href}
      className={cn(
        "group inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-brand px-6 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-brand-hover",
        FOCUS_RING,
      )}
    >
      {feature.cta.label}
      <ArrowRightIcon
        aria-hidden="true"
        className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  );

  return (
    <article
      id={feature.id}
      aria-labelledby={headingId}
      className={cn(
        "scroll-rise scroll-mt-28 rounded-[28px] p-6 sm:p-10 lg:p-14",
        !wide && "grid items-center gap-10 lg:grid-cols-12 lg:gap-14",
        feature.tone.card,
      )}
      style={{ "--i": index } as React.CSSProperties}
    >
      {wide ? (
        <>
          {/* full width: intro with the CTA beside it, extras below */}
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            {intro}
            {cta}
          </div>
          {feature.extra}
        </>
      ) : (
        <>
          <div className="lg:col-span-6">
            {intro}
            {feature.extra}
            <div className="mt-8">{cta}</div>
          </div>

          {/* Decorative: the illustration, straight on the card. */}
          <div className="lg:col-span-6">
            {feature.visual ?? (
              <div className="relative aspect-[4/3]">
                <Image
                  src={feature.art!.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className={cn(
                    "object-contain",
                    // the diorama is a JPG on white: multiply drops the white
                    // into the card's tint so no box shows
                    feature.art!.contain ? "mix-blend-multiply" : "p-4 sm:p-8",
                  )}
                />
              </div>
            )}
          </div>
        </>
      )}
    </article>
  );
}

export function WhyFeatureCards({ content }: { content: WhyContent }) {
  return (
    <Container className="flex flex-col gap-6 pb-20 lg:gap-8 lg:pb-28">
      {features(content).map((feature, i) => (
        <FeatureCard key={feature.id} feature={feature} index={i} />
      ))}
    </Container>
  );
}

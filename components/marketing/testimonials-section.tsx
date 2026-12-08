import { StarIcon } from "lucide-react";

import { Container } from "@/components/layout/container";
import { ProofGlobe } from "@/components/marketing/home/proof-globe";
import {
  TESTIMONIALS,
  TESTIMONIALS_SECTION,
  type Testimonial,
} from "@/constants/testimonials";
import { cn } from "@/lib/utils";

/**
 * Testimonials: on the left a headline (one phrase red, the tail muted) and
 * a customer count with stacked avatars over a faint dotted globe; on the
 * right a stack of quote cards, each with the person, their role in red and
 * a dark star-rating pill. Content is placeholder (constants/testimonials).
 */

/** Soft avatar grounds, picked per person so the stack reads as a crowd. */
const AVATAR_TONES = [
  "bg-brand/15 text-brand",
  "bg-ink/10 text-ink",
  "bg-[#f4d8c6] text-[#7a3b16]",
];

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

function Avatar({
  name,
  tone,
  className,
}: {
  name: string;
  tone: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
        AVATAR_TONES[tone % AVATAR_TONES.length],
        className,
      )}
    >
      {initials(name)}
    </span>
  );
}

function Stars({ rating }: { rating: number }) {
  return (
    <span
      role="img"
      aria-label={`Rated ${rating} out of 5`}
      className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-ink px-2.5 py-1.5"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon
          key={i}
          aria-hidden="true"
          className={cn(
            "size-3",
            i < rating
              ? "fill-white text-white"
              : "fill-white/25 text-white/25",
          )}
        />
      ))}
    </span>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  return (
    <li className="scroll-rise" style={{ "--i": index } as React.CSSProperties}>
      <figure className="rounded-2xl bg-background p-6 shadow-[0_18px_40px_-28px_rgb(23_23_23/0.35)] sm:p-8">
        <blockquote className="text-lg leading-[1.6] text-ink">
          “{testimonial.quote}”
        </blockquote>
        <figcaption className="mt-6 flex items-center justify-between gap-4">
          <span className="flex min-w-0 items-center gap-3">
            <Avatar name={testimonial.name} tone={index} />
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-ink">
                {testimonial.name}
              </span>
              <span className="block truncate text-xs text-brand">
                {testimonial.role}, {testimonial.company}
              </span>
            </span>
          </span>
          <Stars rating={testimonial.rating} />
        </figcaption>
      </figure>
    </li>
  );
}

export function TestimonialsSection() {
  const { eyebrow, headline, proof } = TESTIMONIALS_SECTION;
  return (
    <section
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-surface"
    >
      {/* Decorative: a faint dotted globe behind the headline. */}
      <div className="absolute inset-y-0 left-0 -z-10 w-full opacity-45 lg:w-1/2">
        <ProofGlobe
          className="absolute inset-0"
          palette={{ bg: "#f5f5f3" }}
          params={{ size: 0.95, calmX: 0.5, calmY: 0.5, arcs: 2, glow: 0.2 }}
        />
      </div>

      <Container className="grid gap-12 py-20 lg:grid-cols-2 lg:gap-16 lg:py-28">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="text-[13px] font-medium text-muted-foreground">
            · {eyebrow}
          </p>
          <h2
            id="testimonials-title"
            className="mt-5 max-w-[14ch] font-heading text-[length:clamp(2.5rem,4.6vw,3.75rem)] leading-[1.05] font-medium tracking-[-0.025em] text-ink"
          >
            {headline.lead}{" "}
            <span className="text-brand">{headline.accent}</span>{" "}
            {headline.middle}{" "}
            <span className="text-ink/30">{headline.muted}</span>
          </h2>
          <div className="mt-10 flex items-center gap-4">
            <span className="flex -space-x-3">
              {TESTIMONIALS.map((testimonial, i) => (
                <Avatar
                  key={testimonial.name}
                  name={testimonial.name}
                  tone={i}
                  className="ring-4 ring-surface"
                />
              ))}
            </span>
            <span>
              <span className="block font-heading text-xl font-semibold text-ink">
                {proof.value}
              </span>
              <span className="block text-xs text-muted-foreground">
                {proof.label}
              </span>
            </span>
          </div>
        </div>

        <ul className="flex flex-col gap-5">
          {TESTIMONIALS.map((testimonial, i) => (
            <TestimonialCard
              key={testimonial.name}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </ul>
      </Container>
    </section>
  );
}

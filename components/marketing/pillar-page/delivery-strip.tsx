import type { ReactNode } from "react";

import { HOME } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

import { pad } from "./pillar-hero";

/**
 * The five-step delivery model on every pillar page (brief: "5-step
 * connect/orchestrate/deliver/monitor/optimize strip"), on the night band.
 * Steps sit on one rail; a step lights red on hover. Approved copy only.
 * `children` renders above the strip inside the same band (the held
 * pillar object in dev/staging).
 */
export function DeliveryStrip({
  children,
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  const steps = HOME.delivery.steps;
  return (
    <section
      aria-labelledby="delivery-title"
      className={cn(
        "on-night bg-[var(--night)] px-[clamp(16px,3.6vw,52px)] py-16 text-white lg:py-24",
        className,
      )}
    >
      <div className="mx-auto max-w-[1336px]">
        {children ? <div className="mb-16 lg:mb-20">{children}</div> : null}

        <div className="flex flex-col gap-3">
          <p className="m-0 text-[17px] font-semibold text-[#ff5a5c]">
            Delivery model
          </p>
          <h2
            id="delivery-title"
            className="m-0 max-w-[18ch] font-heading text-[length:clamp(36px,3.8vw,54px)] leading-[1.1] font-medium tracking-[-0.02em]"
          >
            {HOME.delivery.title}
          </h2>
        </div>

        <ol className="relative mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {/* the rail behind the nodes */}
          <span
            aria-hidden="true"
            className="absolute top-[19px] right-[10%] left-[10%] hidden h-px bg-white/15 md:block"
          />
          {steps.map((step, i) => (
            <li
              key={step.key}
              className="group relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
            >
              <span
                className={cn(
                  "relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border font-mono text-xs transition-colors duration-200",
                  i === 0
                    ? "border-[#df2022] bg-[#df2022] text-white"
                    : "border-white/25 bg-[var(--night)] text-white/80 group-hover:border-[#df2022] group-hover:bg-[#df2022] group-hover:text-white",
                )}
              >
                {pad(i + 1)}
              </span>
              <span className="flex flex-col md:mt-6 md:items-center">
                <span className="font-heading text-[22px] leading-tight font-medium">
                  {step.title}
                </span>
                <span className="mt-2 max-w-[28ch] text-[15px] leading-[1.6] text-white/65">
                  {step.copy}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

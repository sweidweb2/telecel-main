import type { ServicePillar } from "@/constants/service-pillars";
import { cn } from "@/lib/utils";

import { pad } from "./pillar-hero";

/** Marks an item held for approval (dev/staging only; hidden in production). */
function HoldBadge({ note }: { note: string }) {
  return (
    <span
      title={note}
      className="ml-3 inline-flex rounded-full border border-dashed border-brand px-2 py-0.5 align-middle font-mono text-[0.625rem] tracking-[0.12em] text-brand uppercase"
    >
      Pending approval
    </span>
  );
}

/**
 * Pillar services as an editorial spec sheet: one anchored row per approved
 * sitemap group (ids match the route links elsewhere), with the detailed
 * approved services beneath it, wording unchanged (brief §02). A red rule
 * draws across a row on hover.
 */
export function PillarServices({
  pillar,
  title,
  id,
  className,
}: {
  pillar: ServicePillar;
  title: string;
  id: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn(
        "scroll-mt-24 px-[clamp(16px,3.6vw,52px)] py-16 text-ink lg:py-24",
        className,
      )}
    >
      <div className="mx-auto max-w-[1336px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <div className="flex flex-col gap-3">
            <p className="m-0 text-[17px] font-semibold text-[#c81a1c] dark:text-brand">
              Services
            </p>
            <h2
              id={`${id}-title`}
              className="m-0 max-w-[20ch] font-heading text-[length:clamp(36px,3.8vw,54px)] leading-[1.1] font-medium tracking-[-0.02em] text-balance"
            >
              {title}
            </h2>
          </div>
          <p className="m-0 mb-2 text-[17px] text-muted-foreground">
            {pillar.subServices.length} services across {pillar.groups.length}{" "}
            areas
          </p>
        </div>

        <ol className="mt-12 border-t border-ink lg:mt-14">
          {pillar.groups.map((group, index) => {
            const single =
              group.items.length === 1 && group.items[0].name === group.name;
            return (
              <li
                key={group.id}
                id={group.id}
                aria-labelledby={`${group.id}-title`}
                className="group/row relative grid scroll-mt-28 gap-x-10 gap-y-5 border-b border-hairline py-9 lg:grid-cols-12 lg:py-11"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -top-px h-[3px] origin-left scale-x-0 bg-[#df2022] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,0.8,0.2,1)] group-hover/row:scale-x-100 motion-reduce:transition-none"
                />
                <div className="flex items-baseline gap-5 lg:col-span-5">
                  <span className="w-8 shrink-0 font-mono text-sm text-[#c81a1c] dark:text-brand">
                    {pad(index + 1)}
                  </span>
                  <h3
                    id={`${group.id}-title`}
                    className="m-0 font-heading text-[length:clamp(24px,2.2vw,30px)] leading-[1.15] font-medium tracking-[-0.015em]"
                  >
                    {group.name}
                    {single && group.items[0].hold ? (
                      <HoldBadge note={group.items[0].hold} />
                    ) : null}
                  </h3>
                </div>

                <div className="pl-[52px] lg:col-span-7 lg:pl-0">
                  {single ? (
                    <p className="m-0 max-w-[60ch] text-[17px] leading-[1.65] text-muted-foreground">
                      {group.items[0].summary}
                    </p>
                  ) : (
                    <dl className="m-0 grid gap-x-8 sm:grid-cols-2">
                      {group.items.map((service) => (
                        <div
                          key={service.name}
                          className="border-t border-hairline py-4 first:border-t-0 first:pt-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0"
                        >
                          <dt className="text-[16px] font-semibold">
                            {service.name}
                            {service.hold ? (
                              <HoldBadge note={service.hold} />
                            ) : null}
                          </dt>
                          <dd className="m-0 mt-1.5 text-[15px] leading-[1.6] text-muted-foreground">
                            {service.summary}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

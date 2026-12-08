"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcwIcon } from "lucide-react";

import type { HomeContent } from "@/constants/page-content";
import { HOME, PLATFORM } from "@/constants/text-pack";
import { cn } from "@/lib/utils";

/**
 * Homepage delivery model as a relay rail: five numbered steps on one line
 * (a vertical line on narrow screens). A red pulse runs from node to node,
 * lighting each step in turn; hovering or focusing a step takes over. A
 * "One managed relationship" bracket spans every step and a dashed loop
 * returns from Optimize to Connect. The pulse only runs while the rail is on
 * screen, and not at all under reduced motion. All copy is approved.
 */

/** "One managed relationship", the second sentence of the operator line. */
const RELATIONSHIP = PLATFORM.lines.operator
  .split(/(?<=\.)\s+/)
  .at(-1)!
  .replace(/\.$/, "");
const TICK_MS = 2600;

type Point = { x: number; y: number };

/** `steps` defaults to the approved text; the homepage passes CMS edits. */
export function DeliveryRail({
  steps: STEPS = HOME.delivery.steps,
}: {
  steps?: HomeContent["delivery"]["steps"];
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [points, setPoints] = useState<Point[]>([]);

  // node centres within the list, re-measured whenever the layout changes
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () =>
      setPoints(
        nodeRefs.current.map((n) =>
          n
            ? {
                x: n.offsetLeft + n.offsetWidth / 2,
                y: n.offsetTop + n.offsetHeight / 2,
              }
            : { x: 0, y: 0 },
        ),
      );
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  // auto-advance while on screen, not held, and motion is allowed
  useEffect(() => {
    const list = listRef.current;
    if (!list || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (entry.isIntersecting)
        timer = window.setInterval(
          () => setActive((i) => (i + 1) % STEPS.length),
          TICK_MS,
        );
    });
    io.observe(list);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, [held, STEPS.length]);

  const first = points[0];
  const last = points[STEPS.length - 1];
  const here = points[active];
  // one row: horizontal rail; otherwise the steps stack and the rail runs down
  const wide = !!first && !!last && Math.abs(first.y - last.y) < 2;

  const take = (i: number) => {
    setHeld(true);
    setActive(i);
  };

  return (
    <div className="relative mt-14 xl:mt-20">
      <ol
        ref={listRef}
        role="list"
        className="relative grid gap-y-10 xl:grid-cols-5 xl:gap-x-8 xl:pr-10"
        onMouseLeave={() => setHeld(false)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setHeld(false);
        }}
      >
        {first && last && here ? (
          <>
            {/* track, red fill to the active step, and the travelling pulse */}
            <span
              aria-hidden="true"
              className="absolute bg-ink/15"
              style={
                wide
                  ? { left: first.x, right: 0, top: first.y - 1, height: 2 }
                  : {
                      left: first.x - 1,
                      width: 2,
                      top: first.y,
                      height: last.y - first.y,
                    }
              }
            />
            <span
              aria-hidden="true"
              className="absolute bg-brand transition-[width,height] duration-1000 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none"
              style={
                wide
                  ? {
                      left: first.x,
                      top: first.y - 1,
                      height: 2,
                      width: here.x - first.x,
                    }
                  : {
                      left: first.x - 1,
                      width: 2,
                      top: first.y,
                      height: here.y - first.y,
                    }
              }
            />
            <span
              aria-hidden="true"
              className="absolute z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand shadow-[0_0_0_6px_rgb(227_37_38/0.15)] transition-[left,top] duration-1000 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none"
              style={{ left: here.x, top: here.y }}
            />
          </>
        ) : null}

        {STEPS.map((step, i) => {
          const on = i === active;
          return (
            <li
              key={step.key}
              tabIndex={0}
              aria-current={on ? "step" : undefined}
              onMouseEnter={() => take(i)}
              onFocus={() => take(i)}
              className="grid cursor-default grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ink focus-visible:outline-solid xl:flex xl:flex-col"
            >
              <span
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                aria-hidden="true"
                className={cn(
                  "z-[1] size-3 self-center justify-self-center rounded-full border-2 transition-colors duration-500 xl:order-2 xl:mt-6 xl:self-start",
                  i < active
                    ? "border-ink bg-ink"
                    : on
                      ? "border-brand bg-brand"
                      : "border-ink/25 bg-surface",
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "font-heading text-4xl leading-none font-medium tracking-[-0.03em] transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--stroke)] xl:order-1 xl:text-6xl",
                  on
                    ? "text-brand [--stroke:var(--brand)]"
                    : "text-transparent [--stroke:rgb(23_23_23/0.22)]",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={cn(
                  "col-start-2 mt-4 font-heading text-2xl font-medium tracking-tight transition-colors duration-500 xl:order-3 xl:mt-7 xl:text-3xl",
                  on ? "text-ink" : "text-ink/55",
                )}
              >
                {step.title}
              </h3>
              <p
                className={cn(
                  "col-start-2 mt-3 max-w-[32ch] leading-7 transition-colors duration-500 xl:order-4",
                  on ? "text-foreground/80" : "text-muted-foreground",
                )}
              >
                {step.copy}
              </p>
            </li>
          );
        })}
      </ol>

      {/* one relationship under every step, and the loop back to Connect */}
      <div className="relative mt-12 hidden xl:block">
        <div className="relative mr-10 h-8 rounded-bl-[14px] border-b-[1.5px] border-l-[1.5px] border-ink">
          <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-surface px-5 font-heading text-lg font-medium whitespace-nowrap">
            {RELATIONSHIP}
          </span>
        </div>
      </div>
      {wide && first ? (
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 hidden w-10 rounded-br-[14px] border-r-2 border-b-2 border-dashed border-brand xl:block"
          style={{ top: first.y }}
        >
          <span className="absolute top-1/2 -right-3 -translate-y-1/2 bg-surface py-1">
            <RotateCcwIcon className="size-5 text-brand" />
          </span>
        </span>
      ) : null}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import {
  SERVICE_PILLAR_PAGES,
  marketingChildPath,
} from "@/constants/marketing-pages";
import { ROUTES } from "@/constants/routes";
import { SERVICE_PILLARS } from "@/constants/service-pillars";
import {
  HOME,
  PILLAR_ORDER,
  PILLAR_SHORT,
  PLATFORM,
  type PillarSlug,
} from "@/constants/text-pack";

/**
 * Services hub, "What we deliver" (design reference: What we deliver,
 * Main.dc.html). A stack of five isometric layers; the selected service's
 * layer slides out to the lower left and turns red, and the details on the
 * left follow it. Styles live under `.wwd` in globals.css.
 */

type Service = {
  slug: PillarSlug;
  name: string;
  /** Short name for the layer labels (from the approved Explore CTAs). */
  short: string;
  description: string;
  bullets: readonly string[];
  href: string;
  cta: string;
};

/**
 * One entry per pillar, in the approved order (top layer first), built only
 * from approved copy: the pillar name, its homepage pillar copy and CTA,
 * and its approved sitemap sub-services (held items are dropped).
 */
const SERVICES: readonly Service[] = PILLAR_ORDER.map((slug) => ({
  slug,
  name: SERVICE_PILLAR_PAGES.find((page) => page.slug === slug)!.title,
  short: PILLAR_SHORT[slug],
  description: HOME.pillars.items[slug].copy,
  bullets: SERVICE_PILLARS[slug].groups.map((group) => group.name),
  href: marketingChildPath(ROUTES.services, slug),
  cta: HOME.pillars.items[slug].cta,
}));

/** Same slab, 12 copies stepped down 2px to build its side faces. */
const SIDE_OFFSETS = [24, 22, 20, 18, 16, 14, 12, 10, 8, 6, 4, 2];
const ISO = "matrix(1.1 .55 -1.1 .55 0 0)";

/** Layer anchor (translate) for services 0–4, top to bottom. */
const LAYER_Y = [120, 184, 248, 312, 376];

/** Line-art mark printed on each layer's top face. */
const MARKS: readonly ReactNode[] = [
  // 0 · Cloud: 4 × 4 grid of tiles
  <>
    <rect x="-70" y="-70" width="29" height="29" rx="5" fill="none" />
    <rect x="-70" y="-33" width="29" height="29" rx="5" fill="none" />
    <rect x="-70" y="4" width="29" height="29" rx="5" fill="none" />
    <rect x="-70" y="41" width="29" height="29" rx="5" fill="none" />
    <rect x="-33" y="-70" width="29" height="29" rx="5" fill="none" />
    <rect x="-33" y="-33" width="29" height="29" rx="5" fill="currentColor" />
    <rect x="-33" y="4" width="29" height="29" rx="5" fill="currentColor" />
    <rect x="-33" y="41" width="29" height="29" rx="5" fill="none" />
    <rect x="4" y="-70" width="29" height="29" rx="5" fill="none" />
    <rect x="4" y="-33" width="29" height="29" rx="5" fill="currentColor" />
    <rect x="4" y="4" width="29" height="29" rx="5" fill="none" />
    <rect x="4" y="41" width="29" height="29" rx="5" fill="currentColor" />
    <rect x="41" y="-70" width="29" height="29" rx="5" fill="none" />
    <rect x="41" y="-33" width="29" height="29" rx="5" fill="none" />
    <rect x="41" y="4" width="29" height="29" rx="5" fill="none" />
    <rect x="41" y="41" width="29" height="29" rx="5" fill="none" />
  </>,
  // 1 · Cybersecurity: nested squares with a keyhole
  <>
    <rect x="-76" y="-76" width="152" height="152" rx="28" fill="none" />
    <rect x="-54" y="-54" width="108" height="108" rx="22" fill="none" />
    <rect x="-32" y="-32" width="64" height="64" rx="16" fill="none" />
    <circle cx="0" cy="-5" r="8" fill="currentColor" />
    <path d="M-4 0h8l4 18h-16z" fill="currentColor" />
  </>,
  // 2 · Digital Services: app-tile layout
  <>
    <rect x="-74" y="-74" width="88" height="66" rx="5" fill="none" />
    <rect x="24" y="-74" width="50" height="28" rx="5" fill="none" />
    <rect x="24" y="-36" width="50" height="28" rx="5" fill="currentColor" />
    <rect x="-74" y="2" width="40" height="72" rx="5" fill="currentColor" />
    <rect x="-24" y="2" width="98" height="32" rx="5" fill="none" />
    <rect x="-24" y="44" width="44" height="30" rx="5" fill="none" />
    <rect x="30" y="44" width="44" height="30" rx="5" fill="none" />
  </>,
  // 3 · Connectivity: hub with five links in a ring
  <>
    <path d="M0 0Q8 -39 -70 -55" fill="none" />
    <path d="M0 0Q-35 -10 -55 60" fill="none" />
    <path d="M0 0Q38 12 62 -64" fill="none" />
    <path d="M0 0Q6 32 70 20" fill="none" />
    <path d="M0 0Q-25 22 20 72" fill="none" />
    <circle cx="0" cy="0" r="84" fill="none" />
    <circle cx="0" cy="0" r="20" fill="none" />
    <circle cx="-70" cy="-55" r="7" fill="currentColor" />
    <circle cx="-55" cy="60" r="7" fill="currentColor" />
    <circle cx="0" cy="0" r="7" fill="currentColor" />
    <circle cx="62" cy="-64" r="7" fill="currentColor" />
    <circle cx="70" cy="20" r="7" fill="currentColor" />
    <circle cx="20" cy="72" r="7" fill="currentColor" />
  </>,
  // 4 · Interactions: two speech bubbles
  <>
    <path
      d="M-70 -72h86a14 14 0 0 1 14 14v46a14 14 0 0 1 -14 14h-56l-22 22v-22h-8a14 14 0 0 1 -14 -14v-46a14 14 0 0 1 14 -14z"
      fill="none"
    />
    <path
      d="M44 -10h22a14 14 0 0 1 14 14v46a14 14 0 0 1 -14 14h-6v20l-20 -20h-52a14 14 0 0 1 -14 -14v-34"
      fill="none"
    />
    <circle cx="-52" cy="-35" r="6" fill="currentColor" />
    <circle cx="-27" cy="-35" r="6" fill="currentColor" />
    <circle cx="-2" cy="-35" r="6" fill="currentColor" />
  </>,
];

function layerLook(on: boolean) {
  return on
    ? {
        move: "translate(-130px, 65px)",
        rail: "90,77",
        lead: "#e42527",
        side: "url(#wwd-sr)",
        top: "url(#wwd-tr)",
        edge: "#ff7a75",
        mark: "#ffffff",
      }
    : {
        move: "translate(0px, 0px)",
        rail: "214,12",
        lead: "#bcbdb9",
        side: "url(#wwd-sd)",
        top: "url(#wwd-td)",
        edge: "#54575e",
        mark: "#858992",
      };
}

export function ServicesDeliver() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number, focus = false) {
    setActive(index);
    if (focus) tabs.current[index]?.focus();
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = SERVICES.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  }

  return (
    <section className="wwd" aria-labelledby="wwd-title">
      <div className="wwd-inner">
        <p className="wwd-eyebrow">What we deliver</p>
        <h2 id="wwd-title" className="wwd-title">
          {PLATFORM.lines.primary}
        </h2>

        <div className="wwd-grid">
          {/* All panels share one cell so the section keeps the height of
              the longest one whichever service is selected. */}
          <div className="wwd-detail">
            {SERVICES.map((service, i) => (
              <div
                key={service.slug}
                id={`wwd-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`wwd-tab-${i}`}
                className="wwd-panel"
                data-active={i === active || undefined}
                inert={i !== active}
              >
                <h3 className="wwd-name">{service.name}</h3>
                <p className="wwd-text">{service.description}</p>
                <ul className="wwd-points">
                  {service.bullets.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <Link href={service.href} className="wwd-cta">
                  {service.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="wwd-stage">
            <svg className="wwd-art" viewBox="0 0 640 590" aria-hidden="true">
              <defs>
                <linearGradient id="wwd-sd" x1="0" y1="1" x2="1" y2="0">
                  <stop offset=".5" stopColor="#141518" />
                  <stop offset=".5" stopColor="#090a0b" />
                </linearGradient>
                <linearGradient id="wwd-sr" x1="0" y1="1" x2="1" y2="0">
                  <stop offset=".5" stopColor="#b3171a" />
                  <stop offset=".5" stopColor="#870e11" />
                </linearGradient>
                <linearGradient id="wwd-td" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#36383d" />
                  <stop offset="1" stopColor="#1e1f23" />
                </linearGradient>
                <linearGradient id="wwd-tr" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f03a37" />
                  <stop offset="1" stopColor="#dc1f22" />
                </linearGradient>
                <g id="wwd-slab">
                  {SIDE_OFFSETS.map((dy) => (
                    <rect
                      key={dy}
                      x="-100"
                      y="-100"
                      width="200"
                      height="200"
                      rx="13"
                      transform={`matrix(1.1 .55 -1.1 .55 0 ${dy})`}
                    />
                  ))}
                </g>
              </defs>

              <g transform="translate(348 432)">
                <rect
                  x="-100"
                  y="-100"
                  width="200"
                  height="200"
                  rx="13"
                  transform={ISO}
                  fill="#e3e3df"
                />
              </g>

              {/* Bottom layer first so upper layers paint over it. */}
              {[4, 3, 2, 1, 0].map((i) => {
                const look = layerLook(i === active);
                return (
                  <g key={i} transform={`translate(360 ${LAYER_Y[i]})`}>
                    <polyline
                      className="wwd-lead"
                      points={`280,12 214,12 ${look.rail}`}
                      fill="none"
                      stroke={look.lead}
                      strokeWidth="1.5"
                    />
                    <g
                      className="wwd-slab"
                      style={{ transform: look.move }}
                      onClick={() => select(i)}
                    >
                      <use href="#wwd-slab" fill={look.side} />
                      <rect
                        x="-100"
                        y="-100"
                        width="200"
                        height="200"
                        rx="13"
                        transform={ISO}
                        fill={look.top}
                        stroke={look.edge}
                        strokeWidth="1"
                      />
                      <g
                        transform={ISO}
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        style={{ color: look.mark }}
                      >
                        {MARKS[i]}
                      </g>
                    </g>
                  </g>
                );
              })}
            </svg>

            <div
              className="wwd-nav"
              role="tablist"
              aria-label="Services"
              aria-orientation="vertical"
            >
              {SERVICES.map((service, i) => (
                <button
                  key={service.slug}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  id={`wwd-tab-${i}`}
                  role="tab"
                  aria-selected={i === active}
                  aria-controls={`wwd-panel-${i}`}
                  tabIndex={i === active ? 0 : -1}
                  className="wwd-svc"
                  data-label={service.short}
                  onClick={() => select(i)}
                  onKeyDown={(event) => onKeyDown(event, i)}
                >
                  {service.short}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

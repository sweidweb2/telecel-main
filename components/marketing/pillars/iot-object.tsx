"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  ClapperboardIcon,
  LayersIcon,
  PlaneIcon,
  WalletIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { RenderDefs } from "./render-kit";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const BORDER_AT = 50;

type DeviceKey = "meter" | "tracker" | "vehicle";

const DEVICES: ReadonlyArray<{ key: DeviceKey; label: string; noun: string }> =
  [
    { key: "meter", label: "Meter", noun: "meter" },
    { key: "tracker", label: "Tracker", noun: "tracker" },
    { key: "vehicle", label: "Vehicle", noun: "vehicle" },
  ];

/** Provision → Connect → Monitor → Bill. `at` is where a step button parks the device. */
const STEPS: ReadonlyArray<{
  key: string;
  name: string;
  at: number;
  copy: (noun: string) => string;
}> = [
  {
    key: "provision",
    name: "Provision",
    at: 12,
    copy: (noun) =>
      `The ${noun}'s SIM is issued and activated against its profile before the device ships.`,
  },
  {
    key: "connect",
    name: "Connect",
    at: 37,
    copy: (noun) =>
      `On the home network the ${noun} attaches and opens its data session to your application.`,
  },
  {
    key: "monitor",
    name: "Monitor",
    at: 63,
    copy: (noun) =>
      `Across the border the SIM attaches to a partner network. The ${noun}'s session to your application stays up, and its status and usage stay in one view.`,
  },
  {
    key: "bill",
    name: "Bill",
    at: 88,
    copy: (noun) =>
      `Usage on both networks is rated against the same SIM, so the ${noun} has one bill, not one per network.`,
  },
];

const STEP_COUNT = STEPS.length;

/** The rest of the IoT & Digital Services pillar (names from service-pillars). */
const OTHER_SERVICES: ReadonlyArray<{
  name: string;
  icon: LucideIcon;
  copy: string;
}> = [
  {
    name: "Telecom VAS",
    icon: LayersIcon,
    copy: "Value-added services operators sell to their own subscribers, charged to the subscriber's mobile account.",
  },
  {
    name: "Fintech",
    icon: WalletIcon,
    copy: "Payment and financial services that reach people through the mobile number they already have.",
  },
  {
    name: "Digital content",
    icon: ClapperboardIcon,
    copy: "Content services distributed through operator channels and charged to airtime or the monthly bill.",
  },
  {
    name: "Travel eSIM",
    icon: PlaneIcon,
    copy: "Travellers load a data profile onto their phone and use it abroad, with no physical SIM swap.",
  },
];

const OTHER_COUNT = OTHER_SERVICES.length;

const TABS = [
  { key: "iot", label: "IoT across the border", short: "IoT" },
  { key: "other", label: "Other digital services", short: "Other services" },
] as const;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const MONO =
  "font-mono text-[0.6875rem] uppercase tracking-[0.14em] leading-none";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function stageFor(pos: number) {
  return Math.min(STEP_COUNT - 1, Math.floor(pos / (100 / STEP_COUNT)));
}

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Arrow / Home / End roving between sibling buttons. Returns the new index or null. */
function rovingIndex(
  event: KeyboardEvent<HTMLElement>,
  index: number,
  count: number,
) {
  switch (event.key) {
    case "ArrowRight":
    case "ArrowDown":
      return (index + 1) % count;
    case "ArrowLeft":
    case "ArrowUp":
      return (index - 1 + count) % count;
    case "Home":
      return 0;
    case "End":
      return count - 1;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Scene (aria-hidden)                                                 */
/* ------------------------------------------------------------------ */

type SceneDims = {
  big: boolean;
  w: number;
  h: number;
  pad: number;
  barY: number;
  barH: number;
  tokenY: number;
  groundY: number;
  scale: number;
  font: number;
};

const DESKTOP: SceneDims = {
  big: true,
  w: 640,
  h: 432,
  pad: 1,
  barY: 1,
  barH: 64,
  tokenY: 300,
  groundY: 400,
  scale: 1.4,
  font: 12,
};

const COMPACT: SceneDims = {
  big: false,
  w: 340,
  h: 206,
  pad: 1,
  barY: 1,
  barH: 40,
  tokenY: 148,
  groundY: 196,
  scale: 0.75,
  font: 10,
};

/** Token geometry in unscaled local units (token centre = 0,0). */
const BODY = { x: -56, y: -40, w: 112, h: 80 };
const SIM_X = 40;
const SIM_TOP = 6;
const BADGE = { x: -54, y: -76, w: 84, h: 24 };

function DeviceGlyph({ device }: { device: DeviceKey }) {
  const stroke = {
    fill: "none",
    stroke: "white",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (device === "meter") {
    return (
      <g {...stroke}>
        <circle cx={-10} cy={-2} r={20} />
        <path d="M-26 -2 A16 16 0 0 1 6 -2" strokeOpacity={0.5} />
        <line x1={-10} y1={-2} x2={-1} y2={-13} />
        <rect x={-20} y={8} width={20} height={7} rx={1.5} />
      </g>
    );
  }
  if (device === "tracker") {
    return (
      <g {...stroke} transform="translate(-8 0)">
        <path d="M0 -24 C13 -24 19 -14 19 -5 C19 8 0 22 0 22 C0 22 -19 8 -19 -5 C-19 -14 -13 -24 0 -24 Z" />
        <circle cx={0} cy={-5} r={6} />
      </g>
    );
  }
  return (
    <g {...stroke} transform="translate(-6 0)">
      <rect x={-32} y={-14} width={36} height={24} rx={2} />
      <path d="M4 -6 H16 L24 3 V10 H4 Z" />
      <circle cx={-20} cy={14} r={5} />
      <circle cx={14} cy={14} r={5} />
    </g>
  );
}

function Scene({
  dims,
  device,
  pos,
  linkUp,
  revealed,
  pulsing,
  reduced,
  handoff,
}: {
  dims: SceneDims;
  device: DeviceKey;
  pos: number;
  linkUp: boolean;
  revealed: boolean;
  pulsing: boolean;
  reduced: boolean;
  handoff: number;
}) {
  const { big, w, h, pad, barY, barH, tokenY, groundY, scale, font } = dims;
  const mid = w / 2;
  const half = (BODY.w / 2) * scale;
  const travelMin = pad + half + 6;
  const travelMax = w - pad - half - 6;
  const x = travelMin + (pos / 100) * (travelMax - travelMin);
  const onPartner = pos >= BORDER_AT;
  const barBottom = barY + barH;
  /** Bar bottom in the token's local (scaled) coordinates: the link's upper end. */
  const linkTop = (barBottom - tokenY) / scale;
  const linkTravel = linkTop - SIM_TOP;
  const showLink = revealed && linkUp;
  const fade = (ms: number) => (reduced ? "none" : `opacity ${ms}ms ${EASE}`);
  const swap = reduced
    ? "none"
    : `opacity 300ms ${EASE}, transform 300ms ${EASE}`;
  const labelY = barBottom + (big ? 40 : 20);
  const text = {
    fontFamily: "var(--font-mono)",
    fontSize: font,
    letterSpacing: "0.14em",
  };
  const statusDotX = w - pad - (big ? 22 : 14);
  const barMid = barY + barH / 2;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${w} ${h}`}
      className="block h-auto w-full overflow-visible"
      focusable="false"
    >
      <RenderDefs prefix={big ? "iot" : "iotm"} />
      {/* light pool around the device */}
      <ellipse
        cx={x}
        cy={tokenY}
        rx={big ? 220 : 120}
        ry={big ? 150 : 80}
        fill={`url(#${big ? "iot" : "iotm"}-halo)`}
        style={{
          transition: reduced ? "none" : `cx 420ms ${EASE}`,
        }}
      />
      {/* Your application: one bar spanning both networks. */}
      <g filter={`url(#${big ? "iot" : "iotm"}-shadow)`}>
        <rect
          x={pad}
          y={barY}
          width={w - pad * 2}
          height={barH}
          rx={big ? 14 : 10}
          fill={`url(#${big ? "iot" : "iotm"}-metal)`}
          stroke="rgb(255 255 255 / 0.32)"
        />
      </g>
      <rect
        x={pad + 1}
        y={barY + 1}
        width={w - pad * 2 - 2}
        height={barH / 2.5}
        rx={big ? 13 : 9}
        fill={`url(#${big ? "iot" : "iotm"}-sheen)`}
      />
      <text
        x={pad + (big ? 22 : 14)}
        y={barMid + font / 3}
        fill="white"
        style={text}
      >
        YOUR APPLICATION
      </text>
      <circle
        cx={statusDotX}
        cy={barMid}
        r={big ? 4.5 : 3.5}
        filter={linkUp ? `url(#${big ? "iot" : "iotm"}-glow)` : undefined}
        fill={linkUp ? "var(--brand)" : "none"}
        stroke={linkUp ? "var(--brand)" : "rgb(255 255 255 / 0.6)"}
      />
      <text
        x={statusDotX - (big ? 14 : 10)}
        y={barMid + font / 3}
        textAnchor="end"
        fill="rgb(255 255 255 / 0.75)"
        style={text}
      >
        {linkUp ? "LINK UP" : "PROVISIONED"}
      </text>

      {/* Zones */}
      <text
        x={pad + 2}
        y={labelY}
        fill="white"
        style={{
          ...text,
          opacity: onPartner ? 0.35 : 1,
          transition: fade(300),
        }}
      >
        HOME NETWORK
      </text>
      <text
        x={w - pad - 2}
        y={labelY}
        textAnchor="end"
        fill="white"
        style={{
          ...text,
          opacity: onPartner ? 1 : 0.35,
          transition: fade(300),
        }}
      >
        PARTNER NETWORK
      </text>
      {/* lit horizon */}
      <line
        x1={pad}
        x2={w - pad}
        y1={groundY}
        y2={groundY}
        stroke="rgb(255 255 255 / 0.22)"
      />
      <rect
        x={pad}
        y={groundY}
        width={w - pad * 2}
        height={big ? 18 : 10}
        fill="rgb(255 255 255 / 0.03)"
      />
      <line
        x1={mid}
        x2={mid}
        y1={labelY + (big ? 18 : 10)}
        y2={groundY}
        stroke="rgb(255 255 255 / 0.45)"
        strokeDasharray={big ? "6 6" : "4 4"}
      />
      {big ? (
        <text
          x={mid}
          y={groundY + 24}
          textAnchor="middle"
          fill="rgb(255 255 255 / 0.5)"
          style={text}
        >
          BORDER
        </text>
      ) : null}

      {/* Handoff: one ring at the border each time the device crosses. */}
      {!reduced && handoff > 0 ? (
        <circle
          key={handoff}
          className="iotx-ring"
          cx={mid}
          cy={tokenY}
          r={half + 14}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={1.5}
          filter={`url(#${big ? "iot" : "iotm"}-glow)`}
        />
      ) : null}

      {/* Device token: moves as one piece with its link and SIM badge. */}
      <g
        style={{
          transform: `translate(${x}px, ${tokenY}px)`,
          transition: reduced ? "none" : `transform 420ms ${EASE}`,
        }}
      >
        <g transform={`scale(${scale})`}>
          {/* Device body */}
          <rect
            x={BODY.x}
            y={BODY.y}
            width={BODY.w}
            height={BODY.h}
            rx={16}
            fill={`url(#${big ? "iot" : "iotm"}-metal)`}
            stroke="rgb(255 255 255 / 0.6)"
            strokeWidth={1.5}
            filter={`url(#${big ? "iot" : "iotm"}-shadow)`}
          />
          <rect
            x={BODY.x + 2}
            y={BODY.y + 2}
            width={BODY.w - 4}
            height={BODY.h / 3}
            rx={14}
            fill={`url(#${big ? "iot" : "iotm"}-sheen)`}
          />
          <DeviceGlyph device={device} />

          {/* Link: from the SIM straight up to the bottom of the app bar. */}
          <line
            x1={SIM_X}
            x2={SIM_X}
            y1={SIM_TOP}
            y2={linkTop}
            stroke="rgb(255 255 255 / 0.7)"
            strokeWidth={1.5 / scale}
            pathLength={1}
            strokeDasharray={1}
            style={{
              strokeDashoffset: showLink ? 0 : 1,
              transition: reduced ? "none" : `stroke-dashoffset 700ms ${EASE}`,
            }}
          />
          {pulsing && linkUp ? (
            <circle
              className="iotx-packet"
              cx={SIM_X}
              cy={SIM_TOP}
              r={4}
              fill="white"
              filter={`url(#${big ? "iot" : "iotm"}-glow)`}
              style={{ "--iotx-travel": `${linkTravel}px` } as CSSProperties}
            />
          ) : null}

          {/* SIM */}
          <path
            d={`M${SIM_X - 10} ${SIM_TOP} H${SIM_X + 4} L${SIM_X + 10} ${SIM_TOP + 6} V${SIM_TOP + 26} H${SIM_X - 10} Z`}
            fill={`url(#${big ? "iot" : "iotm"}-red)`}
            stroke="var(--brand)"
            strokeLinejoin="round"
            filter={`url(#${big ? "iot" : "iotm"}-glow)`}
          />
          <rect
            x={SIM_X - 6}
            y={SIM_TOP + 10}
            width={12}
            height={10}
            rx={1.5}
            fill="none"
            stroke="white"
            strokeOpacity={0.8}
          />

          {/* SIM network badge: home slides out, partner slides in. */}
          <rect
            x={BADGE.x}
            y={BADGE.y}
            width={BADGE.w}
            height={BADGE.h}
            rx={BADGE.h / 2}
            fill="var(--night)"
            stroke={onPartner ? "var(--brand)" : "rgb(255 255 255 / 0.4)"}
            style={{ transition: reduced ? "none" : `stroke 300ms ${EASE}` }}
          />
          <g>
            <text
              x={BADGE.x + BADGE.w / 2}
              y={BADGE.y + 16}
              textAnchor="middle"
              fill="white"
              style={{
                ...text,
                fontSize: 11,
                opacity: onPartner ? 0 : 1,
                transform: onPartner ? "translateY(-8px)" : "translateY(0)",
                transition: swap,
              }}
            >
              HOME
            </text>
            <text
              x={BADGE.x + BADGE.w / 2}
              y={BADGE.y + 16}
              textAnchor="middle"
              fill="white"
              style={{
                ...text,
                fontSize: 11,
                opacity: onPartner ? 1 : 0,
                transform: onPartner ? "translateY(0)" : "translateY(8px)",
                transition: swap,
              }}
            >
              PARTNER
            </text>
          </g>
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export function IotObject({ className }: { className?: string }) {
  const uid = useId();
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);

  const [tab, setTab] = useState(0);
  const [deviceIndex, setDeviceIndex] = useState(0);
  /** Starts at 40: on the home network, short of the border, link already up. */
  const [pos, setPos] = useState(40);
  const [handoff, setHandoff] = useState(0);
  const [serviceIndex, setServiceIndex] = useState(0);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const deviceRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const serviceRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const device = DEVICES[deviceIndex];
  const stage = stageFor(pos);
  const step = STEPS[stage];
  const onPartner = pos >= BORDER_AT;
  const networkLabel = onPartner ? "partner network" : "home network";
  const revealed = reduced || seen;
  const pulsing = !reduced && inView && tab === 0;
  /** One source of truth for the link: line, packet, status label and caption. */
  const linkUp = stage >= 1;

  const move = (next: number) => {
    if (next >= BORDER_AT !== pos >= BORDER_AT) setHandoff((n) => n + 1);
    setPos(next);
  };
  const service = OTHER_SERVICES[serviceIndex];

  const caption =
    tab === 0
      ? `${device.label} on the ${networkLabel}. ${linkUp ? "Link to your application is up." : "SIM provisioned; link to your application not open yet."} Step ${stage + 1} of ${STEP_COUNT}, ${step.name}.`
      : `${service.name}: ${service.copy}`;

  const onTabKey = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const next = rovingIndex(event, index, TABS.length);
      if (next === null) return;
      event.preventDefault();
      setTab(next);
      tabRefs.current[next]?.focus();
    },
    [],
  );

  const onDeviceKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const next = rovingIndex(event, index, DEVICES.length);
    if (next === null) return;
    event.preventDefault();
    setDeviceIndex(next);
    deviceRefs.current[next]?.focus();
  };

  const onStepKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const next = rovingIndex(event, index, STEP_COUNT);
    if (next === null) return;
    event.preventDefault();
    move(STEPS[next].at);
    stepRefs.current[next]?.focus();
  };

  const onServiceKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const next = rovingIndex(event, index, OTHER_COUNT);
    if (next === null) return;
    event.preventDefault();
    setServiceIndex(next);
    serviceRefs.current[next]?.focus();
  };

  return (
    <div
      ref={rootRef}
      className={cn("iotx relative w-full text-white", className)}
    >
      <style>{`
        @keyframes iotx-up {
          from { transform: translateY(0); opacity: 0; }
          20% { opacity: 1; }
          to { transform: translateY(var(--iotx-travel)); opacity: 0; }
        }
        .iotx .iotx-packet {
          animation: iotx-up 700ms ${EASE} infinite;
        }
        @keyframes iotx-ring {
          from { transform: scale(0.7); opacity: 0.9; }
          to { transform: scale(1.35); opacity: 0; }
        }
        .iotx .iotx-ring {
          transform-box: fill-box;
          transform-origin: center;
          opacity: 0;
          animation: iotx-ring 650ms ${EASE} both;
        }
        @media (prefers-reduced-motion: reduce) {
          .iotx .iotx-packet, .iotx .iotx-ring { animation: none; display: none; }
        }
        .iotx input[type="range"] { accent-color: var(--brand); }
      `}</style>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
        <span className={cn(MONO, "text-white/60")}>
          IoT &amp; Digital Services
        </span>
        <div
          role="tablist"
          aria-label="IoT & Digital Services"
          className="flex w-full gap-1 rounded-full border border-white/15 p-1 sm:w-auto"
        >
          {TABS.map((item, index) => {
            const selected = tab === index;
            return (
              <button
                key={item.key}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`${uid}-tab-${item.key}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${uid}-panel-${item.key}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(index)}
                onKeyDown={(event) => onTabKey(event, index)}
                className={cn(
                  MONO,
                  FOCUS,
                  "min-h-11 flex-1 rounded-full px-4 transition-[background-color,color] duration-200 sm:flex-none",
                  selected
                    ? "bg-white text-[var(--night)]"
                    : "text-white/70 hover:text-white",
                )}
                style={{ transitionTimingFunction: EASE }}
              >
                <span className="sm:hidden">{item.short}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel 1: across the border */}
      <div
        role="tabpanel"
        id={`${uid}-panel-iot`}
        aria-labelledby={`${uid}-tab-iot`}
        hidden={tab !== 0}
        className="grid gap-8 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-center lg:gap-12"
      >
        <div>
          <div className="sm:hidden">
            <Scene
              dims={COMPACT}
              device={device.key}
              pos={pos}
              linkUp={linkUp}
              handoff={handoff}
              revealed={revealed}
              pulsing={pulsing}
              reduced={reduced}
            />
          </div>
          <div className="hidden sm:block">
            <Scene
              dims={DESKTOP}
              device={device.key}
              pos={pos}
              linkUp={linkUp}
              handoff={handoff}
              revealed={revealed}
              pulsing={pulsing}
              reduced={reduced}
            />
          </div>

          <div className="mt-6">
            <label
              htmlFor={`${uid}-range`}
              className={cn(MONO, "mb-3 flex justify-between text-white/60")}
            >
              <span>Home</span>
              <span>Move the {device.noun}</span>
              <span>Partner</span>
            </label>
            <input
              id={`${uid}-range`}
              type="range"
              min={0}
              max={100}
              step={1}
              value={pos}
              onChange={(event) => move(Number(event.target.value))}
              aria-valuetext={`${device.label} on the ${networkLabel}, step ${stage + 1}, ${step.name}`}
              className={cn(FOCUS, "h-11 w-full cursor-pointer")}
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div>
            <p className={cn(MONO, "mb-3 text-white/60")}>Device</p>
            <div
              role="group"
              aria-label="Choose a device"
              className="flex gap-2"
            >
              {DEVICES.map((item, index) => {
                const selected = deviceIndex === index;
                return (
                  <button
                    key={item.key}
                    ref={(node) => {
                      deviceRefs.current[index] = node;
                    }}
                    type="button"
                    aria-pressed={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setDeviceIndex(index)}
                    onKeyDown={(event) => onDeviceKey(event, index)}
                    className={cn(
                      FOCUS,
                      "min-h-11 flex-1 rounded-[12px] border px-3 text-sm transition-[background-color,border-color,color] duration-200",
                      selected
                        ? "border-white bg-white/10 text-white"
                        : "border-white/15 text-white/70 hover:border-white/40",
                    )}
                    style={{ transitionTimingFunction: EASE }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ol
            role="group"
            aria-label="Lifecycle steps"
            className="flex flex-col border-t border-white/15"
          >
            {STEPS.map((item, index) => {
              const current = index === stage;
              const lit = index <= stage;
              return (
                <li key={item.key} className="border-b border-white/15">
                  <button
                    ref={(node) => {
                      stepRefs.current[index] = node;
                    }}
                    type="button"
                    aria-pressed={current}
                    tabIndex={current ? 0 : -1}
                    onClick={() => move(item.at)}
                    onKeyDown={(event) => onStepKey(event, index)}
                    className={cn(
                      FOCUS,
                      "flex min-h-12 w-full items-center gap-4 px-2 text-left transition-[background-color] duration-200",
                      current ? "bg-white/[0.06]" : "hover:bg-white/[0.03]",
                    )}
                    style={{ transitionTimingFunction: EASE }}
                  >
                    <span
                      className={cn(
                        MONO,
                        "w-6 transition-colors duration-200",
                        lit ? "text-[var(--brand-on-night)]" : "text-white/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "flex-1 text-base transition-opacity duration-300",
                        lit ? "opacity-100" : "opacity-45",
                      )}
                    >
                      {item.name}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "size-2 rounded-full bg-[var(--brand)] transition-[opacity,transform] duration-300 motion-reduce:transition-none",
                        lit ? "scale-100 opacity-100" : "scale-50 opacity-0",
                      )}
                      style={{
                        transitionTimingFunction: EASE,
                        transitionDelay: reduced ? "0ms" : `${index * 60}ms`,
                      }}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="min-h-[9.5rem]">
            <p className={cn(MONO, "text-white/60")}>
              {onPartner ? "Partner network" : "Home network"}
            </p>
            <h3
              key={step.key}
              className="mt-3 font-heading text-2xl font-medium tracking-tight motion-safe:animate-[fade-in-up_300ms_var(--ease-standard)_both]"
            >
              {step.name}
            </h3>
            <p className="mt-2 text-sm leading-6 text-white/75">
              {step.copy(device.noun)}
            </p>
          </div>
        </div>
      </div>

      {/* Panel 2: the rest of the pillar */}
      <div
        role="tabpanel"
        id={`${uid}-panel-other`}
        aria-labelledby={`${uid}-tab-other`}
        hidden={tab !== 1}
        className="pt-8 sm:pt-12"
      >
        <p className="max-w-xl text-sm leading-6 text-white/75">
          The pillar is not only IoT. These services run alongside it.
        </p>
        <div
          role="group"
          aria-label="Other digital services"
          className="mt-6 grid gap-3 sm:grid-cols-2"
        >
          {OTHER_SERVICES.map((item, index) => {
            const selected = serviceIndex === index;
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                ref={(node) => {
                  serviceRefs.current[index] = node;
                }}
                type="button"
                aria-pressed={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setServiceIndex(index)}
                onKeyDown={(event) => onServiceKey(event, index)}
                className={cn(
                  FOCUS,
                  "flex min-h-11 flex-col gap-4 rounded-[16px] border p-5 text-left transition-[border-color,background-color] duration-200 sm:min-h-[12rem] sm:p-6",
                  selected
                    ? "border-[var(--brand)] bg-white/[0.05]"
                    : "border-white/15 hover:border-white/40",
                )}
                style={{ transitionTimingFunction: EASE }}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="font-heading text-xl font-medium tracking-tight">
                    {item.name}
                  </span>
                  <Icon
                    aria-hidden
                    strokeWidth={1.5}
                    className={cn(
                      "size-6 transition-colors duration-200",
                      selected
                        ? "text-[var(--brand-on-night)]"
                        : "text-white/50",
                    )}
                  />
                </span>
                <span className="text-sm leading-6 text-white/75">
                  {item.copy}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {caption}
      </p>
    </div>
  );
}

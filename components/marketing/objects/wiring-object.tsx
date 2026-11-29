"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

import { USE_CASE_PAGES } from "@/constants/marketing-pages";
import { cn } from "@/lib/utils";

export type UseCaseSlug = (typeof USE_CASE_PAGES)[number]["slug"];

type PillarCode = "NEC" | "IVM" | "CDC" | "CYB" | "IDS";

type Vendor = { id: string; name: string };

type Endpoint = {
  id: string;
  label: string;
  /** Vendors this endpoint is wired to today (ids from `vendors`). */
  today: readonly string[];
  code: PillarCode;
  /** Sub-service name from constants/service-pillars.ts. */
  line: string;
};

type Leak = {
  endpointId: string;
  label: string;
  closedBy: string;
};

type WiringConfig = {
  vendors: readonly Vendor[];
  endpoints: readonly Endpoint[];
  leak?: Leak;
};

/* ------------------------------------------------------------------ */
/* Per-use-case wiring. Four vendors, four endpoints, crossed on purpose */
/* ------------------------------------------------------------------ */

const WIRING: Record<UseCaseSlug, WiringConfig> = {
  "grow-international-revenue": {
    vendors: [
      { id: "sms", name: "SMS aggregator" },
      { id: "carrier", name: "Voice carrier" },
      { id: "vas", name: "VAS vendor" },
      { id: "hub", name: "Roaming hub" },
    ],
    endpoints: [
      {
        id: "voice",
        label: "Inbound voice",
        today: ["carrier", "hub"],
        code: "IVM",
        line: "International voice",
      },
      {
        id: "senders",
        label: "Enterprise senders",
        today: ["sms", "vas"],
        code: "IVM",
        line: "A2P messaging",
      },
      {
        id: "roamers",
        label: "Outbound roamers",
        today: ["hub", "sms"],
        code: "NEC",
        line: "Roaming",
      },
      {
        id: "subs",
        label: "Subscribers",
        today: ["vas", "carrier"],
        code: "IDS",
        line: "Telecom VAS",
      },
    ],
  },
  "modernize-customer-engagement": {
    vendors: [
      { id: "chat", name: "Chat platform" },
      { id: "sms", name: "SMS aggregator" },
      { id: "cloud", name: "Cloud vendor" },
      { id: "carrier", name: "Voice carrier" },
    ],
    endpoints: [
      {
        id: "sms-customers",
        label: "Customers on SMS",
        today: ["sms", "cloud"],
        code: "IVM",
        line: "A2P messaging",
      },
      {
        id: "app",
        label: "Mobile app",
        today: ["carrier", "chat"],
        code: "IVM",
        line: "CPaaS",
      },
      {
        id: "chat-channels",
        label: "Chat channels",
        today: ["chat", "sms"],
        code: "IVM",
        line: "Omnichannel engagement",
      },
      {
        id: "data",
        label: "Customer data",
        today: ["cloud", "carrier"],
        code: "CDC",
        line: "Managed cloud",
      },
    ],
  },
  "secure-messaging-traffic": {
    vendors: [
      { id: "security", name: "Security firm" },
      { id: "sms", name: "SMS aggregator" },
      { id: "carrier", name: "Carrier" },
      { id: "filter", name: "Filtering vendor" },
    ],
    endpoints: [
      {
        id: "subs",
        label: "Subscribers",
        today: ["sms", "filter"],
        code: "IVM",
        line: "SMS Firewall",
      },
      {
        id: "senders",
        label: "Enterprise senders",
        today: ["sms", "carrier"],
        code: "IVM",
        line: "A2P messaging",
      },
      {
        id: "core",
        label: "Core network",
        today: ["security", "filter"],
        code: "CYB",
        line: "Threat monitoring",
      },
      {
        id: "partners",
        label: "Interconnect partners",
        today: ["carrier", "security"],
        code: "CYB",
        line: "Secure connectivity",
      },
    ],
    leak: {
      endpointId: "subs",
      label: "Grey-route SMS",
      closedBy: "SMS Firewall",
    },
  },
  "scale-across-markets": {
    vendors: [
      { id: "sdwan", name: "SD-WAN vendor" },
      { id: "local", name: "Local carrier" },
      { id: "cloud", name: "Cloud vendor" },
      { id: "transit", name: "Transit provider" },
    ],
    endpoints: [
      {
        id: "hq",
        label: "Head office",
        today: ["transit", "local"],
        code: "NEC",
        line: "IP-VPN",
      },
      {
        id: "branches",
        label: "Branch sites",
        today: ["sdwan", "local"],
        code: "NEC",
        line: "SD-WAN",
      },
      {
        id: "new-market",
        label: "New market office",
        today: ["local", "transit"],
        code: "NEC",
        line: "International data connectivity",
      },
      {
        id: "workloads",
        label: "Cloud workloads",
        today: ["cloud", "sdwan"],
        code: "CDC",
        line: "Public cloud",
      },
    ],
  },
  "build-resilient-infrastructure": {
    vendors: [
      { id: "carrier", name: "Carrier" },
      { id: "dc", name: "Data centre" },
      { id: "security", name: "Security firm" },
      { id: "cloud", name: "Cloud vendor" },
    ],
    endpoints: [
      {
        id: "primary",
        label: "Primary site",
        today: ["dc", "carrier"],
        code: "CDC",
        line: "Colocation",
      },
      {
        id: "backup",
        label: "Backup site",
        today: ["cloud", "dc"],
        code: "CDC",
        line: "Private cloud",
      },
      {
        id: "remote",
        label: "Remote sites",
        today: ["carrier", "security"],
        code: "NEC",
        line: "Satellite",
      },
      {
        id: "users",
        label: "Users and apps",
        today: ["security", "cloud"],
        code: "CYB",
        line: "Threat monitoring",
      },
    ],
  },
  "launch-new-digital-services": {
    vendors: [
      { id: "payments", name: "Payments provider" },
      { id: "sim", name: "SIM supplier" },
      { id: "cloud", name: "Cloud vendor" },
      { id: "esim", name: "eSIM platform" },
    ],
    endpoints: [
      {
        id: "devices",
        label: "Connected devices",
        today: ["sim", "cloud"],
        code: "IDS",
        line: "IoT",
      },
      {
        id: "travellers",
        label: "Travellers",
        today: ["esim", "sim"],
        code: "IDS",
        line: "Travel eSIM",
      },
      {
        id: "wallet",
        label: "Mobile wallet",
        today: ["payments", "cloud"],
        code: "IDS",
        line: "Fintech",
      },
      {
        id: "backend",
        label: "App backend",
        today: ["cloud", "esim"],
        code: "CDC",
        line: "Managed cloud",
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Geometry (SVG user units)                                            */
/* ------------------------------------------------------------------ */

const VB_W = 640;
const VB_H = 440;
const COL_X = [86, 238, 402, 554] as const;
const EP_Y = 80;
const EP_W = 140;
const EP_H = 50;
const VENDOR_Y = 330;
const VENDOR_W = 140;
const VENDOR_H = 46;
/** Telecel platform frame (top and bottom edge). */
const FRAME_TOP = 282;
const FRAME_BOTTOM = 424;
const CHIP_Y = 332;
const CHIP_W = 140;
const CHIP_H = 62;
const CONTRACT_LETTERS = ["A", "B", "C", "D"] as const;
/** Line height for two-line SVG labels at 11-12px. */
const LINE_GAP = 14;

/** Split a label into at most two balanced lines when it is too long. */
function wrapLabel(text: string, max: number): string[] {
  if (text.length <= max || !text.includes(" ")) return [text];
  const words = text.split(" ");
  let best: string[] = [text];
  let bestScore = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const score = Math.max(a.length, b.length);
    if (score < bestScore) {
      bestScore = score;
      best = [a, b];
    }
  }
  return best;
}

/** Centred one- or two-line text block around `cy`. */
function SvgLines({
  lines,
  x,
  cy,
  className,
  opacity,
}: {
  lines: string[];
  x: number;
  cy: number;
  className: string;
  opacity?: number;
}) {
  const first = cy + 4 - ((lines.length - 1) * LINE_GAP) / 2;
  return (
    <text x={x} textAnchor="middle" className={className} opacity={opacity}>
      {lines.map((line, i) => (
        <tspan key={line} x={x} y={first + i * LINE_GAP}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

function tanglePath(ex: number, vx: number) {
  const y1 = EP_Y + EP_H / 2;
  const y2 = VENDOR_Y - VENDOR_H / 2;
  return `M ${ex} ${y1} C ${ex} ${y1 + 130}, ${vx} ${y2 - 120}, ${vx} ${y2}`;
}

function straightPath(ex: number) {
  return `M ${ex} ${EP_Y + EP_H / 2} L ${ex} ${CHIP_Y - CHIP_H / 2}`;
}

function leakPath(ex: number) {
  // Enters from the left edge, bends up into the endpoint from below.
  return `M 0 214 L ${ex - 52} 214 C ${ex - 20} 214, ${ex} 180, ${ex} ${EP_Y + EP_H / 2}`;
}

function joinNames(names: readonly string[]) {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

function vendorNames(config: WiringConfig, ids: readonly string[]) {
  return ids.map(
    (id) => config.vendors.find((vendor) => vendor.id === id)?.name ?? id,
  );
}

function contractLetter(config: WiringConfig, vendorId: string) {
  const index = config.vendors.findIndex((vendor) => vendor.id === vendorId);
  return CONTRACT_LETTERS[index] ?? "A";
}

function viewCaption(value: number) {
  if (value >= 85) return "Showing Today";
  if (value <= 15) return "Showing With Telecel Global";
  return "Showing Today on the left and With Telecel Global on the right";
}

/* ------------------------------------------------------------------ */
/* SVG layers                                                          */
/* ------------------------------------------------------------------ */

type LayerProps = {
  config: WiringConfig;
  activeIndex: number;
  revealed: boolean;
  animate: boolean;
};

function draw(revealed: boolean, delayMs: number, animate: boolean) {
  return {
    strokeDasharray: 1,
    strokeDashoffset: revealed ? 0 : 1,
    transition: animate
      ? `stroke-dashoffset 700ms ${EASE} ${delayMs}ms, opacity 200ms ${EASE}`
      : undefined,
  } as const;
}

function EndpointBoxes({
  config,
  activeIndex,
}: Pick<LayerProps, "config" | "activeIndex">) {
  return (
    <>
      {config.endpoints.map((endpoint, index) => {
        const x = COL_X[index];
        const active = index === activeIndex;
        return (
          <g key={endpoint.id}>
            <rect
              x={x - EP_W / 2}
              y={EP_Y - EP_H / 2}
              width={EP_W}
              height={EP_H}
              rx={10}
              fill="var(--night)"
              stroke={active ? "var(--brand)" : "rgba(255,255,255,0.3)"}
              strokeWidth={active ? 1.5 : 1}
            />
            <SvgLines
              lines={wrapLabel(endpoint.label, 16)}
              x={x}
              cy={EP_Y}
              className="fill-white text-[12px]"
              opacity={active ? 1 : 0.75}
            />
          </g>
        );
      })}
    </>
  );
}

function TodayLayer({ config, activeIndex, revealed, animate }: LayerProps) {
  const active = config.endpoints[activeIndex];
  const leakIndex = config.leak
    ? config.endpoints.findIndex((e) => e.id === config.leak?.endpointId)
    : -1;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="block h-auto w-full font-mono"
      aria-hidden
    >
      <rect width={VB_W} height={VB_H} fill="var(--night)" />
      <text
        x={20}
        y={28}
        className="fill-white/60 text-[11px] uppercase tracking-[0.14em]"
      >
        Today
      </text>

      {/* Tangle */}
      {config.endpoints.map((endpoint, eIndex) =>
        endpoint.today.map((vendorId, wIndex) => {
          const vIndex = config.vendors.findIndex((v) => v.id === vendorId);
          const on = eIndex === activeIndex;
          return (
            <path
              key={`${endpoint.id}-${vendorId}`}
              d={tanglePath(COL_X[eIndex], COL_X[vIndex])}
              pathLength={1}
              fill="none"
              stroke="white"
              strokeWidth={on ? 1.5 : 1}
              opacity={on ? 0.9 : 0.22}
              style={draw(revealed, eIndex * 70 + wIndex * 40, animate)}
            />
          );
        }),
      )}

      {/* Leak: open route straight to the endpoint */}
      {leakIndex >= 0 && config.leak ? (
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: animate ? `opacity 500ms ${EASE} 400ms` : undefined,
          }}
        >
          <path
            d={leakPath(COL_X[leakIndex])}
            fill="none"
            stroke="var(--brand)"
            strokeWidth={1.5}
            strokeDasharray="5 5"
          />
          <text
            x={20}
            y={204}
            className="fill-[var(--brand-on-night)] text-[11px] uppercase tracking-[0.14em]"
          >
            {config.leak.label}
          </text>
        </g>
      ) : null}

      {/* Vendors, each with its own contract */}
      {config.vendors.map((vendor, vIndex) => {
        const x = COL_X[vIndex];
        const on = active.today.includes(vendor.id);
        return (
          <g key={vendor.id}>
            <rect
              x={x - VENDOR_W / 2}
              y={VENDOR_Y - VENDOR_H / 2}
              width={VENDOR_W}
              height={VENDOR_H}
              rx={6}
              fill="var(--night)"
              stroke="white"
              strokeOpacity={on ? 0.85 : 0.25}
            />
            <SvgLines
              lines={wrapLabel(vendor.name, 17)}
              x={x}
              cy={VENDOR_Y}
              className="fill-white text-[12px]"
              opacity={on ? 1 : 0.65}
            />
            <rect
              x={x - 52}
              y={VENDOR_Y + VENDOR_H / 2 + 12}
              width={104}
              height={24}
              rx={12}
              fill="none"
              stroke="white"
              strokeOpacity={0.25}
            />
            <text
              x={x}
              y={VENDOR_Y + VENDOR_H / 2 + 28}
              textAnchor="middle"
              fill="white"
              fillOpacity={0.7}
              className="text-[11px] uppercase tracking-[0.1em]"
            >
              Contract {CONTRACT_LETTERS[vIndex]}
            </text>
          </g>
        );
      })}

      <EndpointBoxes config={config} activeIndex={activeIndex} />
    </svg>
  );
}

function TelecelLayer({
  config,
  activeIndex,
  revealed,
  animate,
  packet,
}: LayerProps & { packet: boolean }) {
  const leakIndex = config.leak
    ? config.endpoints.findIndex((e) => e.id === config.leak?.endpointId)
    : -1;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className="block h-auto w-full font-mono"
      aria-hidden
    >
      <rect width={VB_W} height={VB_H} fill="var(--night)" />
      <text
        x={VB_W - 20}
        y={28}
        textAnchor="end"
        className="fill-white/60 text-[11px] uppercase tracking-[0.14em]"
      >
        With Telecel Global
      </text>

      {/* Straight runs */}
      {config.endpoints.map((endpoint, index) => {
        const on = index === activeIndex;
        return (
          <path
            key={endpoint.id}
            d={straightPath(COL_X[index])}
            pathLength={1}
            fill="none"
            stroke="white"
            strokeWidth={on ? 1.5 : 1}
            opacity={on ? 0.9 : 0.3}
            style={draw(revealed, index * 70, animate)}
          />
        );
      })}

      {packet && revealed ? (
        <path
          key={`packet-${activeIndex}`}
          d={straightPath(COL_X[activeIndex])}
          pathLength={1}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={3}
          strokeLinecap="round"
          className="wob-packet"
        />
      ) : null}

      {/* Leak, closed */}
      {leakIndex >= 0 && config.leak ? (
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: animate ? `opacity 500ms ${EASE} 400ms` : undefined,
          }}
        >
          <path
            d={`M 0 214 L ${COL_X[leakIndex] - 64} 214`}
            fill="none"
            stroke="white"
            strokeOpacity={0.35}
            strokeWidth={1.5}
            strokeDasharray="5 5"
          />
          <rect
            x={COL_X[leakIndex] - 64}
            y={196}
            width={12}
            height={36}
            rx={2}
            fill="var(--brand)"
          />
          <text
            x={20}
            y={204}
            className="fill-white/50 text-[11px] uppercase tracking-[0.14em]"
          >
            {config.leak.label}
          </text>
          <text
            x={20}
            y={248}
            className="fill-[var(--brand-on-night)] text-[11px] uppercase tracking-[0.14em]"
          >
            Closed by {config.leak.closedBy}
          </text>
        </g>
      ) : null}

      {/* One platform, one contract */}
      <rect
        x={12}
        y={FRAME_TOP}
        width={VB_W - 24}
        height={FRAME_BOTTOM - FRAME_TOP}
        rx={14}
        fill="none"
        stroke="white"
        strokeOpacity={0.15}
      />
      {config.endpoints.map((endpoint, index) => {
        const x = COL_X[index];
        const on = index === activeIndex;
        return (
          <g key={endpoint.id}>
            <rect
              x={x - CHIP_W / 2}
              y={CHIP_Y - CHIP_H / 2}
              width={CHIP_W}
              height={CHIP_H}
              rx={8}
              fill={on ? "var(--brand)" : "var(--night)"}
              stroke={on ? "var(--brand)" : "rgba(255,255,255,0.3)"}
              style={{ transition: `fill 200ms ${EASE}` }}
            />
            <text
              x={x}
              y={CHIP_Y - CHIP_H / 2 + 18}
              textAnchor="middle"
              className="fill-white text-[11px] tracking-[0.14em]"
              opacity={on ? 1 : 0.65}
            >
              {endpoint.code}
            </text>
            <SvgLines
              lines={wrapLabel(endpoint.line, 18)}
              x={x}
              cy={CHIP_Y + 10}
              className="fill-white text-[11px]"
              opacity={on ? 1 : 0.8}
            />
          </g>
        );
      })}
      {/* Right-aligned so it stays inside the visible Telecel half. */}
      <rect
        x={VB_W - 28 - 116}
        y={FRAME_BOTTOM - 34}
        width={116}
        height={24}
        rx={12}
        fill="var(--night)"
        stroke="var(--brand)"
      />
      <text
        x={VB_W - 28 - 58}
        y={FRAME_BOTTOM - 18}
        textAnchor="middle"
        className="fill-white text-[11px] uppercase tracking-[0.1em]"
      >
        One contract
      </text>

      <EndpointBoxes config={config} activeIndex={activeIndex} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Phone panels (HTML, simplified)                                     */
/* ------------------------------------------------------------------ */

function PhonePanel({
  config,
  activeIndex,
  side,
}: {
  config: WiringConfig;
  activeIndex: number;
  side: "today" | "telecel";
}) {
  const isToday = side === "today";
  return (
    <div className="rounded-[14px] border border-white/15 p-4">
      <p className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/60 uppercase">
        {isToday ? "Today" : "With Telecel Global"}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {config.endpoints.map((endpoint, index) => {
          const on = index === activeIndex;
          return (
            <li
              key={endpoint.id}
              className={cn(
                "flex flex-wrap items-center gap-x-2 gap-y-1 rounded-[10px] border px-3 py-2 text-sm",
                on ? "border-[var(--brand)]" : "border-white/15",
              )}
            >
              <span className={on ? "text-white" : "text-white/70"}>
                {endpoint.label}
              </span>
              <span aria-hidden className="text-white/40">
                →
              </span>
              {isToday ? (
                endpoint.today.map((vendorId) => (
                  <span
                    key={vendorId}
                    className="rounded-full border border-white/20 px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.1em] text-white/70 uppercase"
                  >
                    {vendorNames(config, [vendorId])[0]} ·{" "}
                    {contractLetter(config, vendorId)}
                  </span>
                ))
              ) : (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.1em] uppercase",
                    on
                      ? "bg-[var(--brand)] text-white"
                      : "border border-white/20 text-white/80",
                  )}
                >
                  {endpoint.code} · {endpoint.line}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {config.leak ? (
        <p
          className={cn(
            "mt-3 font-mono text-[0.6875rem] tracking-[0.14em] uppercase",
            isToday ? "text-[var(--brand-on-night)]" : "text-white/70",
          )}
        >
          {isToday
            ? `${config.leak.label} reaches ${
                config.endpoints.find((e) => e.id === config.leak?.endpointId)
                  ?.label ?? ""
              }`
            : `${config.leak.label} closed by ${config.leak.closedBy}`}
        </p>
      ) : null}
      <p className="mt-3 font-mono text-[0.6875rem] tracking-[0.14em] text-white/50 uppercase">
        {isToday
          ? `${config.vendors.length} vendors, ${config.vendors.length} contracts`
          : "One contract"}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type WiringObjectProps = {
  useCase: UseCaseSlug;
  className?: string;
};

export function WiringObject({ useCase, className }: WiringObjectProps) {
  const config = WIRING[useCase];
  const count = config.endpoints.length;

  const reduced = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [wipe, setWipe] = useState(50);
  const [seen, setSeen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.setTimeout(() => {
        setSeen(true);
        setOnScreen(true);
      }, 0);
      return () => window.clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setOnScreen(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const selectIndex = useCallback(
    (index: number) => setActiveIndex(((index % count) + count) % count),
    [count],
  );

  const focusIndex = (index: number) => {
    const next = ((index % count) + count) % count;
    selectIndex(next);
    buttonRefs.current[next]?.focus();
  };

  const onRowKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: count - 1,
    };
    if (event.key in keys) {
      event.preventDefault();
      focusIndex(keys[event.key]);
    }
  };

  const active = config.endpoints[activeIndex];
  const replaced = joinNames(vendorNames(config, active.today));
  const isLeakTarget = config.leak?.endpointId === active.id;
  const revealed = reduced || seen;
  const animate = !reduced;

  return (
    <div
      ref={rootRef}
      data-offscreen={onScreen ? undefined : "true"}
      className={cn("wob relative w-full text-white", className)}
    >
      <style>{`
        @keyframes wob-packet-run {
          from { stroke-dashoffset: 0.08; }
          to { stroke-dashoffset: -1; }
        }
        .wob .wob-packet {
          stroke-dasharray: 0.08 1;
          animation: wob-packet-run 1200ms ${EASE} infinite;
        }
        .wob[data-offscreen="true"] .wob-packet {
          animation-play-state: paused;
        }
        .wob .wob-range {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          height: 44px;
        }
        .wob .wob-range::-webkit-slider-runnable-track {
          height: 1px;
          background: rgba(255,255,255,0.3);
        }
        .wob .wob-range::-moz-range-track {
          height: 1px;
          background: rgba(255,255,255,0.3);
        }
        .wob .wob-range::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          margin-top: -10px;
          border-radius: 9999px;
          background: var(--brand);
          border: 2px solid #fff;
          cursor: ew-resize;
        }
        .wob .wob-range::-moz-range-thumb {
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          background: var(--brand);
          border: 2px solid #fff;
          cursor: ew-resize;
        }
      `}</style>

      <div className="grid items-center gap-10 lg:min-h-[560px] lg:grid-cols-12 lg:gap-12">
        {/* Visual */}
        <div className="min-w-0 lg:col-span-7">
          {reduced ? (
            <div className="flex flex-col gap-4">
              <div className="sm:hidden">
                <div className="flex flex-col gap-3">
                  <PhonePanel
                    config={config}
                    activeIndex={activeIndex}
                    side="today"
                  />
                  <PhonePanel
                    config={config}
                    activeIndex={activeIndex}
                    side="telecel"
                  />
                </div>
              </div>
              <div className="hidden flex-col gap-4 sm:flex">
                <div className="overflow-hidden rounded-[14px] border border-white/15">
                  <TodayLayer
                    config={config}
                    activeIndex={activeIndex}
                    revealed
                    animate={false}
                  />
                </div>
                <div className="overflow-hidden rounded-[14px] border border-white/15">
                  <TelecelLayer
                    config={config}
                    activeIndex={activeIndex}
                    revealed
                    animate={false}
                    packet={false}
                  />
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-3 sm:hidden">
                <PhonePanel
                  config={config}
                  activeIndex={activeIndex}
                  side="today"
                />
                <PhonePanel
                  config={config}
                  activeIndex={activeIndex}
                  side="telecel"
                />
              </div>

              <div className="hidden sm:block">
                <div
                  aria-hidden
                  className="relative overflow-hidden rounded-[14px] border border-white/15"
                >
                  <TodayLayer
                    config={config}
                    activeIndex={activeIndex}
                    revealed={revealed}
                    animate={animate}
                  />
                  <div
                    className="absolute inset-0"
                    style={{ clipPath: `inset(0 0 0 ${wipe}%)` }}
                  >
                    <TelecelLayer
                      config={config}
                      activeIndex={activeIndex}
                      revealed={revealed}
                      animate={animate}
                      packet={onScreen}
                    />
                  </div>
                  {/* Divider */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{ transform: `translateX(${wipe}%)` }}
                  >
                    <div className="absolute inset-y-0 left-0 w-px bg-white/60" />
                  </div>
                  {/* Endpoint hit areas (mirror of the list buttons) */}
                  {config.endpoints.map((endpoint, index) => (
                    <button
                      key={endpoint.id}
                      type="button"
                      tabIndex={-1}
                      onClick={() => selectIndex(index)}
                      className="absolute cursor-pointer border-0 bg-transparent p-0"
                      style={{
                        left: `${((COL_X[index] - EP_W / 2) / VB_W) * 100}%`,
                        top: `${((EP_Y - EP_H / 2) / VB_H) * 100}%`,
                        width: `${(EP_W / VB_W) * 100}%`,
                        height: `${(EP_H / VB_H) * 100}%`,
                      }}
                    />
                  ))}
                </div>

                <div className="mt-4">
                  <label htmlFor={`wob-range-${useCase}`} className="sr-only">
                    Divider between Today and With Telecel Global. Move left to
                    see more of With Telecel Global, right to see more of Today.
                  </label>
                  <input
                    id={`wob-range-${useCase}`}
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={wipe}
                    aria-valuetext={viewCaption(wipe)}
                    onChange={(event) => setWipe(Number(event.target.value))}
                    className="wob-range w-full cursor-ew-resize rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  />
                  <p
                    aria-live="polite"
                    className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/50 uppercase"
                  >
                    {viewCaption(wipe)}
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Explanation */}
        <div className="w-full min-w-0 lg:col-span-5">
          <p
            id={`wob-list-${useCase}`}
            className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/60 uppercase"
          >
            Choose an endpoint
          </p>
          <div
            role="group"
            aria-labelledby={`wob-list-${useCase}`}
            className="mt-3 rounded-[16px] border border-white/15 p-1.5"
          >
            <ul className="flex flex-col gap-0.5">
              {config.endpoints.map((endpoint, index) => {
                const on = index === activeIndex;
                return (
                  <li key={endpoint.id}>
                    <button
                      ref={(node) => {
                        buttonRefs.current[index] = node;
                      }}
                      type="button"
                      aria-pressed={on}
                      tabIndex={on ? 0 : -1}
                      onClick={() => selectIndex(index)}
                      onKeyDown={(event) => onRowKeyDown(event, index)}
                      className={cn(
                        "flex min-h-11 w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition-[background-color] duration-200",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                        on ? "bg-white/[0.08]" : "hover:bg-white/[0.04]",
                      )}
                      style={{ transitionTimingFunction: EASE }}
                    >
                      <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "flex-1 text-[0.9375rem]",
                          on ? "text-white" : "text-white/75",
                        )}
                      >
                        {endpoint.label}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[0.6875rem] tracking-[0.14em]",
                          on ? "text-[var(--brand-on-night)]" : "text-white/50",
                        )}
                      >
                        {endpoint.code}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div
            key={`${useCase}-${active.id}`}
            aria-live="polite"
            className="mt-6 min-h-[9.5rem] motion-safe:animate-[fade-in-up_300ms_var(--ease-standard)_both]"
          >
            <h3 className="font-heading text-2xl font-medium tracking-tight">
              {active.label}
            </h3>
            <p className="mt-3 text-sm leading-6 text-white/70">
              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-white/50 uppercase">
                Today{" "}
              </span>
              Wired to {replaced}, each on its own contract.
              {isLeakTarget && config.leak
                ? ` ${config.leak.label} still gets through.`
                : ""}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/90">
              <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-[var(--brand-on-night)] uppercase">
                With Telecel Global{" "}
              </span>
              {active.line} ({active.code}) replaces {replaced}, under one
              contract.
              {isLeakTarget && config.leak
                ? ` The ${config.leak.closedBy} closes the grey route.`
                : ""}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

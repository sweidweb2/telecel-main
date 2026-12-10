"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

import { RenderDefs, kit } from "./render-kit";

const K = kit("cdo");

/* ------------------------------------------------------------------ */
/* Data: order and names follow constants/service-pillars.ts           */
/* ("cloud-data-centre" subServices).                                   */
/* ------------------------------------------------------------------ */

const LAYERS = [
  "Facility",
  "Network",
  "Servers",
  "Hyper­visor",
  "OS",
  "Apps",
] as const;

const LAYER_NAMES_SPOKEN = [
  "facility",
  "network",
  "servers",
  "hypervisor",
  "operating system",
  "applications",
];

type Owner = "we" | "provider" | "you";

type Model = {
  key: string;
  name: string;
  tag: string;
  /** Rack units occupied, bottom-up (U1 is the lowest slot). null = off-rack. */
  units: { from: number; to: number } | null;
  /** Who runs each layer, Facility first. */
  owners: readonly [Owner, Owner, Owner, Owner, Owner, Owner];
  body: string;
};

const MODELS: readonly Model[] = [
  {
    key: "managed",
    name: "Managed cloud",
    tag: "Managed platform",
    units: { from: 21, to: 29 },
    owners: ["we", "we", "we", "we", "we", "you"],
    body: "We operate the environment day to day: patching, monitoring, backups and the operating system. You look after the application.",
  },
  {
    key: "public",
    name: "Public cloud",
    tag: "Hyperscale cloud",
    units: null,
    owners: ["provider", "we", "provider", "provider", "you", "you"],
    body: "The workload runs on a hyperscale platform, outside our rack. We run the on-ramp from our switch, the accounts and the platform set-up; the provider runs its servers and hypervisor; you run what sits on top.",
  },
  {
    key: "private",
    name: "Private cloud",
    tag: "Dedicated hosts",
    units: { from: 11, to: 19 },
    owners: ["we", "we", "we", "we", "you", "you"],
    body: "Dedicated hosts that run only your workloads. We run the hardware and the hypervisor; you run the operating systems and applications on top.",
  },
  {
    key: "colocation",
    name: "Colocation",
    tag: "Your equipment",
    units: { from: 2, to: 9 },
    owners: ["we", "we", "you", "you", "you", "you"],
    body: "Your own servers in our rack. We supply the space, power, cooling and cross-connects; everything from the hardware up stays yours.",
  },
  {
    key: "professional",
    name: "Professional services",
    tag: "Migration staging",
    units: { from: 31, to: 38 },
    owners: ["we", "we", "we", "we", "we", "we"],
    body: "Our engineers plan the architecture and move the workload, working across every layer for the length of the project. At handover the line moves to the model you chose.",
  },
];

const MODEL_COUNT = MODELS.length;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const PROVIDER_FILL = "rgb(255 255 255 / 0.4)";
const OWNER_LABEL: Record<Owner, string> = {
  we: "We manage",
  provider: "Provider",
  you: "You manage",
};

/* ------------------------------------------------------------------ */
/* Desktop geometry (viewBox 0 0 664 620)                               */
/* ------------------------------------------------------------------ */

const RACK_UNITS = 42;
const INNER_TOP = 30;
const INNER_HEIGHT = 560;
const UH = INNER_HEIGHT / RACK_UNITS;
const SLOT_X = 64;
const SLOT_W = 162;
const TILE_W = SLOT_W + 4;
const TILE_H = 3 * UH;
const RACK_OUT_DX = 150;
const TOR_FROM = 40;

const unitTop = (u: number) => INNER_TOP + (RACK_UNITS - u) * UH;
const TOR_MID = unitTop(41) + UH / 2;

/** Cloud outline in a local 220 x 150 box; tile slot is x 27–193, y 88–128. */
const CLOUD_PATH =
  "M28 140 H192 A1 1 0 0 0 206 82 A1 1 0 0 0 150 40 A1 1 0 0 0 82 36 A1 1 0 0 0 18 84 A1 1 0 0 0 28 140 Z";
const CLOUD_X = 460;
const CLOUD_Y = 210;
const CLOUD_S = 1.15;
const ONRAMP_END_X = CLOUD_X + 116 * CLOUD_S;
const ONRAMP_END_Y = CLOUD_Y + 6 * CLOUD_S;
const ONRAMP_PATH = `M242 ${TOR_MID} H${ONRAMP_END_X} V${ONRAMP_END_Y}`;
const ONRAMP_LEN = ONRAMP_END_X - 242 + (ONRAMP_END_Y - TOR_MID);

function zoneOf(u: number) {
  return MODELS.findIndex(
    (m) => m.units && u >= m.units.from && u <= m.units.to,
  );
}

function tilePos(index: number, out: boolean) {
  const m = MODELS[index];
  if (!m.units) {
    const x = CLOUD_X + 27 * CLOUD_S + (166 * CLOUD_S - TILE_W) / 2;
    const y = CLOUD_Y + 88 * CLOUD_S + (40 * CLOUD_S - TILE_H) / 2;
    return { x, y: out ? y - 80 : y };
  }
  const top = unitTop(m.units.to);
  const bottom = unitTop(m.units.from) + UH;
  return {
    x: SLOT_X - 2 + (out ? RACK_OUT_DX : 0),
    y: (top + bottom) / 2 - TILE_H / 2,
  };
}

const UNITS = Array.from({ length: RACK_UNITS }, (_, i) => RACK_UNITS - i);

/* ------------------------------------------------------------------ */
/* Phone geometry (viewBox 0 0 340 226)                                 */
/* ------------------------------------------------------------------ */

const M_RACK_X = 16;
const M_RACK_W = 140;
const M_INNER_X = M_RACK_X + 8;
const M_INNER_W = M_RACK_W - 16;
const M_TOR_Y = 14;
const M_BLOCK_TOP = 38;
const M_BLOCK_H = 38;
const M_BLOCK_GAP = 8;
const M_TILE_W = 84;
const M_TILE_H = 20;
const M_CLOUD_X = 214;
const M_CLOUD_Y = 60;
const M_CLOUD_S = 0.5;

/** Rack models top-down, matching their physical height in the rack. */
const RACK_ORDER = MODELS.map((m, index) => ({ m, index }))
  .filter(({ m }) => m.units)
  .sort((a, b) => (b.m.units?.from ?? 0) - (a.m.units?.from ?? 0))
  .map(({ index }) => index);

const mBlockY = (index: number) =>
  M_BLOCK_TOP + RACK_ORDER.indexOf(index) * (M_BLOCK_H + M_BLOCK_GAP);

function mTilePos(index: number, out: boolean) {
  if (!MODELS[index].units) {
    const x = M_CLOUD_X + 27 * M_CLOUD_S;
    const y = M_CLOUD_Y + 88 * M_CLOUD_S;
    return { x, y: out ? y - 36 : y };
  }
  return {
    x: M_INNER_X + M_INNER_W - M_TILE_W - 6 + (out ? 110 : 0),
    y: mBlockY(index) + (M_BLOCK_H - M_TILE_H) / 2,
  };
}

/* ------------------------------------------------------------------ */
/* Hooks and helpers                                                   */
/* ------------------------------------------------------------------ */

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(callback: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false,
  );
}

function placeLabel(model: Model) {
  return model.units
    ? `U${model.units.from}–U${model.units.to} · ${model.tag}`
    : `${model.tag} · via on-ramp U${TOR_FROM}–U42`;
}

function captionFor(model: Model) {
  const by = (owner: Owner) =>
    LAYER_NAMES_SPOKEN.filter((_, i) => model.owners[i] === owner);
  const parts = (["we", "provider", "you"] as const)
    .map((owner) => ({ owner, layers: by(owner) }))
    .filter((p) => p.layers.length > 0)
    .map((p) =>
      p.owner === "we"
        ? `We manage ${p.layers.join(", ")}`
        : p.owner === "provider"
          ? `The cloud provider runs ${p.layers.join(", ")}`
          : `You manage ${p.layers.join(", ")}`,
    );
  const place = model.units
    ? `Workload placed in rack units ${model.units.from} to ${model.units.to}, ${model.tag.toLowerCase()}.`
    : "Workload placed outside the rack on a hyperscale cloud, joined by the cloud on-ramp from the rack switch.";
  return `${model.name}. ${place} ${parts.join(". ")}.`;
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

type CloudObjectProps = {
  className?: string;
};

/**
 * "The rack": a 42U front elevation beside a "where does your workload run"
 * selector. Choosing a model lights its units (or the on-ramp to a
 * hyperscale cloud), slides a workload tile into place and redraws the
 * We manage / Provider / You manage split.
 */
export function CloudObject({ className }: CloudObjectProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const timers = useRef<number[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [tile, setTile] = useState({ zone: 0, out: false });
  const [entered, setEntered] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const shown = entered || reduced;

  const selectIndex = useCallback(
    (raw: number) => {
      const index = ((raw % MODEL_COUNT) + MODEL_COUNT) % MODEL_COUNT;
      setActiveIndex(index);
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
      if (reduced) {
        setTile({ zone: index, out: false });
        return;
      }
      // Pull the tile out of its slot, carry it to the new place, push it in.
      setTile((t) => ({ zone: t.zone, out: true }));
      timers.current.push(
        window.setTimeout(() => setTile({ zone: index, out: true }), 240),
        window.setTimeout(() => setTile({ zone: index, out: false }), 600),
      );
    },
    [reduced],
  );

  const focusIndex = (index: number) => {
    const next = ((index % MODEL_COUNT) + MODEL_COUNT) % MODEL_COUNT;
    selectIndex(next);
    buttonRefs.current[next]?.focus();
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const keyMap: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: MODEL_COUNT - 1,
    };
    if (event.key in keyMap) {
      event.preventDefault();
      focusIndex(keyMap[event.key]);
    }
  };

  const active = MODELS[activeIndex];
  const publicActive = shown && !active.units;
  const tileOut = tile.out || !shown;
  const ledRunning = shown && inView && !reduced && !tile.out;
  const youFrom = active.owners.indexOf("you");
  const boundary = shown ? (youFrom === -1 ? LAYERS.length : youFrom) : 0;

  const motion = (ms: number, delay = 0) =>
    reduced
      ? { transition: "none" }
      : {
          transitionDuration: `${ms}ms`,
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: EASE,
        };

  const dp = tilePos(tile.zone, tileOut);
  const mp = mTilePos(tile.zone, tileOut);

  return (
    <div
      ref={rootRef}
      className={cn("cdo-root relative w-full text-white", className)}
    >
      <style>{`
        @keyframes cdo-led { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
        .cdo-root .cdo-led { animation: cdo-led 1.4s ${EASE} infinite; animation-play-state: paused; }
        .cdo-root .cdo-led[data-running="true"] { animation-play-state: running; }
        .cdo-root .cdo-t100 { fill: #ffffff; }
        .cdo-root .cdo-t80 { fill: rgb(255 255 255 / 0.8); }
        .cdo-root .cdo-t55 { fill: rgb(255 255 255 / 0.6); }
        .cdo-root .cdo-t50 { fill: rgb(255 255 255 / 0.55); }
        .cdo-root .cdo-t45 { fill: rgb(255 255 255 / 0.5); }
        .cdo-root .cdo-t40 { fill: rgb(255 255 255 / 0.45); }
        .cdo-root .cdo-tred { fill: var(--brand-on-night); }
        @media (prefers-reduced-motion: reduce) {
          .cdo-root .cdo-led { animation: none; }
        }
      `}</style>

      <p aria-live="polite" className="sr-only">
        {captionFor(active)}
      </p>

      <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-center lg:gap-16">
        {/* ---------------- Visual: tablet / desktop ---------------- */}
        <div aria-hidden className="hidden sm:block">
          <svg
            viewBox="0 0 720 620"
            className="block h-auto w-full overflow-visible"
          >
            <RenderDefs prefix="cdo" />
            {/* light pool behind the lit zone */}
            <ellipse
              cx={145}
              cy={300}
              rx={190}
              ry={240}
              fill={K.halo}
              className="transition-opacity"
              style={{ opacity: shown ? 0.9 : 0.25, ...motion(400) }}
            />
            <text
              x={0}
              y={14}
              className="cdo-t55 font-mono text-[12px] uppercase tracking-[0.14em]"
            >
              Rack A · 42U · front
            </text>

            {/* Chassis: brushed metal body, top cap, feet and rails */}
            <g filter={K.shadow}>
              <rect
                x={40}
                y={20}
                width={210}
                height={580}
                rx={6}
                fill={K.metalV}
                stroke="rgb(255 255 255 / 0.28)"
              />
            </g>
            <rect
              x={40.5}
              y={20.5}
              width={209}
              height={14}
              rx={6}
              fill={K.sheen}
            />
            <rect x={58} y={600} width={26} height={8} rx={2} fill="#1c1c1f" />
            <rect x={206} y={600} width={26} height={8} rx={2} fill="#1c1c1f" />
            <rect
              x={47}
              y={INNER_TOP - 2}
              width={196}
              height={INNER_HEIGHT + 4}
              rx={2}
              fill="#0b0b0c"
              stroke="rgb(255 255 255 / 0.08)"
            />
            <rect
              x={48}
              y={INNER_TOP}
              width={12}
              height={INNER_HEIGHT}
              fill={K.metal}
              stroke="rgb(255 255 255 / 0.12)"
            />
            <rect
              x={230}
              y={INNER_TOP}
              width={12}
              height={INNER_HEIGHT}
              fill={K.metal}
              stroke="rgb(255 255 255 / 0.12)"
            />

            {UNITS.map((u) => {
              const y = unitTop(u);
              const zone = zoneOf(u);
              const isTor = u >= TOR_FROM;
              const units = zone >= 0 ? MODELS[zone].units : null;
              const lit = isTor ? publicActive : shown && zone === activeIndex;
              const order = units ? units.to - u : RACK_UNITS - u;
              return (
                <g key={u}>
                  <rect
                    x={52}
                    y={y + UH / 2 - 1.5}
                    width={4}
                    height={3}
                    rx={0.75}
                    fill="#050505"
                    stroke="rgb(255 255 255 / 0.18)"
                    strokeWidth={0.5}
                  />
                  <rect
                    x={234}
                    y={y + UH / 2 - 1.5}
                    width={4}
                    height={3}
                    rx={0.75}
                    fill="#050505"
                    stroke="rgb(255 255 255 / 0.18)"
                    strokeWidth={0.5}
                  />
                  {(u === 1 || u % 6 === 0) && (
                    <text
                      x={34}
                      y={y + UH / 2 + 4}
                      textAnchor="end"
                      className="cdo-t45 font-mono text-[11px]"
                    >
                      {u}
                    </text>
                  )}
                  <rect
                    x={SLOT_X}
                    y={y + 1.5}
                    width={SLOT_W}
                    height={UH - 3}
                    rx={1.5}
                    fill={isTor || zone >= 0 ? K.panel : "#0d0d0e"}
                    stroke={
                      isTor
                        ? "rgb(255 255 255 / 0.3)"
                        : "rgb(255 255 255 / 0.13)"
                    }
                  />
                  {(isTor || zone >= 0) && (
                    <>
                      {/* bevel highlight and status LED */}
                      <rect
                        x={SLOT_X + 1}
                        y={y + 2}
                        width={SLOT_W - 2}
                        height={1}
                        fill="rgb(255 255 255 / 0.1)"
                      />
                      <circle
                        cx={SLOT_X + SLOT_W - 7}
                        cy={y + UH / 2}
                        r={1.4}
                        fill={lit ? "#ffffff" : "rgb(255 255 255 / 0.28)"}
                      />
                    </>
                  )}
                  {(zone >= 0 || isTor) && (
                    <rect
                      x={SLOT_X}
                      y={y + 1.5}
                      width={SLOT_W}
                      height={UH - 3}
                      rx={1.5}
                      fill={K.red}
                      filter={K.glow}
                      className="transition-opacity"
                      style={{
                        opacity: lit ? 0.92 : 0,
                        ...motion(220, lit ? order * 28 : 0),
                      }}
                    />
                  )}
                  {isTor && (
                    <g fill="rgb(255 255 255 / 0.55)">
                      {Array.from({ length: 12 }, (_, p) => (
                        <rect
                          key={p}
                          x={SLOT_X + 10 + p * 9}
                          y={y + UH / 2 - 2}
                          width={6}
                          height={4}
                        />
                      ))}
                    </g>
                  )}
                </g>
              );
            })}

            {/* Switch label */}
            <text
              x={266}
              y={unitTop(40) + UH / 2 + 4}
              className={cn(
                "font-mono text-[12px] uppercase tracking-[0.12em]",
                publicActive ? "cdo-tred" : "cdo-t50",
              )}
            >
              Top-of-rack switch
            </text>

            {/* Rack zone brackets and labels */}
            {MODELS.map((m, index) => {
              if (!m.units) return null;
              const top = unitTop(m.units.to) + 1.5;
              const bottom = unitTop(m.units.from) + UH - 1.5;
              const mid = (top + bottom) / 2;
              const isActive = index === activeIndex;
              return (
                <g key={m.key}>
                  <path
                    d={`M248 ${top} H256 V${bottom} H248`}
                    fill="none"
                    stroke={
                      isActive ? "var(--brand)" : "rgb(255 255 255 / 0.25)"
                    }
                    strokeWidth={isActive ? 2 : 1}
                  />
                  <text
                    x={266}
                    y={mid - 3}
                    className={cn(
                      "font-mono text-[12px] uppercase tracking-[0.12em]",
                      isActive ? "cdo-tred" : "cdo-t55",
                    )}
                  >
                    {m.tag}
                  </text>
                  <text
                    x={266}
                    y={mid + 14}
                    className={cn(
                      "font-mono text-[11px] tracking-[0.12em]",
                      isActive ? "cdo-t80" : "cdo-t40",
                    )}
                  >
                    U{m.units.from}–U{m.units.to}
                  </text>
                </g>
              );
            })}

            {/* Cloud on-ramp: faint dashed route, drawn solid when chosen */}
            <path
              d={ONRAMP_PATH}
              fill="none"
              stroke="rgb(255 255 255 / 0.25)"
              strokeDasharray="3 5"
            />
            <path
              d={ONRAMP_PATH}
              fill="none"
              stroke="var(--brand)"
              strokeWidth={2}
              filter={K.glow}
              strokeDasharray={ONRAMP_LEN}
              className="transition-[stroke-dashoffset]"
              style={{
                strokeDashoffset: publicActive ? 0 : ONRAMP_LEN,
                ...motion(500),
              }}
            />
            <text
              x={420}
              y={TOR_MID - 9}
              className={cn(
                "font-mono text-[12px] uppercase tracking-[0.12em]",
                publicActive ? "cdo-tred" : "cdo-t50",
              )}
            >
              Cloud on-ramp
            </text>

            {publicActive && !reduced ? (
              <circle r={3.5} fill="#ffffff" filter={K.glow}>
                <animateMotion
                  dur="1.8s"
                  repeatCount="indefinite"
                  path={ONRAMP_PATH}
                />
              </circle>
            ) : null}

            {/* Hyperscale cloud beside the rack: smoked glass */}
            <path
              d={CLOUD_PATH}
              transform={`translate(${CLOUD_X} ${CLOUD_Y + 10}) scale(${CLOUD_S})`}
              fill="#000000"
              opacity={0.45}
              style={{ filter: "blur(10px)" }}
            />
            <path
              d={CLOUD_PATH}
              transform={`translate(${CLOUD_X} ${CLOUD_Y}) scale(${CLOUD_S})`}
              vectorEffect="non-scaling-stroke"
              fill={K.glass}
              stroke={publicActive ? "#ffffff" : "rgb(255 255 255 / 0.35)"}
              strokeWidth={publicActive ? 1.5 : 1}
              filter={publicActive ? K.softGlow : undefined}
            />
            <text
              x={CLOUD_X + 110 * CLOUD_S}
              y={CLOUD_Y + 70 * CLOUD_S}
              textAnchor="middle"
              className={cn(
                "font-mono text-[12px] uppercase tracking-[0.12em]",
                publicActive ? "cdo-tred" : "cdo-t55",
              )}
            >
              Hyperscale cloud
            </text>

            {/* Workload tile */}
            <g
              className="transition-[transform,opacity]"
              style={{
                transform: `translate(${dp.x}px, ${dp.y}px)`,
                opacity: shown ? 1 : 0,
                ...motion(340),
              }}
            >
              <rect
                x={0}
                y={0}
                width={TILE_W}
                height={TILE_H}
                rx={3}
                fill={K.metal}
                stroke="#ffffff"
                strokeWidth={1.25}
                filter={K.shadow}
              />
              <rect
                x={1}
                y={1}
                width={TILE_W - 2}
                height={8}
                rx={3}
                fill={K.sheen}
              />
              <rect
                x={6}
                y={4}
                width={3}
                height={TILE_H - 8}
                fill="rgb(255 255 255 / 0.5)"
              />
              <rect
                x={TILE_W - 9}
                y={4}
                width={3}
                height={TILE_H - 8}
                fill="rgb(255 255 255 / 0.5)"
              />
              <text
                x={16}
                y={TILE_H / 2 + 4}
                className="cdo-t100 font-mono text-[12px] uppercase tracking-[0.14em]"
              >
                Workload
              </text>
              {Array.from({ length: 5 }, (_, v) => (
                <rect
                  key={v}
                  x={104 + v * 7}
                  y={9}
                  width={2}
                  height={TILE_H - 18}
                  fill="rgb(255 255 255 / 0.25)"
                />
              ))}
              <circle
                cx={TILE_W - 20}
                cy={TILE_H / 2}
                r={3.5}
                fill="var(--brand)"
                filter={K.glow}
                className="cdo-led"
                data-running={ledRunning}
              />
            </g>
          </svg>
        </div>

        {/* ---------------- Visual: phone, simplified ---------------- */}
        <div aria-hidden className="sm:hidden">
          <svg
            viewBox="0 0 340 226"
            className="block h-auto w-full overflow-visible"
          >
            <rect
              x={M_RACK_X}
              y={M_TOR_Y - 8}
              width={M_RACK_W}
              height={
                M_BLOCK_TOP +
                RACK_ORDER.length * (M_BLOCK_H + M_BLOCK_GAP) -
                M_TOR_Y +
                2
              }
              rx={4}
              fill="none"
              stroke="rgb(255 255 255 / 0.35)"
            />
            {/* Switch */}
            <rect
              x={M_INNER_X}
              y={M_TOR_Y}
              width={M_INNER_W}
              height={16}
              rx={2}
              fill="rgb(255 255 255 / 0.14)"
              stroke="rgb(255 255 255 / 0.15)"
            />
            <rect
              x={M_INNER_X}
              y={M_TOR_Y}
              width={M_INNER_W}
              height={16}
              rx={2}
              fill="var(--brand)"
              className="transition-opacity"
              style={{ opacity: publicActive ? 0.85 : 0, ...motion(220) }}
            />

            {RACK_ORDER.map((index) => {
              const m = MODELS[index];
              const y = mBlockY(index);
              const isActive = shown && index === activeIndex;
              return (
                <g key={m.key}>
                  <rect
                    x={M_INNER_X}
                    y={y}
                    width={M_INNER_W}
                    height={M_BLOCK_H}
                    rx={2}
                    fill="rgb(255 255 255 / 0.05)"
                    stroke="rgb(255 255 255 / 0.15)"
                  />
                  <rect
                    x={M_INNER_X}
                    y={y}
                    width={M_INNER_W}
                    height={M_BLOCK_H}
                    rx={2}
                    fill="var(--brand)"
                    className="transition-opacity"
                    style={{ opacity: isActive ? 0.85 : 0, ...motion(220) }}
                  />
                  <text
                    x={M_INNER_X + 8}
                    y={y + M_BLOCK_H / 2 + 4}
                    className="cdo-t100 font-mono text-[12px] tracking-[0.12em]"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </text>
                </g>
              );
            })}

            {/* On-ramp and cloud */}
            <path
              d={`M${M_RACK_X + M_RACK_W} ${M_TOR_Y + 8} H272 V${M_CLOUD_Y + 4}`}
              fill="none"
              stroke="rgb(255 255 255 / 0.25)"
              strokeDasharray="3 4"
            />
            <path
              d={`M${M_RACK_X + M_RACK_W} ${M_TOR_Y + 8} H272 V${M_CLOUD_Y + 4}`}
              fill="none"
              stroke="var(--brand)"
              strokeWidth={2}
              strokeDasharray={200}
              className="transition-[stroke-dashoffset]"
              style={{
                strokeDashoffset: publicActive ? 0 : 200,
                ...motion(500),
              }}
            />
            <text
              x={170}
              y={M_TOR_Y + 2}
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.1em]",
                publicActive ? "cdo-tred" : "cdo-t50",
              )}
            >
              On-ramp
            </text>
            <path
              d={CLOUD_PATH}
              transform={`translate(${M_CLOUD_X} ${M_CLOUD_Y}) scale(${M_CLOUD_S})`}
              fill="none"
              stroke={publicActive ? "#ffffff" : "rgb(255 255 255 / 0.35)"}
              vectorEffect="non-scaling-stroke"
            />
            <text
              x={M_CLOUD_X + 55}
              y={M_CLOUD_Y + 90}
              textAnchor="middle"
              className={cn(
                "font-mono text-[11px] uppercase tracking-[0.1em]",
                publicActive ? "cdo-tred" : "cdo-t55",
              )}
            >
              02 Hyperscale
            </text>

            <g
              className="transition-[transform,opacity]"
              style={{
                transform: `translate(${mp.x}px, ${mp.y}px)`,
                opacity: shown ? 1 : 0,
                ...motion(340),
              }}
            >
              <rect
                x={0}
                y={0}
                width={M_TILE_W}
                height={M_TILE_H}
                rx={2}
                fill="#0c0c0d"
                stroke="#ffffff"
              />
              <circle
                cx={M_TILE_W - 10}
                cy={M_TILE_H / 2}
                r={2.5}
                fill="var(--brand)"
                className="cdo-led"
                data-running={ledRunning}
              />
              <rect
                x={6}
                y={M_TILE_H / 2 - 1}
                width={50}
                height={2}
                fill="rgb(255 255 255 / 0.5)"
              />
            </g>
          </svg>
        </div>

        {/* ---------------- Panel ---------------- */}
        <div className="flex flex-col">
          <p
            id="cdo-selector-label"
            className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/60"
          >
            Where does your workload run?
          </p>

          <ol
            role="group"
            aria-labelledby="cdo-selector-label"
            className="mt-4 flex flex-col border-t border-white/15"
          >
            {MODELS.map((m, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={m.key} className="border-b border-white/15">
                  <button
                    ref={(node) => {
                      buttonRefs.current[index] = node;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectIndex(index)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={cn(
                      "flex min-h-11 w-full items-center gap-4 py-2.5 text-left transition-colors duration-200",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                      isActive
                        ? "text-white"
                        : "text-white/55 hover:text-white",
                    )}
                    style={{ transitionTimingFunction: EASE }}
                  >
                    <span
                      className={cn(
                        "w-6 shrink-0 font-mono text-[0.6875rem] tracking-[0.14em]",
                        isActive
                          ? "text-[var(--brand-on-night)]"
                          : "text-white/40",
                      )}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-base font-medium tracking-tight">
                      {m.name}
                    </span>
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 bg-[var(--brand)] transition-opacity duration-200",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="mt-8">
            <p className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-[var(--brand-on-night)]">
              {placeLabel(active)}
            </p>
            <h3
              key={active.key}
              className="mt-2 font-heading text-2xl font-medium tracking-tight motion-safe:animate-[fade-in-up_300ms_var(--ease-standard)_both]"
            >
              {active.name}
            </h3>
            <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-white/75">
              {active.body}
            </p>
          </div>

          {/* Responsibility split */}
          <div aria-hidden className="mt-6">
            <div className="flex flex-wrap gap-x-4 gap-y-2 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/75">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 bg-[var(--brand)]" />
                {OWNER_LABEL.we}
              </span>
              <span className="flex items-center gap-2">
                <span
                  className="h-2 w-2"
                  style={{ backgroundColor: PROVIDER_FILL }}
                />
                {OWNER_LABEL.provider}
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 border border-white/40" />
                {OWNER_LABEL.you}
              </span>
            </div>
            <div className="relative mt-4" style={{ overflowX: "clip" }}>
              <div className="grid grid-cols-6">
                {LAYERS.map((layer, i) => {
                  const owner = shown ? active.owners[i] : "you";
                  return (
                    <div
                      key={layer}
                      className="relative h-10 border border-white/20 [&:not(:first-child)]:border-l-0"
                    >
                      <span
                        className="absolute inset-0 bg-[var(--brand)] transition-opacity"
                        style={{
                          opacity: owner === "we" ? 0.85 : 0,
                          ...motion(240, i * 45),
                        }}
                      />
                      <span
                        className="absolute inset-0 transition-opacity"
                        style={{
                          backgroundColor: PROVIDER_FILL,
                          opacity: owner === "provider" ? 1 : 0,
                          ...motion(240, i * 45),
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <div
                className="pointer-events-none absolute -inset-y-2 left-0 w-full transition-transform"
                style={{
                  transform: `translateX(${(boundary / LAYERS.length) * 100}%)`,
                  ...motion(420),
                }}
              >
                <span className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white" />
              </div>
            </div>
            <div className="mt-2.5 grid grid-cols-6">
              {LAYERS.map((layer) => (
                <span
                  key={layer}
                  className="hyphens-manual px-0.5 text-center font-mono text-[0.6875rem] uppercase leading-tight text-white/60"
                >
                  {layer}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

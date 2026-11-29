"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type JSX,
  type KeyboardEvent,
} from "react";
import { ArrowRightIcon, LayersIcon } from "lucide-react";

import {
  PLATFORM_LAYERS,
  type PlatformLayerIcon,
} from "@/constants/platform-layers";
import { cn } from "@/lib/utils";

const LAYER_COUNT = PLATFORM_LAYERS.length;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const TILT_DEG = 55;
const COS_TILT = Math.cos((TILT_DEG * Math.PI) / 180);
const SIN_TILT = Math.sin((TILT_DEG * Math.PI) / 180);
/** Packet loop length; arrival points are fractions of it (see keyframes). */
const PACKET_MS = 3600;
const PACKET_ARRIVALS = [0.05, 0.24, 0.42, 0.6, 0.78];

type Geometry = {
  /** Plate side (px). */
  size: number;
  /** Slab thickness (px, local Z). */
  depth: number;
  /** Stage box. */
  stageW: number;
  stageH: number;
  /** Packed: gap under the lifted plate, then gap between packed plates. */
  clearance: number;
  packGap: number;
  /** Exploded: uniform gap between plates. */
  fanGap: number;
  labelPx: number;
};

/** Phones (< 640px): smaller plates, taller fan-out relative to plate size. */
const COMPACT: Geometry = {
  size: 184,
  depth: 18,
  stageW: 300,
  stageH: 444,
  clearance: 78,
  packGap: 50,
  fanGap: 66,
  labelPx: 8.5,
};

const WIDE: Geometry = {
  size: 288,
  depth: 24,
  stageW: 448,
  stageH: 600,
  clearance: 68,
  packGap: 28,
  fanGap: 82,
  labelPx: 10,
};

function derived(g: Geometry) {
  const halfW = g.size / Math.SQRT2;
  const halfH = halfW * COS_TILT;
  const depthScreen = g.depth * SIN_TILT;
  return { halfW, halfH, depthScreen };
}

/** Screen Y of each visual slot's top-face centre, centred in the stage. */
function slotYs(g: Geometry, exploded: boolean) {
  const { halfH, depthScreen } = derived(g);
  const offsets = Array.from({ length: LAYER_COUNT }, (_, slot) => {
    if (exploded) return slot * g.fanGap;
    if (slot === 0) return 0;
    return g.clearance + (slot - 1) * g.packGap;
  });
  const span = offsets[LAYER_COUNT - 1];
  const extent = span + 2 * halfH + depthScreen;
  const top = (g.stageH - extent) / 2 + halfH;
  return offsets.map((offset) => top + offset);
}

const SLOTS = {
  compact: { packed: slotYs(COMPACT, false), exploded: slotYs(COMPACT, true) },
  wide: { packed: slotYs(WIDE, false), exploded: slotYs(WIDE, true) },
};

/** Px custom properties for both breakpoints; CSS picks one by media query. */
function dual(name: string, compact: number, wide: number) {
  return {
    [`--${name}-c`]: `${compact.toFixed(2)}px`,
    [`--${name}-w`]: `${wide.toFixed(2)}px`,
  } as CSSProperties;
}

/** The active layer takes the top slot; the rest keep their order below. */
function slotOf(index: number, activeIndex: number) {
  if (index === activeIndex) return 0;
  return index < activeIndex ? index + 1 : index;
}

function geometryVars(g: Geometry) {
  const { halfW, halfH, depthScreen } = derived(g);
  return `
    --S: ${g.size}px;
    --D: ${g.depth}px;
    --stage-w: ${g.stageW}px;
    --stage-h: ${g.stageH}px;
    --G: ${g.fanGap}px;
    --hw: ${halfW.toFixed(2)}px;
    --hh: ${halfH.toFixed(2)}px;
    --ds: ${depthScreen.toFixed(2)}px;
    --label: ${g.labelPx}px;
  `;
}

const VAR_NAMES = ["y", "pt", "ph", "p0"] as const;

function pickVars(suffix: "c" | "w") {
  return VAR_NAMES.map((name) => `--${name}: var(--${name}-${suffix});`).join(
    " ",
  );
}

const STYLES = `
.plx-root { ${geometryVars(COMPACT)} ${pickVars("c")} }
.plx-root * { ${pickVars("c")} }
@media (min-width: 640px) {
  .plx-root { ${geometryVars(WIDE)} ${pickVars("w")} }
  .plx-root * { ${pickVars("w")} }
}
.plx-root {
  --plx-ease: ${EASE};
  --plx-face: #151517;
  --plx-face-lit: #222226;
  --plx-side-r: #111113;
  --plx-side-l: #0d0d0f;
  --plx-edge: rgba(255, 255, 255, 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  color: #fff;
}
@media (min-width: 1024px) {
  .plx-root { flex-direction: row; justify-content: center; gap: 5rem; }
}
.plx-stage {
  position: relative;
  flex-shrink: 0;
  width: var(--stage-w);
  max-width: 100%;
  height: var(--stage-h);
}
.plx-scene { position: absolute; inset: 0; transform-style: preserve-3d; }
.plx-plate {
  position: absolute;
  top: 0;
  left: 50%;
  width: var(--S);
  height: var(--S);
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  transform-style: preserve-3d;
  transform: translate(-50%, -50%) translateY(var(--y)) rotateX(${TILT_DEG}deg) rotateZ(-45deg);
  transition: transform 360ms var(--plx-ease);
}
.plx-root[data-motion="explode"] .plx-plate { transition-duration: 640ms; }
.plx-top {
  position: absolute;
  inset: 0;
  border: 1px solid var(--plx-edge);
  border-radius: 4px;
  background: var(--plx-face);
  transition: background-color 240ms var(--plx-ease), border-color 240ms var(--plx-ease);
}
.plx-plate:hover .plx-top { border-color: rgba(255, 255, 255, 0.3); }
.plx-plate[data-active="true"] .plx-top {
  background: var(--plx-face-lit);
  border-color: var(--brand);
}
.plx-side-r, .plx-side-l {
  position: absolute;
  border: 1px solid var(--plx-edge);
  transition: background-color 240ms var(--plx-ease);
}
.plx-side-r {
  left: 0;
  top: 100%;
  width: 100%;
  height: var(--D);
  transform-origin: top center;
  transform: rotateX(-90deg);
  background: var(--plx-side-r);
  display: flex;
  align-items: center;
  overflow: hidden;
  padding-left: 0.875rem;
  font-family: var(--font-mono);
  font-size: var(--label);
  line-height: 1;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.6);
}
.plx-side-r b { font-weight: 400; color: rgba(255, 255, 255, 0.35); margin-right: 0.75em; }
.plx-side-l {
  top: 0;
  left: calc(var(--D) * -1);
  width: var(--D);
  height: 100%;
  transform-origin: center right;
  transform: rotateY(-90deg);
  background: var(--plx-side-l);
}
.plx-plate[data-active="true"] .plx-side-r { background: #18181b; color: var(--brand-on-night); }
.plx-plate[data-active="true"] .plx-side-r b { color: var(--brand-on-night); }
.plx-plate[data-active="true"] .plx-side-l { background: #121214; }
.plx-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  animation: plx-art-in 420ms var(--plx-ease) both;
}
@keyframes plx-art-in { from { opacity: 0; transform: scale(0.94); } to { opacity: 1; transform: scale(1); } }

/* Overlay: connector posts, packet, arrival rings (2D, over the 3D scene). */
.plx-overlay { position: absolute; inset: 0; pointer-events: none; }
.plx-post {
  position: absolute;
  top: var(--pt);
  height: var(--ph);
  width: 1px;
  background: rgba(255, 255, 255, 0.28);
  opacity: 0;
  transform: scaleY(0);
  transform-origin: top;
  transition: opacity 200ms var(--plx-ease), transform 200ms var(--plx-ease);
}
.plx-post[data-side="l"] { left: calc(50% - var(--hw)); }
.plx-post[data-side="r"] { left: calc(50% + var(--hw) - 1px); }
.plx-root[data-exploded="true"] .plx-post {
  opacity: 1;
  transform: scaleY(1);
  transition-duration: 420ms;
  transition-delay: 380ms;
}
.plx-packet, .plx-ring {
  position: absolute;
  left: 50%;
  top: var(--p0);
  display: none;
}
.plx-packet { width: 16px; height: 10px; margin: -5px 0 0 -8px; }
.plx-ring {
  width: 34px;
  height: ${(34 * COS_TILT).toFixed(1)}px;
  margin: ${(-17 * COS_TILT).toFixed(1)}px 0 0 -17px;
  border: 1px solid var(--brand);
  border-radius: 50%;
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .plx-root[data-exploded="true"][data-settled="true"] .plx-packet,
  .plx-root[data-exploded="true"][data-settled="true"] .plx-ring { display: block; }
  .plx-packet { animation: plx-packet ${PACKET_MS}ms var(--plx-ease) infinite; }
  .plx-ring { animation: plx-ring ${PACKET_MS}ms var(--plx-ease) infinite; }
  .plx-root:not([data-running="true"]) .plx-packet,
  .plx-root:not([data-running="true"]) .plx-ring,
  .plx-root:not([data-running="true"]) .plx-anim,
  .plx-root:not([data-running="true"]) .plx-spin { animation-play-state: paused; }
}
@keyframes plx-packet {
  0% { transform: translateY(0); opacity: 0; }
  5% { transform: translateY(0); opacity: 1; }
  14% { transform: translateY(0); }
  24% { transform: translateY(var(--G)); }
  32% { transform: translateY(var(--G)); }
  42% { transform: translateY(calc(var(--G) * 2)); }
  50% { transform: translateY(calc(var(--G) * 2)); }
  60% { transform: translateY(calc(var(--G) * 3)); }
  68% { transform: translateY(calc(var(--G) * 3)); }
  78% { transform: translateY(calc(var(--G) * 4)); opacity: 1; }
  90% { transform: translateY(calc(var(--G) * 4)); opacity: 1; }
  96%, 100% { transform: translateY(calc(var(--G) * 4)); opacity: 0; }
}
@keyframes plx-ring {
  0% { opacity: 0.9; transform: scale(0.35); }
  14% { opacity: 0; transform: scale(1.5); }
  100% { opacity: 0; transform: scale(1.5); }
}

/* Plate scenes (SVG on the active top face). */
.plx-anim { transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: no-preference) {
  .plx-route { animation: plx-dash 1.6s linear infinite; }
  .plx-pip { animation: plx-pip 2.8s var(--plx-ease) infinite both; }
  .plx-blink { animation: plx-blink 2.4s steps(1, end) infinite; }
  .plx-pulse { animation: plx-pulse 2.6s var(--plx-ease) infinite; }
  .plx-ping { animation: plx-ping 2.6s var(--plx-ease) infinite; }
  .plx-spin { animation: plx-spin 7s linear infinite; transform-box: view-box; transform-origin: 50% 50%; }
}
@keyframes plx-dash { to { stroke-dashoffset: -14; } }
@keyframes plx-pip {
  0% { transform: translateX(0); opacity: 0; }
  12% { opacity: 1; }
  80% { opacity: 1; }
  100% { transform: translateX(58px); opacity: 0; }
}
@keyframes plx-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.25; } }
@keyframes plx-pulse { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
@keyframes plx-ping { 0% { transform: scale(0.6); opacity: 0.9; } 70%, 100% { transform: scale(2.4); opacity: 0; } }
@keyframes plx-spin { to { transform: rotate(360deg); } }

@media (prefers-reduced-motion: reduce) {
  .plx-plate, .plx-top, .plx-side-r, .plx-side-l, .plx-post { transition: none !important; }
  .plx-art { animation: none; }
}

/* Panel */
.plx-panel { width: 100%; min-width: 0; max-width: 32rem; }
@media (min-width: 1024px) { .plx-panel { max-width: 28rem; } }
.plx-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 0.75rem;
}
.plx-mono {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.plx-explode {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  padding: 0 0.875rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 999px;
  color: #fff;
  background: transparent;
  cursor: pointer;
  transition: background-color 200ms var(--plx-ease), border-color 200ms var(--plx-ease);
}
.plx-explode:hover { background: rgba(255, 255, 255, 0.06); border-color: rgba(255, 255, 255, 0.3); }
.plx-explode[aria-pressed="true"] { border-color: rgba(255, 255, 255, 0.45); background: rgba(255, 255, 255, 0.08); }
.plx-explode kbd {
  font: inherit;
  padding: 0.125rem 0.375rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.55);
}
.plx-list {
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  padding: 0.375rem;
}
.plx-list ul { display: flex; flex-direction: column; gap: 2px; margin: 0; padding: 0; list-style: none; }
.plx-row {
  display: flex;
  width: 100%;
  min-height: 44px;
  align-items: center;
  gap: 0.875rem;
  padding: 0.625rem 0.875rem;
  border: 0;
  border-radius: 14px;
  background: transparent;
  color: rgba(255, 255, 255, 0.72);
  text-align: left;
  cursor: pointer;
  transition: background-color 200ms var(--plx-ease), color 200ms var(--plx-ease);
}
@media (min-width: 1024px) { .plx-row { min-height: 52px; } }
.plx-row:hover { background: rgba(255, 255, 255, 0.04); color: #fff; }
.plx-row[aria-pressed="true"] {
  background: rgba(255, 255, 255, 0.07);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.15);
  color: #fff;
}
.plx-row-num { color: rgba(255, 255, 255, 0.4); flex-shrink: 0; }
.plx-row[aria-pressed="true"] .plx-row-num { color: var(--brand-on-night); }
.plx-row-title { flex: 1; min-width: 0; font-weight: 600; letter-spacing: -0.01em; }
.plx-row-tag { flex-shrink: 0; font-size: 0.8125rem; color: rgba(255, 255, 255, 0.5); }
.plx-caption { margin-top: 1.25rem; min-height: 3rem; font-size: 0.9375rem; line-height: 1.6; color: rgba(255, 255, 255, 0.7); }
.plx-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 44px;
  margin-top: 0.5rem;
  font-weight: 500;
  color: #fff;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.3);
  text-underline-offset: 6px;
  transition: text-decoration-color 200ms var(--plx-ease);
}
.plx-link:hover { text-decoration-color: var(--brand); }
.plx-link svg { transition: transform 200ms var(--plx-ease); }
@media (prefers-reduced-motion: no-preference) { .plx-link:hover svg { transform: translateX(3px); } }
.plx-row:focus-visible, .plx-explode:focus-visible, .plx-link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
`;

/* ------------------------------------------------------------------ */
/* Plate scenes: what each layer carries, drawn flat on the top face.  */
/* ------------------------------------------------------------------ */

const LINE = "rgba(255,255,255,0.32)";
const FAINT = "rgba(255,255,255,0.16)";
const DOT = "rgba(255,255,255,0.8)";
const RED = "var(--brand)";
const NIGHT = "#222226";

function ConnectivityScene() {
  const nodes: Array<[number, number]> = [
    [20, 26],
    [62, 16],
    [46, 50],
    [22, 76],
    [80, 70],
    [84, 34],
  ];
  const routes: Array<[number, number]> = [
    [0, 1],
    [1, 5],
    [2, 5],
    [2, 3],
    [3, 4],
    [5, 4],
    [1, 2],
  ];
  return (
    <>
      {routes.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={nodes[a][0]}
          y1={nodes[a][1]}
          x2={nodes[b][0]}
          y2={nodes[b][1]}
          stroke={LINE}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <polyline
        className="plx-route plx-anim"
        points={`${nodes[0].join(",")} ${nodes[2].join(",")} ${nodes[4].join(",")}`}
        fill="none"
        stroke={RED}
        strokeWidth={1.6}
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      {nodes.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={2.6}
          fill={i === 0 || i === 2 || i === 4 ? RED : NIGHT}
          stroke={i === 0 || i === 2 || i === 4 ? RED : DOT}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </>
  );
}

function MessagingScene() {
  const lanes = [30, 50, 70];
  return (
    <>
      <rect
        x={8}
        y={20}
        width={8}
        height={60}
        rx={1.5}
        fill="none"
        stroke={LINE}
        vectorEffect="non-scaling-stroke"
      />
      {lanes.map((y, lane) => (
        <g key={y}>
          <line
            x1={18}
            y1={y}
            x2={82}
            y2={y}
            stroke={FAINT}
            vectorEffect="non-scaling-stroke"
          />
          <rect
            x={85}
            y={y - 6}
            width={7}
            height={12}
            rx={1.5}
            fill="none"
            stroke={LINE}
            vectorEffect="non-scaling-stroke"
          />
          {[0, 1].map((n) => {
            const isRed = lane === 1 && n === 0;
            return (
              <rect
                key={n}
                className="plx-pip plx-anim"
                x={18}
                y={y - 1.8}
                width={7}
                height={3.6}
                rx={1}
                fill={isRed ? RED : DOT}
                style={{
                  animationDelay: `${(lane * 0.45 + n * 1.4).toFixed(2)}s`,
                  // Static frame (reduced motion): spread pips along the lane.
                  transform: `translateX(${12 + n * 26 + lane * 6}px)`,
                }}
              />
            );
          })}
        </g>
      ))}
    </>
  );
}

function CloudScene() {
  const rows = [18, 42, 66];
  const racks = [0, 1, 2, 3, 4];
  return (
    <>
      {rows.map((y, row) => (
        <g key={y}>
          {racks.map((rack) => {
            const x = 14 + rack * 15;
            const isRed = row === 1 && rack === 2;
            return (
              <g key={rack}>
                <rect
                  x={x}
                  y={y}
                  width={11}
                  height={16}
                  rx={1}
                  fill="rgba(255,255,255,0.03)"
                  stroke={LINE}
                  vectorEffect="non-scaling-stroke"
                />
                {[5, 9, 13].map((u) => (
                  <line
                    key={u}
                    x1={x + 2}
                    y1={y + u}
                    x2={x + 7}
                    y2={y + u}
                    stroke={FAINT}
                    vectorEffect="non-scaling-stroke"
                  />
                ))}
                <rect
                  className="plx-blink plx-anim"
                  x={x + 7.6}
                  y={y + 2}
                  width={1.8}
                  height={1.8}
                  fill={isRed ? RED : DOT}
                  style={{
                    animationDelay: `${((row * 5 + rack) * 0.37) % 2.4}s`,
                  }}
                />
              </g>
            );
          })}
        </g>
      ))}
    </>
  );
}

function IotScene() {
  const devices: Array<[number, number]> = [
    [16, 20],
    [34, 12],
    [72, 14],
    [86, 30],
    [14, 46],
    [28, 62],
    [80, 54],
    [66, 82],
    [42, 86],
    [18, 84],
    [88, 80],
    [58, 30],
  ];
  const linked = [1, 6, 8];
  const red = 6;
  return (
    <>
      {linked.map((i) => (
        <line
          key={i}
          x1={50}
          y1={52}
          x2={devices[i][0]}
          y2={devices[i][1]}
          stroke={i === red ? RED : FAINT}
          strokeDasharray="2 2"
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <rect
        x={45}
        y={47}
        width={10}
        height={10}
        rx={1.5}
        fill={NIGHT}
        stroke={DOT}
        vectorEffect="non-scaling-stroke"
      />
      {devices.map(([x, y], i) =>
        i === red ? (
          <g key={i}>
            <circle
              className="plx-ping plx-anim"
              cx={x}
              cy={y}
              r={2.4}
              fill="none"
              stroke={RED}
              vectorEffect="non-scaling-stroke"
              opacity={0}
            />
            <circle cx={x} cy={y} r={2.2} fill={RED} />
          </g>
        ) : (
          <circle
            key={i}
            className="plx-pulse plx-anim"
            cx={x}
            cy={y}
            r={1.8}
            fill={DOT}
            style={{ animationDelay: `${(i * 0.29).toFixed(2)}s` }}
          />
        ),
      )}
    </>
  );
}

/** Fixed precision so server and client render identical attributes. */
const round = (value: number) => Math.round(value * 100) / 100;

function SecurityScene() {
  const ticks = Array.from({ length: 24 }, (_, i) => (i * Math.PI * 2) / 24);
  return (
    <>
      {ticks.map((a, i) => (
        <line
          key={i}
          x1={round(50 + Math.cos(a) * 39)}
          y1={round(50 + Math.sin(a) * 39)}
          x2={round(50 + Math.cos(a) * 42)}
          y2={round(50 + Math.sin(a) * 42)}
          stroke={FAINT}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <circle
        cx={50}
        cy={50}
        r={34}
        fill="none"
        stroke={LINE}
        vectorEffect="non-scaling-stroke"
      />
      <circle
        className="plx-spin"
        cx={50}
        cy={50}
        r={34}
        fill="none"
        stroke={RED}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeDasharray="34 180"
      />
      <circle
        cx={50}
        cy={50}
        r={22}
        fill="none"
        stroke={FAINT}
        strokeDasharray="2 3"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M45.5 49 v-3.5 a4.5 4.5 0 0 1 9 0 V49"
        fill="none"
        stroke={DOT}
        vectorEffect="non-scaling-stroke"
      />
      <rect
        x={43}
        y={49}
        width={14}
        height={10}
        rx={1.5}
        fill={NIGHT}
        stroke={DOT}
        vectorEffect="non-scaling-stroke"
      />
    </>
  );
}

const SCENES: Record<PlatformLayerIcon, () => JSX.Element> = {
  globe: ConnectivityScene,
  message: MessagingScene,
  cloud: CloudScene,
  chip: IotScene,
  shield: SecurityScene,
};

type PlatformLayersInteractiveProps = {
  labelledBy: string;
  className?: string;
};

/**
 * Interactive isometric stack + list. Hover/click/keyboard select a layer
 * (it lifts to the top and shows what it carries); "Explode" (button or E)
 * fans the stack open and sends one packet down through every layer.
 * Nothing autoplays offscreen; the visual is aria-hidden, a11y lives in the
 * rows, the toggle and the live caption.
 */
export function PlatformLayersInteractive({
  labelledBy,
  className,
}: PlatformLayersInteractiveProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exploded, setExploded] = useState(false);
  const [settled, setSettled] = useState(false);
  const [motion, setMotion] = useState<"select" | "explode">("select");
  const [running, setRunning] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setRunning(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Packet starts once the plates have fanned out (and restarts on reselect).
  useEffect(() => {
    if (!exploded) return;
    const timer = window.setTimeout(() => setSettled(true), 720);
    return () => {
      window.clearTimeout(timer);
      setSettled(false);
    };
  }, [exploded, activeIndex]);

  const selectIndex = useCallback((index: number) => {
    setMotion("select");
    setActiveIndex(((index % LAYER_COUNT) + LAYER_COUNT) % LAYER_COUNT);
  }, []);

  const toggleExploded = useCallback(() => {
    setMotion("explode");
    setExploded((value) => !value);
  }, []);

  const focusIndex = (index: number) => {
    selectIndex(index);
    buttonRefs.current[index]?.focus();
  };

  const onRowKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      focusIndex((index + 1) % LAYER_COUNT);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      focusIndex((index - 1 + LAYER_COUNT) % LAYER_COUNT);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusIndex(LAYER_COUNT - 1);
    }
  };

  const onRootKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (
      (event.key === "e" || event.key === "E") &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey
    ) {
      event.preventDefault();
      toggleExploded();
    }
  };

  const activeLayer = PLATFORM_LAYERS[activeIndex];
  const mode = exploded ? "exploded" : "packed";
  const fan = {
    compact: SLOTS.compact.exploded,
    wide: SLOTS.wide.exploded,
  };
  const compactD = derived(COMPACT);
  const wideD = derived(WIDE);
  const packetStart = dual(
    "p0",
    fan.compact[0] + compactD.halfH * 0.72,
    fan.wide[0] + wideD.halfH * 0.72,
  );

  return (
    <div
      ref={rootRef}
      className={cn("plx-root", className)}
      data-exploded={exploded}
      data-settled={settled}
      data-running={running}
      data-motion={motion}
      onKeyDown={onRootKeyDown}
    >
      <style>{STYLES}</style>

      {/* Isometric stack: a visual mirror of the list; a11y lives in the rows. */}
      <div aria-hidden className="plx-stage">
        <div className="plx-scene">
          {PLATFORM_LAYERS.map((layer, index) => {
            const isActive = index === activeIndex;
            const slot = slotOf(index, activeIndex);
            const Scene = SCENES[layer.icon];
            const delay =
              motion === "explode"
                ? (exploded ? slot : LAYER_COUNT - 1 - slot) * 40
                : 0;

            return (
              <button
                key={layer.key}
                type="button"
                tabIndex={-1}
                onClick={() => selectIndex(index)}
                className="plx-plate"
                data-active={isActive}
                style={{
                  ...dual(
                    "y",
                    SLOTS.compact[mode][slot],
                    SLOTS.wide[mode][slot],
                  ),
                  zIndex: LAYER_COUNT - slot,
                  transitionDelay: `${delay}ms`,
                }}
              >
                <span className="plx-side-l" />
                <span className="plx-side-r">
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {layer.shortName}
                </span>
                <span className="plx-top">
                  {isActive ? (
                    <svg
                      key={layer.key}
                      className="plx-art"
                      viewBox="0 0 100 100"
                      fill="none"
                    >
                      <Scene />
                    </svg>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        <div className="plx-overlay">
          {Array.from({ length: LAYER_COUNT - 1 }, (_, gap) =>
            (["l", "r"] as const).map((side) => (
              <span
                key={`${gap}-${side}`}
                className="plx-post"
                data-side={side}
                style={{
                  ...dual(
                    "pt",
                    fan.compact[gap] + compactD.depthScreen,
                    fan.wide[gap] + wideD.depthScreen,
                  ),
                  ...dual(
                    "ph",
                    COMPACT.fanGap - compactD.depthScreen,
                    WIDE.fanGap - wideD.depthScreen,
                  ),
                  transitionDelay: exploded ? `${380 + gap * 50}ms` : undefined,
                }}
              />
            )),
          )}
          {PACKET_ARRIVALS.map((at, slot) => (
            <span
              key={slot}
              className="plx-ring"
              style={{
                ...packetStart,
                top: `calc(var(--p0) + var(--G) * ${slot})`,
                animationDelay: `${Math.round(at * PACKET_MS)}ms`,
              }}
            />
          ))}
          <svg className="plx-packet" viewBox="0 0 16 10" style={packetStart}>
            <polygon points="8,0 16,5 8,10 0,5" fill={RED} />
          </svg>
        </div>
      </div>

      <div className="plx-panel">
        <div className="plx-toolbar">
          <p className="plx-mono" style={{ color: "rgba(255,255,255,0.55)" }}>
            Layer {String(activeIndex + 1).padStart(2, "0")} / 0{LAYER_COUNT}
          </p>
          <button
            type="button"
            className="plx-explode plx-mono"
            aria-pressed={exploded}
            aria-keyshortcuts="E"
            onClick={toggleExploded}
          >
            <LayersIcon aria-hidden className="size-4" strokeWidth={1.5} />
            {exploded ? "Close stack" : "Explode"}
            <kbd aria-hidden>E</kbd>
          </button>
        </div>

        <div role="group" aria-labelledby={labelledBy} className="plx-list">
          <ul>
            {PLATFORM_LAYERS.map((layer, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={layer.key}>
                  <button
                    ref={(node) => {
                      buttonRefs.current[index] = node;
                    }}
                    type="button"
                    aria-pressed={isActive}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectIndex(index)}
                    onMouseEnter={() => selectIndex(index)}
                    onKeyDown={(event) => onRowKeyDown(event, index)}
                    className="plx-row"
                  >
                    <span aria-hidden className="plx-row-num plx-mono">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="plx-row-title">{layer.title}</span>
                    <span className="plx-row-tag">{layer.tag}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div aria-live="polite" className="plx-caption">
          <p
            key={activeLayer.key}
            className="motion-safe:animate-[fade-in-up_200ms_var(--ease-standard)_both]"
          >
            {activeLayer.description}
          </p>
        </div>

        <Link href={activeLayer.href} className="plx-link">
          See {activeLayer.serviceTitle}
          <ArrowRightIcon aria-hidden className="size-4" />
        </Link>
      </div>
    </div>
  );
}

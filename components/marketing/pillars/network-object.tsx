"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";

import { cn } from "@/lib/utils";

import { RenderDefs, kit } from "./render-kit";

const K = kit("net");

/**
 * "The connection loom" for Network & Enterprise Connectivity.
 * Two anchor sites stay put; each sub-service redraws the topology between
 * them (pipe, shared cloud, policy tree, private mesh, satellite hop,
 * roaming handover, LAN/WAN estate). Paths draw in and out with
 * stroke-dashoffset; nodes fade and scale. Nothing auto-advances.
 */

type ModeKey = "intl" | "transit" | "sdwan" | "vpn" | "sat" | "roam" | "ent";

type Mode = {
  key: ModeKey;
  /** Sub-service name from constants/service-pillars.ts */
  name: string;
  topology: string;
  body: string;
  caption: string;
};

const MODES: readonly Mode[] = [
  {
    key: "intl",
    name: "International data connectivity",
    topology: "Dedicated pipe",
    body: "A fixed circuit between two sites with its capacity reserved end to end. Point-to-point or multipoint, with nothing shared along the route.",
    caption:
      "Site A and Site B are joined by one dedicated circuit; traffic moves straight down the pipe.",
  },
  {
    key: "transit",
    name: "IP transit",
    topology: "Shared internet",
    body: "Your network hands traffic to our upstream, which reaches the rest of the internet through peers and other carriers. Site B is one destination among many.",
    caption:
      "Site A connects into a shared internet cloud, which also links a peer, a carrier and Site B.",
  },
  {
    key: "sdwan",
    name: "SD-WAN",
    topology: "Policy tree",
    body: "Branches hang off policy points that choose a path for each application. Rules change in software, not with a visit to site.",
    caption:
      "Site A feeds a policy point that branches through three more policy points to Branch 1, Site B and Branch 2.",
  },
  {
    key: "vpn",
    name: "IP-VPN",
    topology: "Private mesh",
    body: "Every site reaches every other site inside one private, segmented network. Traffic stays off the public internet.",
    caption:
      "Site A, Site B and two branches are fully meshed inside a private network boundary.",
  },
  {
    key: "sat",
    name: "Satellite",
    topology: "Satellite hop",
    body: "Where no cable reaches, the link goes up to a satellite and back down to the remote site. One extra hop, the same network at both ends.",
    caption:
      "Site A links to a remote site through an arc up to a satellite and back down.",
  },
  {
    key: "roam",
    name: "Roaming",
    topology: "Visited network",
    body: "A subscriber's device leaves its home network and attaches to a partner network. The roaming agreement lets the visited network carry the traffic and route it home.",
    caption:
      "A device moves from the home network into the visited network; the two cores are linked by a roaming agreement.",
  },
  {
    key: "ent",
    name: "Enterprise networking",
    topology: "LAN and WAN estate",
    body: "Switches and endpoints inside each site, a WAN between them, and one team that designs, delivers and runs all of it.",
    caption:
      "Each site has its own local network of endpoints, and a WAN link joins the two sites.",
  },
];

const MODE_COUNT = MODES.length;
const EASE = "cubic-bezier(0.22,1,0.36,1)";

/* ------------------------------------------------------------------ */
/* Geometry (viewBox 0 0 640 400). Site A at 100,200 · Site B at 540,200.
 * Links run centre to centre; node boxes are drawn on top and hide the ends. */
/* ------------------------------------------------------------------ */

const VIEW_W = 640;
const VIEW_H = 400;

type LinkPath = {
  id: string;
  d: string;
  modes: readonly ModeKey[];
  /** Heavier stroke for the thing being sold in that topology. */
  strong?: boolean;
};

const PATHS: readonly LinkPath[] = [
  // Dedicated pipe
  { id: "pipe-1", d: "M100 189 H540", modes: ["intl"], strong: true },
  { id: "pipe-2", d: "M100 211 H540", modes: ["intl"], strong: true },
  // IP transit: spokes into the shared cloud
  { id: "tr-a", d: "M100 200 H320", modes: ["transit"], strong: true },
  { id: "tr-b", d: "M320 200 H540", modes: ["transit"] },
  { id: "tr-top", d: "M320 70 V200", modes: ["transit"] },
  { id: "tr-bot", d: "M320 330 V200", modes: ["transit"] },
  // SD-WAN tree
  { id: "sd-root", d: "M100 200 H240", modes: ["sdwan"], strong: true },
  { id: "sd-up", d: "M240 200 C320 200 320 70 400 70", modes: ["sdwan"] },
  { id: "sd-mid", d: "M240 200 H400", modes: ["sdwan"] },
  { id: "sd-down", d: "M240 200 C320 200 320 330 400 330", modes: ["sdwan"] },
  { id: "sd-leaf-1", d: "M400 70 H540", modes: ["sdwan"] },
  { id: "sd-leaf-2", d: "M400 200 H540", modes: ["sdwan"] },
  { id: "sd-leaf-3", d: "M400 330 H540", modes: ["sdwan"] },
  // Shared A–B straight link
  {
    id: "ab",
    d: "M100 200 H540",
    modes: ["vpn", "roam", "ent"],
    strong: true,
  },
  // IP-VPN mesh
  { id: "vpn-at", d: "M100 200 L320 70", modes: ["vpn"] },
  { id: "vpn-tb", d: "M320 70 L540 200", modes: ["vpn"] },
  { id: "vpn-ab2", d: "M100 200 L320 330", modes: ["vpn"] },
  { id: "vpn-b2b", d: "M320 330 L540 200", modes: ["vpn"] },
  { id: "vpn-tt", d: "M320 70 V330", modes: ["vpn"] },
  // Satellite arcs
  {
    id: "sat-up",
    d: "M100 200 Q130 60 320 50",
    modes: ["sat"],
    strong: true,
  },
  {
    id: "sat-down",
    d: "M320 50 Q510 60 540 200",
    modes: ["sat"],
    strong: true,
  },
  // Enterprise LAN spokes (Site A cluster, then Site B cluster)
  { id: "lan-a1", d: "M100 200 L40 70", modes: ["ent"] },
  { id: "lan-a2", d: "M100 200 V62", modes: ["ent"] },
  { id: "lan-a3", d: "M100 200 L160 70", modes: ["ent"] },
  { id: "lan-a4", d: "M100 200 L40 330", modes: ["ent"] },
  { id: "lan-a5", d: "M100 200 V338", modes: ["ent"] },
  { id: "lan-a6", d: "M100 200 L160 330", modes: ["ent"] },
  { id: "lan-b1", d: "M540 200 L480 70", modes: ["ent"] },
  { id: "lan-b2", d: "M540 200 V62", modes: ["ent"] },
  { id: "lan-b3", d: "M540 200 L600 70", modes: ["ent"] },
  { id: "lan-b4", d: "M540 200 L480 330", modes: ["ent"] },
  { id: "lan-b5", d: "M540 200 V338", modes: ["ent"] },
  { id: "lan-b6", d: "M540 200 L600 330", modes: ["ent"] },
];

/** Packet routes per topology (drawn under the node boxes). */
const FLOWS: Record<ModeKey, readonly string[]> = {
  intl: ["M100 200 H540"],
  transit: ["M100 200 H540", "M320 70 V200 H540"],
  sdwan: [
    "M100 200 H240 C320 200 320 70 400 70 H540",
    "M100 200 H540",
    "M100 200 H240 C320 200 320 330 400 330 H540",
  ],
  vpn: ["M100 200 L320 70 L540 200", "M100 200 H540", "M320 330 L540 200"],
  sat: ["M100 200 Q130 60 320 50 Q510 60 540 200"],
  roam: ["M540 200 H100"],
  ent: ["M100 62 V200 H540 V338", "M600 70 L540 200 H100 L40 330"],
};

type NodeKind = "site" | "small" | "diamond" | "dot";

type NetNode = {
  id: string;
  kind: NodeKind;
  x: number;
  y: number;
  modes: readonly ModeKey[] | "all";
  label?: (mode: ModeKey) => string;
};

const LAN_DOTS_A: ReadonlyArray<[number, number]> = [
  [40, 70],
  [100, 62],
  [160, 70],
  [40, 330],
  [100, 338],
  [160, 330],
];

const NODES: readonly NetNode[] = [
  ...LAN_DOTS_A.flatMap(([x, y], i): NetNode[] => [
    { id: `lan-a-${i}`, kind: "dot", x, y, modes: ["ent"] },
    { id: `lan-b-${i}`, kind: "dot", x: x + 440, y, modes: ["ent"] },
  ]),
  {
    id: "top",
    kind: "small",
    x: 320,
    y: 70,
    modes: ["transit", "vpn"],
    label: (m) => (m === "transit" ? "Peer" : "Branch 1"),
  },
  {
    id: "bot",
    kind: "small",
    x: 320,
    y: 330,
    modes: ["transit", "vpn"],
    label: (m) => (m === "transit" ? "Carrier" : "Branch 2"),
  },
  {
    id: "br-top",
    kind: "small",
    x: 540,
    y: 70,
    modes: ["sdwan"],
    label: () => "Branch 1",
  },
  {
    id: "br-bot",
    kind: "small",
    x: 540,
    y: 330,
    modes: ["sdwan"],
    label: () => "Branch 2",
  },
  { id: "pd-0", kind: "diamond", x: 240, y: 200, modes: ["sdwan"] },
  { id: "pd-1", kind: "diamond", x: 400, y: 70, modes: ["sdwan"] },
  { id: "pd-2", kind: "diamond", x: 400, y: 200, modes: ["sdwan"] },
  { id: "pd-3", kind: "diamond", x: 400, y: 330, modes: ["sdwan"] },
  {
    id: "site-a",
    kind: "site",
    x: 100,
    y: 200,
    modes: "all",
    label: (m) => (m === "roam" ? "Home core" : "Site A"),
  },
  {
    id: "site-b",
    kind: "site",
    x: 540,
    y: 200,
    modes: "all",
    label: (m) =>
      m === "roam" ? "Visited core" : m === "sat" ? "Remote site" : "Site B",
  },
];

type Label = {
  id: string;
  x: number;
  y: number;
  text: string;
  modes: readonly ModeKey[];
  anchor?: "start" | "middle";
  /** Hidden on phones to keep the simplified visual readable. */
  secondary?: boolean;
};

const LABELS: readonly Label[] = [
  { id: "l-pipe", x: 320, y: 174, text: "Dedicated circuit", modes: ["intl"] },
  {
    id: "l-up",
    x: 215,
    y: 186,
    text: "Upstream",
    modes: ["transit"],
    secondary: true,
  },
  {
    id: "l-policy",
    x: 240,
    y: 244,
    text: "Policy",
    modes: ["sdwan"],
    secondary: true,
  },
  {
    id: "l-vpn",
    x: 40,
    y: 40,
    text: "Private network",
    modes: ["vpn"],
    anchor: "start",
  },
  {
    id: "l-sat",
    x: 372,
    y: 30,
    text: "Satellite",
    modes: ["sat"],
    anchor: "start",
  },
  {
    id: "l-ground",
    x: 24,
    y: 290,
    text: "Ground",
    modes: ["sat"],
    anchor: "start",
    secondary: true,
  },
  {
    id: "l-home",
    x: 140,
    y: 56,
    text: "Home network",
    modes: ["roam"],
    secondary: true,
  },
  {
    id: "l-visit",
    x: 500,
    y: 56,
    text: "Visited network",
    modes: ["roam"],
    secondary: true,
  },
  { id: "l-agree", x: 320, y: 186, text: "Roaming agreement", modes: ["roam"] },
  {
    id: "l-lan-a",
    x: 100,
    y: 32,
    text: "LAN",
    modes: ["ent"],
    secondary: true,
  },
  {
    id: "l-lan-b",
    x: 540,
    y: 32,
    text: "LAN",
    modes: ["ent"],
    secondary: true,
  },
  { id: "l-wan", x: 320, y: 186, text: "WAN", modes: ["ent"] },
];

/** Cloud outline drawn around ~(324,215), re-centred on 320,200 and enlarged. */
const CLOUD_D =
  "M268 246 a26 26 0 0 1 4 -51 a34 34 0 0 1 62 -12 a28 28 0 0 1 46 22 a22 22 0 0 1 -4 41 Z";
const CLOUD_TRANSFORM = "translate(320 200) scale(1.3) translate(-324 -216)";

/** Device travel distance (user units) for the roaming handover. */
const DEVICE_TRAVEL = 340;

/** Opacity of elements that belong to the other topologies. */
const GHOST = 0.16;

const STYLES = `
.neo-root .neo-g{opacity:0;transition:opacity 500ms ${EASE}}
.neo-root[data-revealed="true"] .neo-g{opacity:1}
.neo-root .neo-p{stroke-dasharray:1;stroke-dashoffset:1;opacity:0;transition:stroke-dashoffset 600ms ${EASE} var(--d,0ms),opacity 300ms ${EASE} var(--d,0ms)}
.neo-root[data-revealed="true"] .neo-p[data-on="true"]{stroke-dashoffset:0;opacity:1;transition-delay:calc(160ms + var(--d,0ms))}
.neo-root .neo-f{opacity:0;transition:opacity 400ms ${EASE}}
.neo-root[data-revealed="true"] .neo-f[data-on="true"]{opacity:1;transition-delay:220ms}
.neo-root .neo-n{opacity:0;transform:scale(.9);transform-box:fill-box;transform-origin:center;transition:opacity 300ms ${EASE},transform 500ms ${EASE}}
.neo-root[data-revealed="true"] .neo-n{opacity:${GHOST};transform:scale(.94)}
.neo-root[data-revealed="true"] .neo-n[data-on="true"]{opacity:1;transform:scale(1);transition-delay:120ms}
.neo-root .neo-pk{stroke-dasharray:.05 1;stroke-dashoffset:.05;opacity:0;animation:neo-flow 1400ms linear infinite;animation-play-state:paused}
.neo-root[data-revealed="true"][data-live="true"] .neo-pk{animation-play-state:running}
.neo-root .neo-n[data-on="true"] .neo-dev{animation:neo-dev 3600ms infinite;animation-play-state:paused}
.neo-root[data-revealed="true"][data-live="true"] .neo-n[data-on="true"] .neo-dev{animation-play-state:running}
@keyframes neo-flow{0%{stroke-dashoffset:.05;opacity:1}100%{stroke-dashoffset:-1;opacity:1}}
@keyframes neo-dev{
0%{transform:translateX(0);opacity:0;animation-timing-function:${EASE}}
8%{transform:translateX(0);opacity:1}
25%{transform:translateX(0);opacity:1;animation-timing-function:${EASE}}
62%{transform:translateX(${DEVICE_TRAVEL}px);opacity:1}
90%{transform:translateX(${DEVICE_TRAVEL}px);opacity:1}
100%{transform:translateX(${DEVICE_TRAVEL}px);opacity:0}}
@keyframes neo-panel{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.neo-root .neo-n:not([data-on="true"]) .neo-t{visibility:hidden}
@media (max-width:639px){.neo-root .neo-sec{display:none}}
@media (prefers-reduced-motion:reduce){
.neo-root .neo-g,.neo-root .neo-p,.neo-root .neo-f,.neo-root .neo-n{transition:none!important}
.neo-root .neo-g{opacity:1}
.neo-root .neo-p[data-on="true"]{stroke-dashoffset:0;opacity:1}
.neo-root .neo-f[data-on="true"]{opacity:1}
.neo-root .neo-n{opacity:${GHOST};transform:none}
.neo-root .neo-n[data-on="true"]{opacity:1}
.neo-root .neo-pk{display:none}
.neo-root .neo-n[data-on="true"] .neo-dev{animation:none;transform:translateX(${DEVICE_TRAVEL}px);opacity:1}}
`;

const STROKE_DIM = "rgba(255,255,255,0.55)";
const STROKE_STRONG = "rgba(255,255,255,0.92)";
const STROKE_GHOST = "rgba(255,255,255,0.12)";
const HAIRLINE = "rgba(255,255,255,0.15)";
const MONO_LABEL = "font-mono text-[0.6875rem] uppercase tracking-[0.14em]";
/** SVG label size in user units; renders at 11px+ at 1440. */
const SVG_LABEL = 13;

function onFlag(on: boolean) {
  return on ? "true" : "false";
}

function delayStyle(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

function NodeShape({ node, mode }: { node: NetNode; mode: ModeKey }) {
  const { x, y, kind } = node;
  const label = node.label?.(mode);

  if (kind === "site") {
    return (
      <>
        <rect
          x={x - 62}
          y={y - 30}
          width={124}
          height={60}
          rx={12}
          fill={K.metal}
          stroke={STROKE_STRONG}
          strokeWidth={2}
          filter={K.shadow}
        />
        <rect
          x={x - 60}
          y={y - 28}
          width={120}
          height={14}
          rx={10}
          fill={K.sheen}
        />
        <circle
          cx={x + 50}
          cy={y - 18}
          r={2.5}
          fill="var(--brand)"
          filter={K.glow}
        />
        <text
          x={x}
          y={y + 5}
          textAnchor="middle"
          fill="#fff"
          fontSize={SVG_LABEL}
          letterSpacing="0.12em"
          className="neo-t font-mono"
        >
          {label?.toUpperCase()}
        </text>
      </>
    );
  }

  if (kind === "small") {
    return (
      <>
        <rect
          x={x - 50}
          y={y - 23}
          width={100}
          height={46}
          rx={10}
          fill={K.panel}
          stroke={STROKE_DIM}
          strokeWidth={2}
        />
        <text
          x={x}
          y={y + 5}
          textAnchor="middle"
          fill="rgba(255,255,255,0.88)"
          fontSize={SVG_LABEL}
          letterSpacing="0.1em"
          className="neo-t font-mono"
        >
          {label?.toUpperCase()}
        </text>
      </>
    );
  }

  if (kind === "diamond") {
    return (
      <rect
        x={x - 15}
        y={y - 15}
        width={30}
        height={30}
        rx={4}
        transform={`rotate(45 ${x} ${y})`}
        fill={K.red}
        stroke="var(--night)"
        strokeWidth={3}
        filter={K.glow}
      />
    );
  }

  return (
    <>
      <circle
        cx={x}
        cy={y}
        r={10}
        fill={K.panel}
        stroke={STROKE_STRONG}
        strokeWidth={2}
      />
      <circle cx={x} cy={y} r={3} fill="rgba(255,255,255,0.75)" />
    </>
  );
}

function LoomVisual({ mode }: { mode: ModeKey }) {
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      className="block h-auto w-full"
      fill="none"
    >
      <RenderDefs prefix="net" />
      <ellipse
        cx={320}
        cy={200}
        rx={300}
        ry={190}
        fill={K.halo}
        opacity={0.55}
      />
      {/* Ghost layer: every topology's links, always faintly present */}
      <g className="neo-g" stroke={STROKE_GHOST} strokeWidth={1.5}>
        {PATHS.map((p) => (
          <path key={p.id} d={p.d} />
        ))}
      </g>

      {/* Area shapes (fade only) */}
      <g className="neo-f" data-on={onFlag(mode === "vpn")}>
        <rect
          x={16}
          y={14}
          width={608}
          height={372}
          rx={28}
          stroke="var(--brand)"
          strokeWidth={2}
          strokeDasharray="7 7"
        />
      </g>
      <g className="neo-f" data-on={onFlag(mode === "roam")}>
        <circle
          cx={140}
          cy={200}
          r={130}
          stroke={STROKE_DIM}
          strokeWidth={2}
          strokeDasharray="4 7"
        />
        <circle
          cx={500}
          cy={200}
          r={130}
          stroke={STROKE_DIM}
          strokeWidth={2}
          strokeDasharray="4 7"
        />
        <line
          x1={150}
          x2={490}
          y1={290}
          y2={290}
          stroke={HAIRLINE}
          strokeWidth={2}
          strokeDasharray="2 6"
        />
      </g>
      <g className="neo-f" data-on={onFlag(mode === "sat")}>
        <line
          x1={20}
          x2={620}
          y1={300}
          y2={300}
          stroke={HAIRLINE}
          strokeWidth={2}
          strokeDasharray="2 6"
        />
      </g>

      {/* Active links: draw in / out with stroke-dashoffset */}
      {PATHS.map((p, i) => {
        const on = p.modes.includes(mode);
        return (
          <path
            key={p.id}
            d={p.d}
            pathLength={1}
            className="neo-p"
            data-on={onFlag(on)}
            stroke={p.strong ? STROKE_STRONG : STROKE_DIM}
            strokeWidth={p.strong ? 3 : 2.25}
            strokeLinecap="round"
            filter={p.strong ? K.softGlow : undefined}
            style={delayStyle((i % 6) * 40)}
          />
        );
      })}

      {/* Packets (only for the selected topology) */}
      <g key={mode}>
        {FLOWS[mode].map((d, i) => (
          <path
            key={d}
            d={d}
            pathLength={1}
            className="neo-pk"
            stroke="var(--brand)"
            strokeWidth={5}
            strokeLinecap="round"
            filter={K.glow}
            style={{ animationDelay: `${700 + i * 420}ms` }}
          />
        ))}
      </g>

      {/* Shared internet cloud */}
      <g className="neo-n" data-on={onFlag(mode === "transit")}>
        <path
          d={CLOUD_D}
          transform={CLOUD_TRANSFORM}
          fill={K.glass}
          stroke={STROKE_STRONG}
          strokeWidth={1.6}
        />
        <text
          x={320}
          y={209}
          textAnchor="middle"
          fill="#fff"
          fontSize={SVG_LABEL}
          letterSpacing="0.12em"
          className="neo-t font-mono"
        >
          INTERNET
        </text>
      </g>

      {/* Satellite */}
      <g className="neo-n" data-on={onFlag(mode === "sat")}>
        <rect
          x={302}
          y={38}
          width={36}
          height={24}
          rx={4}
          fill={K.metal}
          stroke="var(--brand)"
          strokeWidth={2.25}
          filter={K.glow}
        />
        <rect
          x={266}
          y={43}
          width={30}
          height={14}
          fill={K.panel}
          stroke={STROKE_STRONG}
          strokeWidth={2}
        />
        <rect
          x={344}
          y={43}
          width={30}
          height={14}
          fill={K.panel}
          stroke={STROKE_STRONG}
          strokeWidth={2}
        />
        {/* solar cells */}
        <g stroke="rgba(255,255,255,0.35)" strokeWidth={0.75}>
          {[276, 286, 354, 364].map((cx) => (
            <line key={cx} x1={cx} x2={cx} y1={44} y2={56} />
          ))}
          <line x1={267} x2={295} y1={50} y2={50} />
          <line x1={345} x2={373} y1={50} y2={50} />
        </g>
      </g>

      {/* Nodes */}
      {NODES.map((node) => {
        const on = node.modes === "all" || node.modes.includes(mode);
        return (
          <g key={node.id} className="neo-n" data-on={onFlag(on)}>
            <NodeShape node={node} mode={mode} />
          </g>
        );
      })}

      {/* Roaming device */}
      <g className="neo-n" data-on={onFlag(mode === "roam")}>
        <g className="neo-dev">
          <rect
            x={139}
            y={268}
            width={24}
            height={42}
            rx={5}
            fill={K.metal}
            stroke="var(--brand)"
            strokeWidth={2.25}
          />
          <line
            x1={146}
            x2={156}
            y1={302}
            y2={302}
            stroke="var(--brand)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Topology labels */}
      {LABELS.map((l) => (
        <g
          key={l.id}
          className={cn("neo-f", l.secondary && "neo-sec")}
          data-on={onFlag(l.modes.includes(mode))}
        >
          <text
            x={l.x}
            y={l.y}
            textAnchor={l.anchor ?? "middle"}
            fill="rgba(255,255,255,0.75)"
            fontSize={SVG_LABEL}
            letterSpacing="0.14em"
            className="neo-t font-mono"
          >
            {l.text.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}

type NetworkObjectProps = {
  className?: string;
};

export function NetworkObject({ className }: NetworkObjectProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setRevealed(true);
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = useCallback((index: number) => {
    setActiveIndex(((index % MODE_COUNT) + MODE_COUNT) % MODE_COUNT);
  }, []);

  const focusIndex = (index: number) => {
    const next = ((index % MODE_COUNT) + MODE_COUNT) % MODE_COUNT;
    select(next);
    buttonRefs.current[next]?.focus();
  };

  const onKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        focusIndex(index + 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        focusIndex(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusIndex(0);
        break;
      case "End":
        event.preventDefault();
        focusIndex(MODE_COUNT - 1);
        break;
    }
  };

  const active = MODES[activeIndex];

  return (
    <div
      ref={rootRef}
      data-revealed={onFlag(revealed)}
      data-live={onFlag(inView)}
      className={cn("neo-root relative text-white", className)}
    >
      <style>{STYLES}</style>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-14">
        {/* Visual */}
        <div className="min-w-0">
          <div
            className={cn(
              MONO_LABEL,
              "mb-3 flex items-center justify-between gap-4 text-white/60",
            )}
          >
            <span>Connection loom</span>
            <span className="text-[var(--brand-on-night)]">
              {active.topology}
            </span>
          </div>
          <div className="border-y border-white/15 py-4 sm:py-5">
            <LoomVisual mode={active.key} />
          </div>
        </div>

        {/* Selector + explanation */}
        <div className="min-w-0">
          <div
            role="group"
            aria-label="Network and enterprise connectivity services"
            className="border-t border-white/15"
          >
            <ol>
              {MODES.map((m, index) => {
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
                      onClick={() => select(index)}
                      onKeyDown={(event) => onKeyDown(event, index)}
                      className={cn(
                        "group flex min-h-11 w-full items-center gap-4 px-1 py-2.5 text-left transition-colors duration-200",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                        isActive
                          ? "text-white"
                          : "text-white/60 hover:text-white",
                      )}
                      style={{ transitionTimingFunction: EASE }}
                    >
                      <span
                        className={cn(
                          MONO_LABEL,
                          "w-6 shrink-0",
                          isActive
                            ? "text-[var(--brand-on-night)]"
                            : "text-white/40",
                        )}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-[0.9375rem] leading-snug font-medium">
                        {m.name}
                      </span>
                      <span
                        className={cn(
                          MONO_LABEL,
                          "hidden shrink-0 text-right sm:inline",
                          isActive ? "text-white/70" : "text-white/30",
                        )}
                      >
                        {m.topology}
                      </span>
                    </button>
                    {/* Phones: explanation sits inline under the active step */}
                    {isActive ? (
                      <p className="pr-1 pb-4 pl-11 text-sm leading-6 text-white/70 sm:hidden">
                        {m.body}
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </div>

          <div
            key={active.key}
            className="mt-6 hidden sm:block motion-safe:animate-[neo-panel_300ms_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <p className={cn(MONO_LABEL, "text-[var(--brand-on-night)]")}>
              {active.topology}
            </p>
            <h3 className="mt-2 font-heading text-2xl leading-tight">
              {active.name}
            </h3>
            <p className="mt-3 max-w-md text-[0.9375rem] leading-7 text-white/70">
              {active.body}
            </p>
          </div>

          <p aria-live="polite" className="sr-only">
            {`${active.name}. ${active.caption}`}
          </p>
        </div>
      </div>
    </div>
  );
}

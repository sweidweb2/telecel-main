import type { ComponentType, ReactNode } from "react";
import {
  AudioLines,
  Bell,
  Bot,
  BrickWall,
  Bug,
  Building2,
  ChartColumn,
  Check,
  Cloud,
  Cog,
  Cpu,
  Globe,
  Headset,
  LayoutGrid,
  Lightbulb,
  Mail,
  MessageCircle,
  MessageSquareText,
  Network,
  RadioTower,
  Rocket,
  Router,
  Satellite,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Wallet,
  X,
  type LucideProps,
} from "lucide-react";

import type { UseCaseSlug } from "@/components/marketing/objects/wiring-object";

/**
 * Use-case section illustrations: a dashed brand frame, white icon tiles
 * with soft shadows, dashed connectors and an operator "tower" tile.
 * Colours come from tokens so they follow light and dark themes.
 */

const C = {
  bg: "var(--background)",
  soft: "var(--surface)",
  line: "var(--hairline)",
  ink: "var(--ink)",
  muted: "var(--muted-foreground)",
  brand: "var(--brand)",
  onBrand: "var(--brand-foreground)",
} as const;

type Icon = ComponentType<LucideProps>;

const VIEW = { w: 520, h: 440 };
const FRAME = { x: 40, y: 50, w: 440, h: 320 };

function Svg({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      role="img"
      aria-label={label}
      className="h-auto w-full max-w-[520px]"
      fill="none"
      fontFamily="inherit"
    >
      <defs>
        <filter
          id={`${id}-shadow`}
          x="-40%"
          y="-40%"
          width="180%"
          height="190%"
        >
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="7"
            floodColor="#0f172a"
            floodOpacity="0.1"
          />
        </filter>
        <pattern
          id={`${id}-dots`}
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="5" cy="5" r="1.3" fill={C.muted} opacity="0.32" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}

/** Dashed brand frame the scene sits in. */
function Frame({ y = FRAME.y, h = FRAME.h }: { y?: number; h?: number }) {
  return (
    <rect
      x={FRAME.x}
      y={y}
      width={FRAME.w}
      height={h}
      rx="24"
      stroke={C.brand}
      strokeOpacity="0.6"
      strokeWidth="1.25"
      strokeDasharray="4 4"
    />
  );
}

/** White rounded tile holding one line icon. */
function Tile({
  id,
  x,
  y,
  w = 56,
  h = 56,
  icon: IconCmp,
  size = 24,
  tone = "muted",
  variant = "white",
}: {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  icon: Icon;
  size?: number;
  tone?: "muted" | "brand" | "ink";
  variant?: "white" | "soft" | "brand";
}) {
  const fill =
    variant === "brand" ? C.brand : variant === "soft" ? C.soft : C.bg;
  const color =
    variant === "brand"
      ? C.onBrand
      : tone === "brand"
        ? C.brand
        : tone === "ink"
          ? C.ink
          : C.muted;
  return (
    <g filter={`url(#${id}-shadow)`}>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={Math.min(w, h) * 0.2}
        fill={fill}
        stroke={variant === "brand" ? C.brand : C.line}
      />
      <IconCmp
        x={x + (w - size) / 2}
        y={y + (h - size) / 2}
        size={size}
        color={color}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </g>
  );
}

/** Round icon chip (channel row). */
function Chip({
  id,
  cx,
  cy,
  r = 20,
  icon: IconCmp,
  active = false,
}: {
  id: string;
  cx: number;
  cy: number;
  r?: number;
  icon: Icon;
  active?: boolean;
}) {
  const size = r * 1.05;
  return (
    <g filter={active ? `url(#${id}-shadow)` : undefined}>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill={active ? C.brand : C.soft}
        stroke={active ? C.brand : C.line}
      />
      <IconCmp
        x={cx - size / 2}
        y={cy - size / 2}
        size={size}
        color={active ? C.onBrand : C.muted}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </g>
  );
}

/** Operator anchor at the bottom of every scene. */
function Tower({ id, y = 326 }: { id: string; y?: number }) {
  return (
    <Tile
      id={id}
      x={212}
      y={y}
      w={96}
      h={88}
      icon={RadioTower}
      size={42}
      tone="brand"
      variant="soft"
    />
  );
}

function Label({
  x,
  y,
  children,
  anchor = "start",
  tone = "muted",
  size = 12,
  weight = 500,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  tone?: "muted" | "ink" | "brand";
  size?: number;
  weight?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize={size}
      fontWeight={weight}
      fill={tone === "brand" ? C.brand : tone === "ink" ? C.ink : C.muted}
    >
      {children}
    </text>
  );
}

function Pill({
  id,
  x,
  y,
  text,
}: {
  id: string;
  x: number;
  y: number;
  text: string;
}) {
  const w = text.length * 7 + 22;
  return (
    <g filter={`url(#${id}-shadow)`}>
      <rect
        x={x - w / 2}
        y={y - 13}
        width={w}
        height={26}
        rx={13}
        fill={C.bg}
        stroke={C.line}
      />
      <Label x={x} y={y + 4} anchor="middle" tone="ink" size={11}>
        {text}
      </Label>
    </g>
  );
}

function CheckBadge({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="11" fill={C.brand} />
      <Check
        x={cx - 7}
        y={cy - 7}
        size={14}
        color={C.onBrand}
        strokeWidth={2.5}
        aria-hidden="true"
      />
    </g>
  );
}

/* ——— 1. Grow international revenue ——— */

function RevenueIllustration() {
  const id = "uc-revenue";
  const bars = [26, 38, 34, 52, 64, 82, 104];
  const base = 278;
  const tops = bars.map((h, i) => ({ x: 163 + i * 30, y: base - h }));
  return (
    <Svg
      id={id}
      label="Messaging, voice, VAS and fintech services feeding a rising revenue chart for the operator"
    >
      <Frame />
      {/* service tiles on the frame edge */}
      <line
        x1="140"
        y1="50"
        x2="380"
        y2="50"
        stroke={C.muted}
        strokeOpacity="0.5"
        strokeDasharray="3 4"
      />
      {[MessageSquareText, AudioLines, LayoutGrid, Wallet].map((icon, i) => (
        <Tile key={i} id={id} x={112 + i * 80} y={22} icon={icon} />
      ))}
      {/* revenue card */}
      <g filter={`url(#${id}-shadow)`}>
        <rect
          x="136"
          y="110"
          width="248"
          height="184"
          rx="14"
          fill={C.bg}
          stroke={C.line}
        />
      </g>
      <Label x={156} y={138} tone="ink" weight={600}>
        International revenue
      </Label>
      <line x1="156" y1={base} x2="364" y2={base} stroke={C.line} />
      {tops.map((t, i) => (
        <rect
          key={i}
          x={t.x - 7}
          y={t.y}
          width="14"
          height={base - t.y}
          rx="3"
          fill={i >= 5 ? C.brand : C.muted}
          opacity={i >= 5 ? 0.9 : 0.28}
        />
      ))}
      <polyline
        points={tops.map((t) => `${t.x},${t.y - 12}`).join(" ")}
        stroke={C.brand}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={tops[6].x}
        cy={tops[6].y - 12}
        r="4.5"
        fill={C.bg}
        stroke={C.brand}
        strokeWidth="2"
      />
      {/* value badge */}
      <g filter={`url(#${id}-shadow)`}>
        <circle
          cx="392"
          cy="112"
          r="26"
          fill={C.bg}
          stroke={C.brand}
          strokeDasharray="3 3"
        />
      </g>
      <TrendingUp
        x={380}
        y={100}
        size={24}
        color={C.brand}
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <line
        x1="260"
        y1="294"
        x2="260"
        y2="326"
        stroke={C.brand}
        strokeOpacity="0.7"
        strokeDasharray="3 3"
      />
      <Tower id={id} />
    </Svg>
  );
}

/* ——— 2. Modernize customer engagement ——— */

function EngagementIllustration() {
  const id = "uc-engage";
  const channels = [
    Bot,
    MessageSquareText,
    Mail,
    MessageCircle,
    Bell,
    ChartColumn,
    Headset,
  ];
  return (
    <Svg
      id={id}
      label="A customer conversation on a phone, connected to chatbot, SMS, email, chat, notification, analytics and contact-centre channels"
    >
      <Frame y={70} h={300} />
      {/* phone */}
      <g filter={`url(#${id}-shadow)`}>
        <rect
          x="178"
          y="16"
          width="164"
          height="214"
          rx="26"
          fill={C.bg}
          stroke={C.line}
          strokeWidth="1.5"
        />
      </g>
      <rect x="232" y="24" width="56" height="10" rx="5" fill={C.line} />
      <line x1="178" y1="82" x2="342" y2="82" stroke={C.line} />
      <circle cx="204" cy="60" r="11" fill={C.brand} />
      <RadioTower
        x={197}
        y={53}
        size={14}
        color={C.onBrand}
        strokeWidth={2}
        aria-hidden="true"
      />
      <Label x={222} y={58} tone="ink" weight={600} size={11}>
        Telecel
      </Label>
      <circle cx="270" cy="54" r="4" fill="#22c55e" />
      <Label x={222} y={71} size={9}>
        Active now
      </Label>
      {/* conversation */}
      <rect x="192" y="96" width="126" height="40" rx="10" fill={C.soft} />
      <Label x={202} y={113} tone="ink" size={10}>
        Your data bundle is
      </Label>
      <Label x={202} y={127} tone="ink" size={10}>
        almost used up.
      </Label>
      <rect
        x="192"
        y="144"
        width="136"
        height="26"
        rx="8"
        fill={C.bg}
        stroke={C.line}
      />
      <Label
        x={260}
        y={161}
        anchor="middle"
        tone="brand"
        size={10}
        weight={600}
      >
        Add 5 GB for this week
      </Label>
      <rect x="244" y="180" width="84" height="26" rx="10" fill={C.brand} />
      <Label x={286} y={197} anchor="middle" size={10} weight={600}>
        <tspan fill={C.onBrand}>Yes, add it</tspan>
      </Label>
      {/* channel row */}
      <line
        x1="92"
        y1="270"
        x2="428"
        y2="270"
        stroke={C.muted}
        strokeOpacity="0.45"
        strokeDasharray="3 4"
      />
      {channels.map((icon, i) => (
        <Chip
          key={i}
          id={id}
          cx={92 + i * 56}
          cy={270}
          r={i === 3 ? 25 : 19}
          icon={icon}
          active={i === 3}
        />
      ))}
      <line
        x1="260"
        y1="230"
        x2="260"
        y2="245"
        stroke={C.brand}
        strokeOpacity="0.7"
        strokeDasharray="3 3"
      />
      <Tower id={id} />
    </Svg>
  );
}

/* ——— 3. Secure messaging traffic ——— */

function SecureIllustration() {
  const id = "uc-secure";
  const lanes = [
    { y: 112, icon: MessageSquareText, text: "SMS" },
    { y: 176, icon: Bot, text: "A2P" },
    { y: 240, icon: Smartphone, text: "P2A" },
  ];
  return (
    <Svg
      id={id}
      label="Grey-route traffic blocked by a messaging firewall while verified SMS, A2P and P2A traffic passes"
    >
      <Frame />
      {/* value monitor */}
      <g filter={`url(#${id}-shadow)`}>
        <circle
          cx="222"
          cy="50"
          r="32"
          fill={C.bg}
          stroke={C.brand}
          strokeDasharray="3 3"
        />
      </g>
      <TrendingUp
        x={208}
        y={36}
        size={28}
        color={C.brand}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      {/* threat */}
      <circle cx="104" cy="200" r="30" fill={C.ink} opacity="0.85" />
      <Bug
        x={91}
        y={187}
        size={26}
        color={C.bg}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <line x1="134" y1="200" x2="182" y2="200" stroke={C.muted} />
      <circle cx="186" cy="200" r="12" fill={C.muted} />
      <X
        x={179}
        y={193}
        size={14}
        color={C.bg}
        strokeWidth={2.5}
        aria-hidden="true"
      />
      {/* firewall */}
      <g filter={`url(#${id}-shadow)`}>
        <rect
          x="198"
          y="100"
          width="64"
          height="200"
          rx="12"
          fill={C.bg}
          stroke={C.brand}
          strokeWidth="1.5"
        />
      </g>
      <BrickWall
        x={214}
        y={184}
        size={32}
        color={C.muted}
        strokeWidth={1.25}
        aria-hidden="true"
      />
      {/* verified lanes */}
      {lanes.map((lane) => (
        <g key={lane.text}>
          <line
            x1="262"
            y1={lane.y + 24}
            x2="290"
            y2={lane.y + 24}
            stroke={C.line}
          />
          <g filter={`url(#${id}-shadow)`}>
            <rect
              x="290"
              y={lane.y}
              width="128"
              height="48"
              rx="8"
              fill={C.bg}
              stroke={C.line}
            />
          </g>
          <lane.icon
            x={304}
            y={lane.y + 13}
            size={22}
            color={C.muted}
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <Label x={336} y={lane.y + 29} tone="ink" size={12}>
            {lane.text}
          </Label>
          <CheckBadge cx={418} cy={lane.y + 24} />
        </g>
      ))}
      <Tower id={id} />
    </Svg>
  );
}

/* ——— 4. Scale across markets ——— */

function MarketsIllustration() {
  const id = "uc-markets";
  const hub = { x: 260, y: 196 };
  const sites = [
    { x: 102, y: 118, icon: Building2 },
    { x: 98, y: 262, icon: Router },
    { x: 418, y: 112, icon: Building2 },
    { x: 422, y: 262, icon: Router },
  ];
  const pills = [
    { x: 168, y: 140, text: "IPLC" },
    { x: 170, y: 252, text: "IP-VPN" },
    { x: 352, y: 136, text: "SD-WAN" },
    { x: 350, y: 256, text: "IP Transit" },
  ];
  return (
    <Svg
      id={id}
      label="Sites in several markets connected through one coordinated network and cloud hub"
    >
      <Frame />
      <rect
        x={FRAME.x + 10}
        y={FRAME.y + 40}
        width={FRAME.w - 20}
        height={FRAME.h - 80}
        rx="16"
        fill={`url(#${id}-dots)`}
      />
      {/* links */}
      {sites.map((s, i) => (
        <path
          key={i}
          d={`M${s.x} ${s.y} Q ${(s.x + hub.x) / 2} ${s.y < hub.y ? s.y - 30 : s.y + 30} ${hub.x} ${hub.y}`}
          stroke={C.brand}
          strokeOpacity="0.75"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      ))}
      {/* hub */}
      <g filter={`url(#${id}-shadow)`}>
        <circle cx={hub.x} cy={hub.y} r="54" fill={C.bg} stroke={C.line} />
      </g>
      <circle
        cx={hub.x}
        cy={hub.y}
        r="66"
        stroke={C.muted}
        strokeOpacity="0.4"
        strokeDasharray="2 4"
      />
      <Cloud
        x={hub.x - 18}
        y={hub.y - 30}
        size={36}
        color={C.brand}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <Label
        x={hub.x}
        y={hub.y + 20}
        anchor="middle"
        tone="ink"
        size={11}
        weight={600}
      >
        One network
      </Label>
      {sites.map((s, i) => (
        <Tile
          key={i}
          id={id}
          x={s.x - 26}
          y={s.y - 26}
          w={52}
          h={52}
          icon={s.icon}
          size={22}
        />
      ))}
      {pills.map((p) => (
        <Pill key={p.text} id={id} x={p.x} y={p.y} text={p.text} />
      ))}
      {/* top: global reach */}
      <line
        x1="180"
        y1="50"
        x2="340"
        y2="50"
        stroke={C.muted}
        strokeOpacity="0.5"
        strokeDasharray="3 4"
      />
      <Tile id={id} x={152} y={24} w={52} h={52} icon={Globe} size={22} />
      <Tile id={id} x={234} y={24} w={52} h={52} icon={Network} size={22} />
      <Tile id={id} x={316} y={24} w={52} h={52} icon={Cloud} size={22} />
      <Tower id={id} />
    </Svg>
  );
}

/* ——— 5. Build resilient infrastructure ——— */

function ResilienceIllustration() {
  const id = "uc-resilient";
  const units = [118, 152, 186, 220];
  return (
    <Svg
      id={id}
      label="A server rack backed by cloud, cybersecurity and satellite, with a primary link and a failover path to the operator"
    >
      <Frame />
      {/* satellite */}
      <g filter={`url(#${id}-shadow)`}>
        <circle
          cx="260"
          cy="50"
          r="30"
          fill={C.bg}
          stroke={C.brand}
          strokeDasharray="3 3"
        />
      </g>
      <Satellite
        x={246}
        y={36}
        size={28}
        color={C.brand}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <line
        x1="260"
        y1="80"
        x2="260"
        y2="104"
        stroke={C.muted}
        strokeOpacity="0.6"
        strokeDasharray="2 3"
      />
      {/* side services */}
      <line
        x1="146"
        y1="170"
        x2="200"
        y2="170"
        stroke={C.line}
        strokeWidth="1.5"
      />
      <line
        x1="320"
        y1="170"
        x2="374"
        y2="170"
        stroke={C.line}
        strokeWidth="1.5"
      />
      <Tile id={id} x={86} y={140} w={60} h={60} icon={Cloud} size={26} />
      <Label x={116} y={220} anchor="middle" size={11}>
        Cloud
      </Label>
      <Tile
        id={id}
        x={374}
        y={140}
        w={60}
        h={60}
        icon={ShieldCheck}
        size={26}
        tone="brand"
      />
      <Label x={404} y={220} anchor="middle" size={11}>
        Security
      </Label>
      {/* rack */}
      <g filter={`url(#${id}-shadow)`}>
        <rect
          x="200"
          y="104"
          width="120"
          height="152"
          rx="10"
          fill={C.bg}
          stroke={C.line}
          strokeWidth="1.5"
        />
      </g>
      {units.map((y, i) => (
        <g key={y}>
          <rect
            x="212"
            y={y}
            width="96"
            height="24"
            rx="4"
            fill={C.soft}
            stroke={C.line}
          />
          {[0, 1, 2, 3, 4].map((k) => (
            <line
              key={k}
              x1={222 + k * 8}
              y1={y + 7}
              x2={222 + k * 8}
              y2={y + 17}
              stroke={C.muted}
              strokeOpacity="0.5"
            />
          ))}
          <circle
            cx="288"
            cy={y + 12}
            r="3"
            fill={i === 2 ? C.brand : "#22c55e"}
          />
          <circle cx="298" cy={y + 12} r="3" fill={C.line} />
        </g>
      ))}
      {/* primary + failover paths */}
      <line
        x1="228"
        y1="256"
        x2="228"
        y2="326"
        stroke={C.ink}
        strokeOpacity="0.6"
        strokeWidth="1.5"
      />
      <line
        x1="292"
        y1="256"
        x2="292"
        y2="326"
        stroke={C.brand}
        strokeWidth="1.5"
        strokeDasharray="4 3"
      />
      <Pill id={id} x={360} y={292} text="Failover" />
      <Pill id={id} x={162} y={292} text="Primary" />
      <Tower id={id} />
    </Svg>
  );
}

/* ——— 6. Launch new digital services ——— */

function LaunchIllustration() {
  const id = "uc-launch";
  const steps = [
    { x: 92, icon: Lightbulb, text: "Idea" },
    { x: 222, icon: Cog, text: "Build" },
    { x: 352, icon: Rocket, text: "Launch" },
  ];
  const services = [
    { icon: Cpu, text: "IoT" },
    { icon: LayoutGrid, text: "VAS" },
    { icon: Wallet, text: "Fintech" },
    { icon: Sparkles, text: "Content" },
    { icon: Smartphone, text: "eSIM" },
  ];
  return (
    <Svg
      id={id}
      label="A service moving from idea to build to launch, across IoT, VAS, fintech, content and eSIM"
    >
      <Frame />
      {/* go-live badge */}
      <g filter={`url(#${id}-shadow)`}>
        <rect
          x="190"
          y="34"
          width="140"
          height="32"
          rx="16"
          fill={C.bg}
          stroke={C.brand}
        />
      </g>
      <CheckBadge cx={210} cy={50} />
      <Label x={228} y={54} tone="ink" size={12} weight={600}>
        Ready to launch
      </Label>
      {/* stages */}
      {steps.slice(0, -1).map((s, i) => (
        <g key={s.text}>
          <line
            x1={s.x + 76}
            y1="160"
            x2={steps[i + 1].x}
            y2="160"
            stroke={C.brand}
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d={`M${steps[i + 1].x - 8} 154 l 7 6 -7 6`}
            stroke={C.brand}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ))}
      {steps.map((s, i) => (
        <g key={s.text}>
          <Tile
            id={id}
            x={s.x}
            y={122}
            w={76}
            h={76}
            icon={s.icon}
            size={32}
            tone={i === 2 ? "brand" : "muted"}
            variant={i === 2 ? "brand" : "white"}
          />
          <Label
            x={s.x + 38}
            y={222}
            anchor="middle"
            tone="ink"
            size={12}
            weight={500}
          >
            {s.text}
          </Label>
        </g>
      ))}
      {/* service row */}
      <line
        x1="100"
        y1="272"
        x2="420"
        y2="272"
        stroke={C.muted}
        strokeOpacity="0.45"
        strokeDasharray="3 4"
      />
      {services.map((s, i) => (
        <g key={s.text}>
          <Chip id={id} cx={100 + i * 80} cy={272} r={19} icon={s.icon} />
          <Label x={100 + i * 80} y={306} anchor="middle" size={10}>
            {s.text}
          </Label>
        </g>
      ))}
      <Tower id={id} y={330} />
    </Svg>
  );
}

const ILLUSTRATIONS: Record<UseCaseSlug, ComponentType> = {
  "grow-international-revenue": RevenueIllustration,
  "modernize-customer-engagement": EngagementIllustration,
  "secure-messaging-traffic": SecureIllustration,
  "scale-across-markets": MarketsIllustration,
  "build-resilient-infrastructure": ResilienceIllustration,
  "launch-new-digital-services": LaunchIllustration,
};

export function UseCaseIllustration({ slug }: { slug: UseCaseSlug }) {
  const Illustration = ILLUSTRATIONS[slug];
  return <Illustration />;
}

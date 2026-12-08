/**
 * PLACEHOLDER partner logos: invented brands for layout and design review.
 * They stand in for cleared partner marks and must be replaced (and the
 * Partners section stays held) until legal and commercial clearance.
 */

type Mark =
  | "circle"
  | "diamond"
  | "triangle"
  | "rings"
  | "bars"
  | "hexagon"
  | "wave"
  | "split";

export const PLACEHOLDER_PARTNERS: readonly {
  name: string;
  color: string;
  mark: Mark;
}[] = [
  { name: "Orbitel", color: "#1f6feb", mark: "rings" },
  { name: "Nexacore", color: "#0f9d58", mark: "hexagon" },
  { name: "Skyvane", color: "#7c4dd6", mark: "triangle" },
  { name: "Corvia", color: "#f2994a", mark: "circle" },
  { name: "Brightlane", color: "#e0a800", mark: "bars" },
  { name: "Helixa", color: "#d6336c", mark: "wave" },
  { name: "Quantora", color: "#0b7285", mark: "diamond" },
  { name: "Altimesh", color: "#3b5bdb", mark: "split" },
  { name: "Verdanet", color: "#2f9e44", mark: "circle" },
  { name: "Solvenza", color: "#e8590c", mark: "rings" },
  { name: "Kairoslink", color: "#5f3dc4", mark: "bars" },
  { name: "Tidewell", color: "#1098ad", mark: "wave" },
];

function MarkShape({ mark, color }: { mark: Mark; color: string }) {
  switch (mark) {
    case "circle":
      return (
        <>
          <circle cx="12" cy="12" r="10" fill={color} />
          <circle cx="12" cy="12" r="4" fill="#fff" />
        </>
      );
    case "diamond":
      return <path d="M12 2 22 12 12 22 2 12Z" fill={color} />;
    case "triangle":
      return (
        <>
          <path d="M12 3 22 21H2Z" fill={color} />
          <path d="M12 11 16 18H8Z" fill="#fff" />
        </>
      );
    case "rings":
      return (
        <>
          <circle
            cx="9"
            cy="12"
            r="6.5"
            fill="none"
            stroke={color}
            strokeWidth="3"
          />
          <circle
            cx="15"
            cy="12"
            r="6.5"
            fill="none"
            stroke={color}
            strokeWidth="3"
          />
        </>
      );
    case "bars":
      return (
        <>
          <rect x="2" y="12" width="5" height="10" rx="1.5" fill={color} />
          <rect x="9.5" y="7" width="5" height="15" rx="1.5" fill={color} />
          <rect x="17" y="2" width="5" height="20" rx="1.5" fill={color} />
        </>
      );
    case "hexagon":
      return <path d="M12 2 21 7v10l-9 5-9-5V7Z" fill={color} />;
    case "wave":
      return (
        <path
          d="M2 14c3-6 6-6 9 0s6 6 11-2"
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      );
    case "split":
      return (
        <>
          <rect x="2" y="2" width="9" height="20" rx="2" fill={color} />
          <rect
            x="13"
            y="2"
            width="9"
            height="20"
            rx="2"
            fill={color}
            opacity="0.45"
          />
        </>
      );
  }
}

/** One invented brand: coloured mark and wordmark. */
export function PlaceholderLogo({
  name,
  color,
  mark,
}: (typeof PLACEHOLDER_PARTNERS)[number]) {
  return (
    <span className="flex items-center gap-2">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0">
        <MarkShape mark={mark} color={color} />
      </svg>
      <span
        className="font-heading text-lg font-semibold tracking-[-0.02em]"
        style={{ color }}
      >
        {name}
      </span>
    </span>
  );
}

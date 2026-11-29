import { cn } from "@/lib/utils";

/**
 * One drawn mark per service line, in the platform stack's isometric
 * language: ink strokes, one red signal element that moves on hover
 * (.glyph-signal, globals.css). Decorative; the card text carries meaning.
 */

type Slug =
  | "interactions-voice-messaging"
  | "network-enterprise-connectivity"
  | "cloud-data-centre"
  | "iot-digital-services"
  | "cybersecurity";

/** An isometric slab: top face centred on (cx, cy), w wide, d thick. */
function slab(cx: number, cy: number, w: number, d: number) {
  const h = w / 2;
  const q = w / 4;
  return `M ${cx - h} ${cy} L ${cx} ${cy - q} L ${cx + h} ${cy} L ${cx} ${cy + q} Z M ${cx - h} ${cy} L ${cx - h} ${cy + d} L ${cx} ${cy + q + d} L ${cx + h} ${cy + d} L ${cx + h} ${cy} M ${cx} ${cy + q} L ${cx} ${cy + q + d}`;
}

export function LineGlyph({
  slug,
  className,
  signal = "text-brand",
}: {
  slug: Slug;
  className?: string;
  /** Colour class for the red signal element. */
  signal?: string;
}) {
  return (
    <svg
      viewBox="0 0 96 96"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
      className={cn("glyph", className)}
    >
      {slug === "interactions-voice-messaging" ? (
        <>
          {/* a message slab with a voice trace running across its face */}
          <path d={slab(48, 46, 64, 8)} />
          <path d="M 40 70 L 34 80 L 48 72" />
          <g className={cn("glyph-signal", signal)} stroke="currentColor">
            {[-18, -10, -2, 6, 14].map((x, i) => (
              <path
                key={x}
                d={`M ${48 + x} ${46 - [3, 8, 12, 6, 3][i]} L ${48 + x} ${46 + [3, 8, 12, 6, 3][i]}`}
                strokeWidth="2"
              />
            ))}
          </g>
        </>
      ) : null}
      {slug === "network-enterprise-connectivity" ? (
        <>
          {/* two sites on slabs, three strands of capacity between them */}
          <path d={slab(20, 62, 26, 5)} />
          <path d={slab(76, 34, 26, 5)} />
          <path d="M 26 58 C 44 58, 52 38, 70 38" />
          <path d="M 22 55 C 42 52, 50 32, 72 34" opacity="0.5" />
          <path d="M 30 61 C 48 62, 56 42, 68 42" opacity="0.5" />
          <circle
            className={cn("glyph-signal glyph-run", signal)}
            r="3"
            cx="0"
            cy="0"
            fill="currentColor"
            stroke="none"
            style={{ offsetPath: "path('M 26 58 C 44 58, 52 38, 70 38')" }}
          />
        </>
      ) : null}
      {slug === "cloud-data-centre" ? (
        <>
          {/* a rack: three stacked slabs, one lit */}
          <path d={slab(48, 30, 56, 9)} />
          <path d={slab(48, 48, 56, 9)} />
          <path d={slab(48, 66, 56, 9)} />
          <g
            className={cn("glyph-signal", signal)}
            fill="currentColor"
            stroke="none"
          >
            <circle cx="30" cy="54" r="1.8" />
            <circle cx="36" cy="57" r="1.8" />
          </g>
        </>
      ) : null}
      {slug === "iot-digital-services" ? (
        <g transform="translate(48 53) scale(1.3) translate(-48 -53)">
          {/* a SIM laid flat, chip contacts on its face */}
          <path d="M 16 50 L 46 35 L 80 52 L 62 61 L 56 58 L 50 64 Z" />
          <path d="M 16 50 L 16 55 L 50 72 L 50 64 M 50 72 L 80 57 L 80 52" />
          <g className={cn("glyph-signal", signal)}>
            <path d="M 34 50 L 46 44 L 58 50 L 46 56 Z" />
            <path d="M 40 47 L 52 53 M 46 44 L 46 56" opacity="0.8" />
          </g>
        </g>
      ) : null}
      {slug === "cybersecurity" ? (
        <g transform="translate(48 50) scale(1.25) translate(-48 -50)">
          {/* rings of protection around one asset */}
          <path d={slab(48, 52, 72, 0)} opacity="0.45" />
          <path d={slab(48, 52, 50, 0)} opacity="0.75" />
          <path d={slab(48, 46, 22, 10)} />
          <path
            className={cn("glyph-signal", signal)}
            d={slab(48, 52, 72, 0)}
            stroke="currentColor"
            strokeDasharray="10 120"
          />
        </g>
      ) : null}
    </svg>
  );
}

/**
 * Small isometric icons for the contact form's thank-you state.
 * Flat iso faces (top / left / right) in ink + brand, sized like icons.
 */

type IconProps = { className?: string };

const TOP = "var(--background, #fff)";
const LEFT = "color-mix(in oklab, var(--ink, #111) 10%, var(--surface, #fff))";
const RIGHT = "color-mix(in oklab, var(--ink, #111) 22%, var(--surface, #fff))";
const STROKE = "var(--ink, #111)";
const BRAND = "var(--brand, #e32526)";

/** Isometric envelope with a check badge: "request received". */
export function IsoEnvelopeCheck({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* floor shadow */}
      <ellipse cx="46" cy="80" rx="30" ry="7" fill={STROKE} opacity="0.06" />
      {/* envelope slab: top, left, right faces */}
      <path
        d="M46 30 78 48 46 66 14 48Z"
        fill={TOP}
        stroke={STROKE}
        strokeWidth="1.5"
      />
      <path
        d="M14 48v6l32 18v-6Z"
        fill={LEFT}
        stroke={STROKE}
        strokeWidth="1.5"
      />
      <path
        d="M78 48v6L46 72v-6Z"
        fill={RIGHT}
        stroke={STROKE}
        strokeWidth="1.5"
      />
      {/* flap fold lines */}
      <path
        d="M14 48 46 54 78 48"
        stroke={STROKE}
        strokeWidth="1.25"
        opacity="0.55"
      />
      <path
        d="M46 30 46 54"
        stroke={STROKE}
        strokeWidth="1.25"
        opacity="0.25"
      />
      {/* check badge */}
      <circle cx="70" cy="26" r="13" fill={BRAND} />
      <path d="m64 26 4.2 4.2L76.5 22" stroke="#fff" strokeWidth="2.5" />
    </svg>
  );
}

/** Isometric routing node: "routed to the right team". */
export function IsoRoute({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
    >
      <path
        d="M24 10 38 18 24 26 10 18Z"
        fill={TOP}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <path
        d="M10 18v8l14 8v-8Z"
        fill={LEFT}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <path
        d="M38 18v8l-14 8v-8Z"
        fill={RIGHT}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <path
        d="M17 18h14m-4-3 4 3-4 3"
        stroke={BRAND}
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Isometric specialist (person on a plinth): "a specialist reviews". */
export function IsoSpecialist({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
    >
      <path
        d="M24 26 38 34 24 42 10 34Z"
        fill={TOP}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <path d="M17 31c0-5 3-8 7-8s7 3 7 8l-7 4Z" fill={BRAND} />
      <circle
        cx="24"
        cy="15"
        r="5"
        fill={TOP}
        stroke={STROKE}
        strokeWidth="1.25"
      />
    </svg>
  );
}

/** Isometric chat bubble: "we get back to you". */
export function IsoReply({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
    >
      <path
        d="M10 14 30 8l8 6v14l-20 6-4 6v-8l-4-2Z"
        fill={TOP}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <path
        d="M30 8v14l8 6V14Z"
        fill={RIGHT}
        stroke={STROKE}
        strokeWidth="1.25"
      />
      <circle cx="16" cy="21" r="1.6" fill={BRAND} />
      <circle cx="21" cy="19.5" r="1.6" fill={BRAND} />
      <circle cx="26" cy="18" r="1.6" fill={BRAND} />
    </svg>
  );
}

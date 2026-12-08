import { cn } from "@/lib/utils";

/**
 * Bauhaus mark set from Services E — five geometric compositions, cycled
 * across hub cards. Decorative only.
 */

type BauhausShapeProps = {
  index: number;
  className?: string;
};

export function BauhausShape({ index, className }: BauhausShapeProps) {
  const i = ((index % 5) + 5) % 5;
  return (
    <svg
      viewBox="0 0 200 200"
      className={cn(
        "bauhaus-art size-full max-w-[190px] origin-center",
        className,
      )}
      aria-hidden="true"
    >
      {i === 0 ? <ShapeSunrise /> : null}
      {i === 1 ? <ShapeLock /> : null}
      {i === 2 ? <ShapeNetwork /> : null}
      {i === 3 ? <ShapeSignal clipId={`bauhaus-band-${index}`} /> : null}
      {i === 4 ? <ShapeFan /> : null}
    </svg>
  );
}

function ShapeSunrise() {
  return (
    <>
      <path d="M20 150 A80 80 0 0 1 180 150 Z" fill="var(--brand)" />
      <circle cx="132" cy="66" r="34" fill="var(--ink)" />
      <rect x="20" y="162" width="160" height="6" fill="var(--ink)" />
      <rect x="20" y="178" width="110" height="6" fill="var(--ink)" />
    </>
  );
}

function ShapeLock() {
  return (
    <>
      <rect x="36" y="36" width="128" height="128" fill="var(--ink)" />
      <circle cx="100" cy="100" r="44" fill="var(--brand)" />
      <circle cx="100" cy="92" r="11" fill="var(--surface)" />
      <rect x="95" y="92" width="10" height="30" fill="var(--surface)" />
      <path
        d="M10 10 H60 M10 10 V60 M190 190 H140 M190 190 V140"
        stroke="var(--ink)"
        strokeWidth="4"
        fill="none"
      />
    </>
  );
}

function ShapeNetwork() {
  return (
    <>
      <path
        d="M36 36 L100 100 L164 36 M100 100 L100 164 L164 164 M36 164 L100 100"
        stroke="var(--ink)"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="36" cy="36" r="10" fill="var(--ink)" />
      <circle cx="164" cy="36" r="10" fill="var(--ink)" />
      <circle cx="36" cy="100" r="6" fill="var(--ink)" />
      <circle cx="164" cy="100" r="6" fill="var(--ink)" />
      <circle cx="100" cy="36" r="6" fill="var(--ink)" />
      <circle cx="36" cy="164" r="10" fill="var(--ink)" />
      <circle cx="100" cy="164" r="10" fill="var(--ink)" />
      <circle cx="164" cy="164" r="10" fill="var(--brand)" />
      <circle cx="100" cy="100" r="26" fill="var(--brand)" />
    </>
  );
}

function ShapeSignal({ clipId }: { clipId: string }) {
  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="20" width="200" height="44" />
        </clipPath>
      </defs>
      <g
        clipPath={`url(#${clipId})`}
        stroke="var(--ink)"
        strokeWidth="4"
        fill="none"
      >
        <path d="M-40 70 L20 10 M-20 70 L40 10 M0 70 L60 10 M20 70 L80 10 M40 70 L100 10 M60 70 L120 10 M80 70 L140 10 M100 70 L160 10 M120 70 L180 10 M140 70 L200 10 M160 70 L220 10 M180 70 L240 10" />
      </g>
      <rect x="40" y="114" width="120" height="16" fill="var(--ink)" />
      <circle cx="44" cy="122" r="36" fill="var(--brand)" />
      <circle cx="156" cy="122" r="36" fill="var(--ink)" />
      <circle cx="156" cy="122" r="12" fill="var(--surface)" />
    </>
  );
}

function ShapeFan() {
  return (
    <>
      <path d="M10 190 L10 20 A170 170 0 0 1 180 190 Z" fill="var(--ink)" />
      <path d="M10 190 L10 60 A130 130 0 0 1 140 190 Z" fill="var(--surface)" />
      <path d="M10 190 L10 100 A90 90 0 0 1 100 190 Z" fill="var(--brand)" />
      <path d="M10 190 L10 140 A50 50 0 0 1 60 190 Z" fill="var(--ink)" />
      <circle cx="168" cy="36" r="14" fill="var(--brand)" />
    </>
  );
}

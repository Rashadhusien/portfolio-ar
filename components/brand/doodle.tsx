import { cn } from "@/lib/utils";

// The hand-drawn layer from the brand kit (public/brand/doodles). Inlined so
// the stroke follows `currentColor`: ink on paper, chalk on coral or photos.
// Decorative only: always hidden from assistive tech. Use 2–4 per screen.

const DOODLES = {
  sparkle: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 6c2 14 6 22 24 26-18 4-22 12-24 26-2-14-6-22-24-26 18-4 22-12 24-26z",
      "M52 8v8M48 12h8",
    ],
  },
  "loop-arrow": {
    viewBox: "0 0 120 80",
    paths: [
      "M8 20c20-10 44-6 50 12 4 14-14 22-20 10-6-12 14-22 34-14 18 8 30 24 38 40",
      "M98 58l12 10 2-16",
    ],
  },
  swirl: {
    viewBox: "0 0 64 64",
    paths: ["M32 32c0-3 4-4 6-1 3 4-1 10-7 10-8 0-12-8-9-15 4-9 16-11 23-4 8 8 6 22-4 28-12 7-28 1-31-12"],
  },
  heart: {
    viewBox: "0 0 64 64",
    paths: ["M32 54C14 42 6 32 8 22c2-10 16-14 24-2 8-12 22-8 24 2 2 10-6 20-24 32z"],
  },
  clover: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 30c-6-10-20-8-18 2 2 8 12 6 18-2zM32 30c6-10 20-8 18 2-2 8-12 6-18-2zM32 30c-8 4-10 18 0 18s8-14 0-18z",
      "M32 48c0 6 2 10 6 12",
    ],
  },
  "open-book": {
    viewBox: "0 0 80 64",
    paths: [
      "M40 14C30 8 18 8 6 12v40c12-4 24-4 34 2 10-6 22-6 34-2V12c-12-4-24-4-34 2z",
      "M40 14v40M14 22c6-1 12-1 18 1M14 30c6-1 12-1 18 1M48 23c6-2 12-2 18-1M48 31c6-2 12-2 18-1",
    ],
  },
  star: {
    viewBox: "0 0 64 64",
    paths: ["M32 6l7 16 18 2-13 12 4 18-16-9-16 9 4-18L7 24l18-2z"],
  },
} as const;

export type DoodleName = keyof typeof DOODLES;
export const DOODLE_NAMES = Object.keys(DOODLES) as DoodleName[];

export type DoodleProps = {
  name: DoodleName;
  /** ink on paper (default), chalk on coral, video or photos */
  tone?: "ink" | "chalk" | "coral";
  /** Mirror horizontally, e.g. to point an arrow the other way. */
  flip?: boolean;
  className?: string;
};

const TONE = { ink: "text-ink", chalk: "text-chalk", coral: "text-coral-deep" } as const;

export function Doodle({ name, tone = "ink", flip = false, className }: DoodleProps) {
  const d = DOODLES[name];
  return (
    <svg
      viewBox={d.viewBox}
      aria-hidden="true"
      focusable="false"
      data-doodle={name}
      className={cn("inline-block h-12 w-12 shrink-0", TONE[tone], flip && "-scale-x-100", className)}
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        {d.paths.map((p) => (
          <path key={p} d={p} />
        ))}
      </g>
    </svg>
  );
}

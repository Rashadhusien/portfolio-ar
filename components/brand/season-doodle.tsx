import { cn } from "@/lib/utils";
import type { SeasonDoodleName } from "@/lib/seasons";

// Seasonal doodles, drawn like the base kit (components/brand/doodle.tsx):
// one 3px line, round caps, `currentColor`. Decorative, hidden from AT.

const SEASON_DOODLES: Record<SeasonDoodleName, { viewBox: string; paths: string[] }> = {
  snowflake: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 6v52M9.5 19l45 26M9.5 45l45-26",
      "M32 6l-5 6M32 6l5 6M32 58l-5-6M32 58l5-6",
      "M9.5 19l7.5 1M9.5 19l2.5 7M54.5 45l-7.5-1M54.5 45l-2.5-7",
      "M9.5 45l2.5-7M9.5 45l7.5-1M54.5 19l-2.5 7M54.5 19l-7.5 1",
    ],
  },
  tree: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 8L18 26h8L14 42h10L12 54h40L40 42h10L38 26h8z",
      "M28 54v6h8v-6",
      "M32 2v6M29 5h6",
    ],
  },
  gift: {
    viewBox: "0 0 64 64",
    paths: [
      "M13 30h38v26H13z",
      "M10 22h44v8H10z",
      "M32 22v34",
      "M32 22c-5-10-17-10-14-2 2 4 10 3 14 2zM32 22c5-10 17-10 14-2-2 4-10 3-14 2z",
    ],
  },
  "candy-cane": {
    viewBox: "0 0 64 64",
    paths: [
      "M38 58V22c0-8-6-14-13-14s-13 6-13 13v4",
      "M38 32l-7 4M38 42l-7 4M38 52l-7 4M29 9l1 8M19 12l4 7",
    ],
  },
  bauble: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 2v8",
      "M27 10h10v7H27z",
      "M32 17c10 0 18 8 18 18s-8 18-18 18-18-8-18-18 8-18 18-18z",
      "M15 31c11 6 23 6 34 0M16 41c10 5 22 5 32 0",
    ],
  },
  lantern: {
    viewBox: "0 0 64 64",
    paths: [
      "M32 2v7",
      "M24 15l8-6 8 6z",
      "M23 15h18l5 12-5 20H23l-5-20z",
      "M18 27h28M32 15v32",
      "M25 47l7 9 7-9",
    ],
  },
  crescent: {
    viewBox: "0 0 64 64",
    paths: ["M38 8C25 9 15 20 15 33s11 24 24 24c6 0 11-2 15-5-15 1-26-9-26-22 0-10 4-17 10-22z"],
  },
  "crescent-star": {
    viewBox: "0 0 64 64",
    paths: [
      "M34 10C22 11 12 21 12 34s10 23 23 23c6 0 11-2 15-6-14 1-25-9-25-21 0-9 4-16 9-20z",
      "M47 16l2 6 6 1-5 4 2 6-5-3-5 3 2-6-5-4 6-1z",
    ],
  },
};

export function SeasonDoodle({
  name,
  tone = "chalk",
  className,
}: {
  name: SeasonDoodleName;
  tone?: "ink" | "chalk" | "mustard";
  className?: string;
}) {
  const d = SEASON_DOODLES[name];
  const color = { ink: "text-ink", chalk: "text-chalk", mustard: "text-mustard" }[tone];
  return (
    <svg
      viewBox={d.viewBox}
      aria-hidden="true"
      focusable="false"
      data-doodle={name}
      className={cn("inline-block h-12 w-12 shrink-0", color, className)}
    >
      <g fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {d.paths.map((p) => (
          <path key={p} d={p} />
        ))}
      </g>
    </svg>
  );
}

export const SEASON_DOODLE_NAMES = Object.keys(SEASON_DOODLES) as SeasonDoodleName[];

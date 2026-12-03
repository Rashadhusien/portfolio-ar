import { cn } from "@/lib/utils";
import type { Season } from "@/lib/seasons";
import { ShelfSeasonDecor } from "./season-scenes";

// Spine heights (%) and colours, fixed so the shelf looks the same on every
// render (no hydration mismatch) and reads like the real bookcase behind her.
const SPINES: readonly [number, string][] = [
  [72, "bg-mustard"], [90, "bg-clover-deep"], [64, "bg-paper"], [96, "bg-bow"],
  [76, "bg-blush"], [86, "bg-ink"], [68, "bg-clover"], [92, "bg-coral-deep"],
  [74, "bg-paper-raised"], [82, "bg-mustard"], [62, "bg-ink-muted"], [94, "bg-blush"],
  [70, "bg-clover-deep"], [88, "bg-bow"], [78, "bg-paper"], [66, "bg-ink"],
  [92, "bg-mustard"], [70, "bg-coral-deep"], [84, "bg-clover"], [60, "bg-paper-raised"],
  [90, "bg-bow"], [74, "bg-blush"], [86, "bg-ink"], [68, "bg-mustard"],
];

type ShelfProps = {
  /** Number of book spines; trimmed on small screens by the container. */
  books?: number;
  /** Height of the book row. */
  className?: string;
  /** Plank thickness. */
  plank?: "thin" | "thick";
  /** Seasonal layer: lights and gift-wrapped books, or a lantern rope. */
  season?: Season | null;
};

// At Christmas every 5th book is wrapped like a present.
const isGift = (i: number) => i % 5 === 2;

/**
 * The walnut shelf full of books from her video set. Decorative: hidden from
 * assistive tech. Spines stretch to fill the width.
 */
export function Shelf({ books = 24, className, plank = "thin", season = null }: ShelfProps) {
  const spines = Array.from({ length: books }, (_, i) => SPINES[i % SPINES.length]);
  return (
    <div aria-hidden="true" className="relative w-full">
      {season && <ShelfSeasonDecor season={season} />}
      <div className={cn("flex h-20 items-end gap-1 overflow-hidden px-2 sm:gap-1.5", className)}>
        {spines.map(([h, color], i) =>
          season === "christmas" && isGift(i) ? (
            // Wrapped book: paper with a bow-red ribbon cross.
            <span
              key={i}
              data-spine
              className="relative block min-w-[10px] flex-1 rounded-t-[3px] bg-paper-raised"
              style={{ height: `${h}%` }}
            >
              <span className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-bow" />
              <span className="absolute inset-x-0 top-1/3 h-1 bg-bow" />
            </span>
          ) : (
            <span
              key={i}
              data-spine
              className={cn("block min-w-[10px] flex-1 rounded-t-[3px]", color)}
              style={{ height: `${h}%` }}
            />
          ),
        )}
      </div>
      <div className={cn("bg-walnut", plank === "thick" ? "h-4" : "h-2.5")} />
    </div>
  );
}

import type { ComponentProps } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";
import { BOOK_GENRE_LABELS, BOOK_GENRES, type BookGenre } from "@/lib/books";

/* ---------------------------------------------------------------- Rating */

type RatingBadgeProps = {
  /** Score out of 5; halves allowed (4.5). Clamped to 0–5. */
  value: number;
  /** Hide the stars and keep only the handwritten score. */
  compact?: boolean;
  className?: string;
};

function toHalf(n: number) {
  return Math.round(Math.max(0, Math.min(5, n)) * 2) / 2;
}

/** Handwritten score in bow red + mustard stars outlined in ink, in a sticker pill. Always out of 5. */
export function RatingBadge({ value, compact = false, className }: RatingBadgeProps) {
  const v = toHalf(value);
  const full = Math.floor(v);
  const half = v - full === 0.5;
  const score = Number.isInteger(v) ? String(v) : v.toFixed(1);

  return (
    <span
      role="img"
      aria-label={`التقييم ${score} من 5`}
      className={cn(
        "inline-flex items-center gap-2 rounded-full border-2 border-ink bg-paper-raised py-0.5 pe-3 ps-4 shadow-sticker",
        className,
      )}
    >
      <span dir="ltr" className="font-hand text-[1.75rem] font-bold leading-none text-bow">
        {score}/5
      </span>
      {!compact && (
        <span dir="ltr" className="bwa-stars text-lg leading-none" aria-hidden="true">
          {"★".repeat(full)}
          {half && <span className="relative inline-block">
            <span className="text-transparent">★</span>
            <span className="absolute inset-0 w-1/2 overflow-hidden">★</span>
          </span>}
          <span className="text-paper-raised">{"★".repeat(5 - full - (half ? 1 : 0))}</span>
        </span>
      )}
    </span>
  );
}

/* ----------------------------------------------------------------- Genre */

/** One fixed colour per genre so the audience learns it (from her Fable top genres). */
export const GENRES = {
  fantasy: { label: BOOK_GENRE_LABELS.fantasy, className: "bg-clover-deep border-clover-deep text-chalk" },
  literary: { label: BOOK_GENRE_LABELS.literary, className: "bg-blush border-blush text-ink" },
  thriller: { label: BOOK_GENRE_LABELS.thriller, className: "bg-coral-deep border-coral-deep text-chalk" },
  mystery: { label: BOOK_GENRE_LABELS.mystery, className: "bg-ink border-ink text-paper" },
  graphic: { label: BOOK_GENRE_LABELS.graphic, className: "bg-mustard border-mustard text-ink" },
} as const satisfies Record<BookGenre, { label: string; className: string }>;

export type Genre = BookGenre;
export const GENRE_KEYS = BOOK_GENRES;

export function GenreChip({ genre, className }: { genre: Genre; className?: string }) {
  const g = GENRES[genre];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border-[1.5px] px-3 py-0.5 text-sm font-semibold leading-6",
        g.className,
        className,
      )}
    >
      {g.label}
    </span>
  );
}

/* ---------------------------------------------------------------- Button */

type BrandButtonProps = ComponentProps<"button"> & {
  /**
   * primary: coral-deep + chalk, once per screen.
   * secondary: paper-raised with an ink border.
   * on-coral: chalk pill with coral-deep text, for coral grounds (chalk text
   *   directly on coral is only 3.9:1, too low at button size).
   */
  variant?: "primary" | "secondary" | "on-coral";
  size?: "md" | "lg";
  /** Render the child element (e.g. a Link) with the button styles. */
  asChild?: boolean;
};

const BUTTON_VARIANTS = {
  primary: "border-coral-deep bg-coral-deep text-chalk hover:bg-bow hover:border-bow",
  secondary: "border-ink bg-paper-raised text-ink hover:bg-paper",
  "on-coral": "border-chalk bg-chalk text-coral-deep hover:bg-paper",
} as const;

/** Pill button with the sticker shadow, so it looks cut out. Focus ring comes from `.brand`. */
export function BrandButton({
  variant = "primary",
  size = "md",
  asChild = false,
  className,
  ...props
}: BrandButtonProps) {
  // The standalone package, not the "radix-ui" bundle: importing from that
  // pulled every Radix component into the public homepage (~170 kB).
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 font-semibold shadow-sticker",
        "transition-[transform,background-color,border-color] duration-150 hover:-translate-y-px active:translate-y-0 motion-reduce:hover:translate-y-0",
        "disabled:pointer-events-none disabled:opacity-60",
        size === "md" ? "min-h-11 px-6 text-[0.9375rem]" : "min-h-[3.25rem] px-8 text-base",
        BUTTON_VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}

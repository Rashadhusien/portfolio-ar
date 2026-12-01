import { cn } from "@/lib/utils";

type BowMarkProps = {
  /**
   * color: bow red ribbon + walnut book line, for paper.
   * chalk: all white, for coral or photos.
   * tile:  white mark on a coral rounded square (app icon, avatar).
   */
  variant?: "color" | "chalk" | "tile";
  className?: string;
  /** Accessible name; leave empty when the mark sits next to the name. */
  label?: string;
};

/** The bow-on-an-open-book mark (public/brand/bow-mark*.svg). */
export function BowMark({ variant = "color", className, label }: BowMarkProps) {
  const ribbon = variant === "color" ? "#A3262A" : "#FFFFFF";
  const book = variant === "color" ? "#7A4A2B" : "#FFFFFF";
  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-10 w-10 shrink-0", className)}
      role={label ? "img" : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {variant === "tile" && <rect width="120" height="120" rx="28" fill="#D9573F" />}
      <g fill="none" stroke={ribbon} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 52c-10-14-34-26-40-14-6 13 18 24 40 14z" />
        <path d="M60 52c10-14 34-26 40-14 6 13-18 24-40 14z" />
        <path d="M57 55c-6 14-16 32-24 44M63 55c6 14 16 32 24 44" />
        <circle cx="60" cy="53" r="5" fill={ribbon} />
      </g>
      <path
        d="M24 104c12-4 24-4 36 2 12-6 24-6 36-2"
        fill="none"
        stroke={book}
        strokeWidth={4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type WordmarkProps = {
  /** paper: ink name, coral-deep "Arwa", walnut Arabic line. coral: all chalk. */
  tone?: "paper" | "coral";
  size?: "sm" | "md" | "lg";
  /** Show the Arabic line «كتب مع أروى» under the name. */
  withArabic?: boolean;
  className?: string;
};

const SIZES = {
  sm: { mark: "h-8 w-8", en: "text-xl", ar: "text-xs" },
  md: { mark: "h-11 w-11", en: "text-[1.75rem]", ar: "text-sm" },
  lg: { mark: "h-14 w-14", en: "text-[2.5rem]", ar: "text-lg" },
} as const;

/**
 * The name lock-up: bow mark beside "Books with Arwa" in Lalezar, with
 * «كتب مع أروى» under it. Minimum mark size 32px (size "sm").
 */
export function Wordmark({ tone = "paper", size = "md", withArabic = true, className }: WordmarkProps) {
  const s = SIZES[size];
  const onCoral = tone === "coral";
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <BowMark variant={onCoral ? "chalk" : "color"} className={s.mark} />
      <span className="flex flex-col">
        <span
          dir="ltr"
          className={cn("font-display leading-none", s.en, onCoral ? "text-chalk" : "text-ink")}
        >
          Books with <span className={onCoral ? "text-chalk" : "text-coral-deep"}>Arwa</span>
        </span>
        {withArabic && (
          <span className={cn("mt-1 font-display leading-tight", s.ar, onCoral ? "text-chalk" : "text-walnut")}>
            كتب مع أروى
          </span>
        )}
      </span>
    </span>
  );
}

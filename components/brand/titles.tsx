import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type WashiTapeProps = {
  children: ReactNode;
  /** paper: paper-raised + coral-deep text (default); blush/mustard: ink text. */
  variant?: "paper" | "blush" | "mustard";
  /** Rotation in degrees, kept within ±2 so it reads as stuck-on paper. */
  tilt?: number;
  /** Render as a heading when the tape titles a section. */
  as?: ElementType;
  className?: string;
  id?: string;
  "data-stick"?: boolean;
};

const TAPE = {
  paper: "bg-paper-raised text-coral-deep",
  blush: "bg-blush text-ink",
  mustard: "bg-mustard text-ink",
} as const;

/**
 * Torn paper-tape strip for names, series and section titles. One per
 * screen. Text contrast: coral-deep on paper-raised 5.5:1, ink on blush and
 * mustard 8+:1.
 */
export function WashiTape({ children, variant = "paper", tilt, as: Tag = "span", className, ...rest }: WashiTapeProps) {
  const deg = Math.max(-2, Math.min(2, tilt ?? (variant === "mustard" ? 1.5 : -2)));
  return (
    <Tag
      {...rest}
      className={cn("bwa-tape text-[1.375rem] sm:text-[1.75rem]", TAPE[variant], className)}
      style={{ "--tape-tilt": `${deg}deg` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

type LabelBoxProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
};

/** Flat mustard box with a book's name in Lalezar (the «كُدمبل» box). */
export function LabelBox({ children, as: Tag = "span", className }: LabelBoxProps) {
  return (
    <Tag
      className={cn(
        "inline-block rounded-tape bg-mustard px-4 py-1 font-display text-2xl leading-snug text-ink shadow-sticker",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type StickerTitleProps = {
  children: ReactNode;
  /**
   * ar: Lalezar. en: Rubik Dirt, uppercase, for English series names only
   * (TBR, WRAP UP).
   */
  lang?: "ar" | "en";
  as?: ElementType;
  className?: string;
  /** Hook for animations (e.g. data-hero="headline"). */
  "data-hero"?: string;
  id?: string;
};

/**
 * Big chalk title with a flat coral-deep shadow, for coral or video
 * grounds. Chalk on coral is 3.9:1, so this stays at 24px and up (the
 * smallest size here is 2rem).
 */
export function StickerTitle({ children, lang = "ar", as: Tag = "h2", className, ...rest }: StickerTitleProps) {
  const en = lang === "en";
  return (
    <Tag
      {...rest}
      lang={en ? "en" : undefined}
      dir={en ? "ltr" : undefined}
      className={cn(
        "text-balance text-chalk text-shadow-title",
        en
          ? "font-grunge text-[2rem] uppercase leading-none sm:text-[3.5rem]"
          : "font-display text-[2.25rem] leading-[1.15] sm:text-[4rem]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

type HandNoteProps = { children: ReactNode; tone?: "chalk" | "bow" | "ink"; className?: string };

/** Handwritten English side-note (Caveat). Never use it for Arabic text. */
export function HandNote({ children, tone = "bow", className }: HandNoteProps) {
  const color = { chalk: "text-chalk", bow: "text-bow", ink: "text-ink" }[tone];
  return (
    <span lang="en" dir="ltr" className={cn("font-hand text-[1.625rem] font-semibold leading-none", color, className)}>
      {children}
    </span>
  );
}

type StampProps = { children: ReactNode; className?: string };

/** Typewriter stamp for dates and labels: uppercase Latin only. */
export function Stamp({ children, className }: StampProps) {
  return (
    <span
      style={{ rotate: "-6deg" }}
      lang="en"
      dir="ltr"
      className={cn(
        "inline-block rounded-tape border-[1.5px] border-walnut px-1.5 py-0.5 font-typewriter text-xs uppercase tracking-[0.06em] text-walnut",
        className,
      )}
    >
      {children}
    </span>
  );
}

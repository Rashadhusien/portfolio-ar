import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Doodle, type DoodleName } from "./doodle";
import { LabelBox } from "./titles";

export type VideoCoverProps = {
  /**
   * Cover title, top third, two lines at most. Leave it out over footage
   * that already has its title burned in (her reels do).
   */
  title?: string;
  /** en: an English series name (WRAP UP, TBR) in Rubik Dirt. */
  titleLang?: "ar" | "en";
  /** Optional book name in a mustard label box. */
  label?: string;
  /** Up to two chalk doodles in the corners. */
  doodles?: [DoodleName?, DoodleName?];
  /**
   * The frame's media (a <video> or <img>). Without it the cover draws her
   * set: the coral wall and the walnut shelf full of books.
   */
  children?: ReactNode;
  /** Controls layered above everything (e.g. a play/pause button). */
  controls?: ReactNode;
  className?: string;
};

const SPINES = [
  ["70%", "bg-mustard"],
  ["88%", "bg-clover-deep"],
  ["62%", "bg-paper"],
  ["94%", "bg-bow"],
  ["74%", "bg-blush"],
  ["84%", "bg-ink"],
  ["66%", "bg-clover"],
] as const;

/**
 * 9:16 reel cover. Layers: media (or the drawn shelf), a soft top shade so
 * the chalk title stays legible over photos, title in the top third, an
 * optional label box, and up to two chalk doodles. The bottom ~8% stays
 * clear for controls, like the app UI safe zone on her reels.
 */
export function VideoCover({
  title,
  titleLang = "ar",
  label,
  doodles = [],
  children,
  controls,
  className,
}: VideoCoverProps) {
  const en = titleLang === "en";
  const [d1, d2] = doodles;

  return (
    <div className={cn("relative aspect-[9/16] w-full overflow-hidden rounded-card bg-coral", className)}>
      {children ? (
        <div className="absolute inset-0 [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover">
          {children}
        </div>
      ) : (
        <div aria-hidden="true">
          <div className="absolute inset-x-3 bottom-[30%] flex h-[20%] items-end gap-1">
            {SPINES.map(([h, color], i) => (
              <i key={i} className={cn("block flex-1 rounded-t-sm", color)} style={{ height: h }} />
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-[calc(30%-6px)] h-1.5 bg-walnut" />
          <div className="absolute bottom-0 left-1/2 h-[30%] w-[64%] -translate-x-1/2 rounded-t-full bg-blush" />
        </div>
      )}

      {/* Over real footage only: a soft shade under the title so chalk text
          reads on any frame. The drawn coral set needs none (the brand avoids
          gradients as decoration; this one is purely for legibility). */}
      {children && title && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-ink/45 to-transparent" />
      )}

      {title && (
        <p
          lang={en ? "en" : undefined}
          dir={en ? "ltr" : undefined}
          className={cn(
            "absolute inset-x-3 top-[8%] line-clamp-2 text-balance text-center text-chalk text-shadow-title",
            en ? "font-grunge text-[1.75rem] uppercase leading-none sm:text-[2rem]" : "font-display text-[1.75rem] leading-[1.15] sm:text-[2rem]",
          )}
        >
          {title}
        </p>
      )}

      {label && <LabelBox className="absolute end-3 top-[32%] max-w-[80%] truncate text-lg">{label}</LabelBox>}

      {d1 && <Doodle name={d1} tone="chalk" className="absolute start-3 top-[30%] h-10 w-10" />}
      {d2 && <Doodle name={d2} tone="chalk" className="absolute end-4 top-[48%] h-9 w-9" />}

      {controls && <div className="absolute bottom-3 start-3 z-10">{controls}</div>}
    </div>
  );
}

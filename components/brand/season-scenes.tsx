import { cn } from "@/lib/utils";
import type { Season } from "@/lib/seasons";
import { SeasonDoodle } from "./season-doodle";

// Seasonal scene pieces. All decorative (aria-hidden). Line work is chalk on
// the coral wall, like the base doodles; colour fills come only from the
// brand palette (mustard, bow, paper-raised). Motion classes (bwa-twinkle,
// bwa-glow, bwa-swing) stop under reduced motion (app/globals.css).

/**
 * Christmas tree drawn in the doodle style, decorated with tiny books and
 * bows instead of baubles, and a mustard star that twinkles.
 */
export function ChristmasTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" aria-hidden="true" focusable="false" className={cn("block", className)}>
      <g fill="none" stroke="#FFFFFF" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 16L30 54h14L22 88h18L12 124h96L80 88h18L76 54h14z" />
        <path d="M52 124v16h16v-16" />
        {/* tinsel */}
        <path d="M40 66c10 6 30 6 42-2M33 100c16 8 40 8 56-2" strokeWidth={2} strokeDasharray="2 6" />
      </g>
      {/* book ornaments: paper-raised covers with a bow-red spine */}
      <g stroke="#A3262A" strokeWidth={2.5} strokeLinejoin="round">
        <rect x="46" y="58" width="10" height="13" rx="1.5" fill="#FFFDF8" />
        <rect x="68" y="90" width="10" height="13" rx="1.5" fill="#FFFDF8" />
        <rect x="34" y="104" width="10" height="13" rx="1.5" fill="#F2B33D" />
        <rect x="80" y="108" width="10" height="13" rx="1.5" fill="#F3CFC9" />
      </g>
      {/* little bows */}
      <g fill="none" stroke="#A3262A" strokeWidth={2.5} strokeLinecap="round">
        <path d="M70 66c-3-4-9-6-9-2s6 3 9 2zm0 0c3-4 9-6 9-2s-6 3-9 2z" fill="#FFFDF8" />
        <path d="M48 92c-3-4-9-6-9-2s6 3 9 2zm0 0c3-4 9-6 9-2s-6 3-9 2z" fill="#FFFDF8" />
      </g>
      <path
        className="bwa-twinkle"
        d="M60 2l3.6 7.4 8.1 1.1-5.9 5.6 1.5 8L60 20.3l-7.3 3.8 1.5-8-5.9-5.6 8.1-1.1z"
        fill="#F2B33D"
        stroke="#FFFFFF"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Big mustard crescent with a few stars, for the Ramadan wall. */
export function CrescentScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 120" aria-hidden="true" focusable="false" className={cn("block overflow-visible", className)}>
      <path
        className="bwa-glow"
        d="M74 8C47 10 26 32 26 59s22 50 49 50c13 0 24-4 32-11-31 2-55-19-55-45 0-20 9-35 22-45z"
        fill="none"
        stroke="#F2B33D"
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <g fill="#F2B33D">
        <path className="bwa-twinkle" d="M104 20l2.5 5.5 6 .8-4.4 4.1 1.1 5.9-5.2-2.9-5.2 2.9 1.1-5.9-4.4-4.1 6-.8z" />
        <path className="bwa-twinkle [animation-delay:-0.8s]" d="M124 52l1.8 3.9 4.2.6-3.1 2.9.8 4.2-3.7-2-3.7 2 .8-4.2-3.1-2.9 4.2-.6z" />
        <path className="bwa-twinkle [animation-delay:-1.4s]" d="M10 24l1.5 3.2 3.5.5-2.6 2.4.7 3.5-3.1-1.7-3.1 1.7.7-3.5-2.6-2.4 3.5-.5z" />
      </g>
    </svg>
  );
}

/**
 * Seasonal layer on top of a shelf (components/brand/shelf.tsx):
 * Christmas: a string of lights; Ramadan: a rope of small lanterns.
 * Sits on the top edge of the book row.
 */
export function ShelfSeasonDecor({ season }: { season: Season }) {
  if (season === "christmas") {
    const bulbs = Array.from({ length: 16 }, (_, i) => i);
    return (
      <svg
        viewBox="0 0 800 30"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-3 h-7 w-full"
      >
        <path d="M0 6 Q25 22 50 6 T100 6 T150 6 T200 6 T250 6 T300 6 T350 6 T400 6 T450 6 T500 6 T550 6 T600 6 T650 6 T700 6 T750 6 T800 6" fill="none" stroke="#FFFFFF" strokeWidth={1.5} opacity={0.85} />
        {bulbs.map((i) => (
          <ellipse
            key={i}
            cx={25 + i * 50}
            cy={16}
            rx={5}
            ry={7}
            fill={i % 3 === 0 ? "#F2B33D" : i % 3 === 1 ? "#FFFDF8" : "#A3262A"}
            className="bwa-twinkle"
            style={{ animationDelay: `${(i % 4) * -0.4}s` }}
          />
        ))}
      </svg>
    );
  }
  // Ramadan: a rope with small lanterns
  const lanterns = Array.from({ length: 9 }, (_, i) => i);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-4 flex justify-around px-4">
      {lanterns.map((i) => (
        <span key={i} className="bwa-glow flex flex-col items-center" style={{ animationDelay: `${(i % 3) * -0.7}s` }}>
          <span className="block h-2 w-px bg-chalk/80" />
          <SeasonDoodle name="lantern" tone="mustard" className="h-6 w-6 sm:h-7 sm:w-7" />
        </span>
      ))}
    </div>
  );
}

/**
 * A small tilted paper sticker with the season's doodle, one per section
 * (decorative). Positioned by the parent.
 */
export function SeasonSticker({ season, className }: { season: Season; className?: string }) {
  const name = season === "christmas" ? "tree" : "crescent-star";
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-chalk bg-paper-raised shadow-sticker",
        className,
      )}
      style={{ rotate: "8deg" }}
    >
      <SeasonDoodle name={name} tone="ink" className={cn("h-9 w-9", season === "christmas" ? "text-clover-deep" : "text-walnut")} />
    </span>
  );
}

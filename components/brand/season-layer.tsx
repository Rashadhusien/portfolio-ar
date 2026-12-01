import { cn } from "@/lib/utils";
import { SEASON_DECOR, type Season } from "@/lib/seasons";
import { SeasonDoodle } from "./season-doodle";

/** Thin greeting strip above the header while a season is on. */
export function SeasonStrip({ season }: { season: Season }) {
  const decor = SEASON_DECOR[season];
  const [a, b] = decor.heroDoodles;
  return (
    <div className={cn("relative z-[51]", decor.stripClass)}>
      <p className="container-page flex min-h-10 items-center justify-center gap-3 py-1.5 text-center text-[0.9375rem] font-semibold">
        <SeasonDoodle name={a} tone={season === "ramadan" ? "mustard" : "chalk"} className="h-6 w-6" />
        <span>
          {decor.greeting.ar}
          {decor.greeting.en && (
            <span className="hidden sm:inline">
              <span aria-hidden="true" className="mx-2">·</span>
              <span lang="en" dir="ltr" className="font-hand text-xl font-bold">
                {decor.greeting.en}
              </span>
            </span>
          )}
        </span>
        <SeasonDoodle name={b} tone={season === "ramadan" ? "mustard" : "chalk"} className="hidden h-6 w-6 sm:inline-block" />
      </p>
    </div>
  );
}

// Each string: inline offset from the end edge, length, swing delay. On
// large screens the photo arch fills the end column, so the ornaments hang
// in the empty corners beside its top and in the gap before the text.
const STRINGS = [
  { at: "4%", len: "h-24 lg:h-36", delay: "0s" },
  { at: "36%", len: "h-32 lg:h-44", delay: "-1.2s" },
  { at: "48%", len: "h-14 lg:h-20", delay: "-0.6s" },
];

/**
 * Ornaments hanging on strings from the top of the hero (baubles and
 * snowflakes for Christmas, lanterns and a crescent for Ramadan). They swing
 * gently unless reduced motion is on. For Christmas a few chalk snow dots
 * drift down the coral wall.
 */
export function SeasonHangings({ season }: { season: Season }) {
  const decor = SEASON_DECOR[season];
  return (
    <>
      {/* Snow stays behind the content (z-0) so it never sits on the text. */}
      {season === "christmas" && (
        <div aria-hidden="true" className="bwa-snow pointer-events-none absolute inset-0 z-0" />
      )}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-full overflow-hidden">
      {/* Strings only from md up: on phones they would hang over the title. */}
      {decor.ornaments.map((name, i) => {
        const s = STRINGS[i % STRINGS.length];
        return (
          <div
            key={i}
            className="bwa-swing absolute top-0 hidden flex-col items-center md:flex"
            style={{ insetInlineEnd: s.at, animationDelay: s.delay }}
          >
            <span className={cn("block w-0.5 bg-chalk/80", s.len)} />
            <SeasonDoodle
              name={name}
              tone={season === "ramadan" ? "mustard" : "chalk"}
              className="-mt-1 h-10 w-10 sm:h-14 sm:w-14"
            />
          </div>
        );
      })}
      </div>
    </>
  );
}

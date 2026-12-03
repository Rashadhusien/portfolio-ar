// Seasonal themes: a decorative layer on top of the base brand (the design
// system's rule: seasonal stickers go *on top of* the kit, never instead of
// it). Colours, type and layout stay the same; a season adds a greeting
// strip, its own doodles and hanging ornaments in the hero.

export const SEASONS = ["christmas", "ramadan"] as const;
export type Season = (typeof SEASONS)[number];

/** What the admin picks. "auto" follows the calendar. */
export const SEASON_SETTINGS = ["none", "auto", ...SEASONS] as const;
export type SeasonSetting = (typeof SEASON_SETTINGS)[number];

export const SEASON_SETTING_LABELS: Record<SeasonSetting, { label: string; hint: string }> = {
  none: { label: "الأساسي", hint: "الهوية العادية من غير زينة موسمية." },
  auto: {
    label: "تلقائي حسب التاريخ",
    hint: "كريسماس في الفترة اللي تحددها تحت (افتراضي ١٥ ديسمبر لـ ٦ يناير)، ورمضان طول الشهر الهجري. غير كده الأساسي.",
  },
  christmas: { label: "كريسماس", hint: "شريط تهنئة أخضر، وزينة شجرة متعلقة وندف تلج في أول الصفحة." },
  ramadan: { label: "رمضان", hint: "شريط تهنئة غامق، وفوانيس وهلال متعلقين في أول الصفحة." },
};

export type SeasonDecor = {
  /** Greeting strip above the header. */
  greeting: { ar: string; en?: string };
  /** Strip colours (contrast-checked: chalk on clover-deep 6.3:1, mustard on ink 8.4:1). */
  stripClass: string;
  /** Doodles that replace the hero's sparkle/heart. */
  heroDoodles: [SeasonDoodleName, SeasonDoodleName];
  /** Ornaments hanging from the top of the hero, start to end. */
  ornaments: SeasonDoodleName[];
};

export type SeasonDoodleName =
  | "snowflake"
  | "tree"
  | "gift"
  | "candy-cane"
  | "bauble"
  | "lantern"
  | "crescent"
  | "crescent-star";

export const SEASON_DECOR: Record<Season, SeasonDecor> = {
  christmas: {
    greeting: { ar: "كريسماس سعيد، وسنة جديدة مليانة كتب حلوة", en: "Merry Christmas" },
    stripClass: "bg-clover-deep text-chalk",
    heroDoodles: ["snowflake", "gift"],
    ornaments: ["bauble", "snowflake", "bauble"],
  },
  ramadan: {
    greeting: { ar: "رمضان كريم، وكل سنة وإنتم طيبين" },
    stripClass: "bg-ink text-mustard",
    heroDoodles: ["crescent-star", "lantern"],
    ornaments: ["lantern", "crescent", "lantern"],
  },
};

/** Ramadan is month 9 of the Islamic (Umm al-Qura) calendar. */
function isRamadan(date: Date) {
  try {
    const month = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      month: "numeric",
      timeZone: "Africa/Cairo",
    }).format(date);
    return Number(month) === 9;
  } catch {
    return false;
  }
}

/** "MM-DD" (e.g. "12-15"). */
export const MONTH_DAY = /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

export type SeasonWindows = { christmasFrom?: string | null; christmasTo?: string | null };
export const DEFAULT_CHRISTMAS = { from: "12-15", to: "01-06" } as const;

function monthDay(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "2-digit",
    day: "2-digit",
    timeZone: "Africa/Cairo",
  }).formatToParts(date);
  return `${parts.find((p) => p.type === "month")?.value}-${parts.find((p) => p.type === "day")?.value}`;
}

/** Christmas window in Cairo time; "from" after "to" wraps over New Year. */
function isChristmas(date: Date, windows: SeasonWindows = {}) {
  const from = windows.christmasFrom && MONTH_DAY.test(windows.christmasFrom) ? windows.christmasFrom : DEFAULT_CHRISTMAS.from;
  const to = windows.christmasTo && MONTH_DAY.test(windows.christmasTo) ? windows.christmasTo : DEFAULT_CHRISTMAS.to;
  const today = monthDay(date);
  return from <= to ? today >= from && today <= to : today >= from || today <= to;
}

/** The season to show for a setting at a given time (null = base theme). */
export function resolveSeason(
  setting: string | null | undefined,
  now = new Date(),
  windows: SeasonWindows = {},
): Season | null {
  if (setting === "christmas" || setting === "ramadan") return setting;
  if (setting === "auto") {
    if (isRamadan(now)) return "ramadan";
    if (isChristmas(now, windows)) return "christmas";
  }
  return null;
}

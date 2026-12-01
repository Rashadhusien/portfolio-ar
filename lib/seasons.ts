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
    hint: "كريسماس من ١٥ ديسمبر لـ ٦ يناير، ورمضان طول الشهر الهجري. غير كده الأساسي.",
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

/** Christmas season: 15 December to 6 January (Cairo time). */
function isChristmas(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    timeZone: "Africa/Cairo",
  }).formatToParts(date);
  const month = Number(parts.find((p) => p.type === "month")?.value);
  const day = Number(parts.find((p) => p.type === "day")?.value);
  return (month === 12 && day >= 15) || (month === 1 && day <= 6);
}

/** The season to show for a setting at a given time (null = base theme). */
export function resolveSeason(setting: string | null | undefined, now = new Date()): Season | null {
  if (setting === "christmas" || setting === "ramadan") return setting;
  if (setting === "auto") {
    if (isRamadan(now)) return "ramadan";
    if (isChristmas(now)) return "christmas";
  }
  return null;
}

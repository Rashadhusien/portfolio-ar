import { DOODLE_NAMES, type DoodleName } from "@/components/brand/doodle";

// Services are illustrated with the brand doodles. Rows saved before the
// redesign used Lucide icon keys; map them so nothing breaks before or
// after migration 0004 rewrites them.
const LEGACY_ICONS: Record<string, DoodleName> = {
  book: "open-book",
  sparkles: "sparkle",
  camera: "star",
  trending: "loop-arrow",
};

export const SERVICE_ICONS = DOODLE_NAMES;

export const SERVICE_ICON_LABELS: Record<DoodleName, string> = {
  "open-book": "كتاب مفتوح",
  sparkle: "لمعة",
  star: "نجمة",
  heart: "قلب",
  clover: "برسيم",
  swirl: "دوّامة",
  "loop-arrow": "سهم ملفوف",
};

export function resolveServiceIcon(value: string | null | undefined): DoodleName {
  if (value && (DOODLE_NAMES as readonly string[]).includes(value)) return value as DoodleName;
  return (value && LEGACY_ICONS[value]) || "open-book";
}

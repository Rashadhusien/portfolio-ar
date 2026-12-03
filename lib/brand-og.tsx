import { readFile } from "node:fs/promises";
import path from "node:path";

// Shared pieces for the generated brand images (apple-icon, Open Graph).
// Colours are the brand hex values: ImageResponse cannot read CSS variables.
export const BRAND = {
  coral: "#d9573f",
  coralDeep: "#b5402c",
  walnut: "#7a4a2b",
  paper: "#fbf4e8",
  chalk: "#ffffff",
  books: ["#f2b33d", "#4e6b40", "#fbf4e8", "#a3262a", "#f3cfc9", "#2b211c", "#6f8f5e", "#b5402c", "#fffdf8"],
};

/** The bow-on-a-book mark drawn in chalk, without its coral tile. */
export const BOW_MARK_CHALK = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M60 52c-10-14-34-26-40-14-6 13 18 24 40 14z"/><path d="M60 52c10-14 34-26 40-14 6 13-18 24-40 14z"/><path d="M57 55c-6 14-16 32-24 44M63 55c6 14 16 32 24 44"/><circle cx="60" cy="53" r="5" fill="#FFFFFF"/><path d="M24 104c12-4 24-4 36 2 12-6 24-6 36-2" stroke-width="4"/></g></svg>',
)}`;

/** Lalezar (Latin) for the wordmark. ImageResponse can't shape Arabic, so
 *  generated images use the English wordmark only. */
export function loadLalezar() {
  return readFile(
    path.join(process.cwd(), "node_modules/@fontsource/lalezar/files/lalezar-latin-400-normal.woff"),
  );
}

const svgUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

/** Seasonal art for generated images (same drawings as the site's scenes). */
export const SEASON_OG_ART = {
  christmas: svgUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><g fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M60 16L30 54h14L22 88h18L12 124h96L80 88h18L76 54h14z"/><path d="M52 124v16h16v-16"/></g><g stroke="#A3262A" stroke-width="2.5"><rect x="46" y="58" width="10" height="13" rx="1.5" fill="#FFFDF8"/><rect x="68" y="90" width="10" height="13" rx="1.5" fill="#FFFDF8"/><rect x="34" y="104" width="10" height="13" rx="1.5" fill="#F2B33D"/><rect x="80" y="108" width="10" height="13" rx="1.5" fill="#F3CFC9"/></g><path d="M60 2l3.6 7.4 8.1 1.1-5.9 5.6 1.5 8L60 20.3l-7.3 3.8 1.5-8-5.9-5.6 8.1-1.1z" fill="#F2B33D"/></svg>',
  ),
  ramadan: svgUri(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 120"><path d="M74 8C47 10 26 32 26 59s22 50 49 50c13 0 24-4 32-11-31 2-55-19-55-45 0-20 9-35 22-45z" fill="none" stroke="#F2B33D" stroke-width="4" stroke-linejoin="round"/><g fill="#F2B33D"><path d="M104 20l2.5 5.5 6 .8-4.4 4.1 1.1 5.9-5.2-2.9-5.2 2.9 1.1-5.9-4.4-4.1 6-.8z"/><path d="M124 52l1.8 3.9 4.2.6-3.1 2.9.8 4.2-3.7-2-3.7 2 .8-4.2-3.1-2.9 4.2-.6z"/></g></svg>',
  ),
} as const;

/**
 * The active season for generated images. Skipped during `next build` (no
 * database there; the image is regenerated hourly at runtime) and capped at
 * 3s so a slow database can never stall image generation.
 */
export async function getOgSeason() {
  if (process.env.NEXT_PHASE === "phase-production-build") return null;
  const lookup = (async () => {
    const [{ db }, { resolveSeason }] = await Promise.all([import("@/lib/db"), import("@/lib/seasons")]);
    const row = await db.query.siteSettings.findFirst({
      columns: { seasonTheme: true, christmasFrom: true, christmasTo: true },
    });
    return resolveSeason(row?.seasonTheme, new Date(), row ?? {});
  })();
  const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), 3000));
  try {
    return await Promise.race([lookup, timeout]);
  } catch {
    return null;
  }
}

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

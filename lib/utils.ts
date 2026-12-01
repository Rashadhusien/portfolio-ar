import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the brand names from tailwind.config.ts (colours,
// shadows, radii, font families) so conflicting brand classes resolve the
// same way as built-in ones. Keep in sync with tailwind.config.ts.
const BRAND_COLORS = [
  "paper", "paper-raised", "blush", "coral", "coral-deep", "bow", "mustard",
  "clover", "clover-deep", "walnut", "ink", "ink-muted", "line", "chalk",
]

const twMerge = extendTailwindMerge<"text-shadow">({
  extend: {
    theme: { colors: BRAND_COLORS },
    classGroups: {
      shadow: [{ shadow: ["brand-card", "sticker"] }],
      rounded: [{ rounded: ["tape", "card", "frame"] }],
      "font-family": [{ font: ["display", "hand", "typewriter", "grunge"] }],
      // Custom utility from globals.css. Its own group, otherwise its `text-`
      // prefix makes it look like a text colour and it removes `text-chalk`.
      "text-shadow": ["text-shadow-title"],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

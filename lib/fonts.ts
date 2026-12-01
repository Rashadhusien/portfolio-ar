import { Caveat, Lalezar, Rubik, Rubik_Dirt, Special_Elite } from "next/font/google";

// Books with Arwa brand faces, self-hosted by next/font (no request to
// Google at runtime, which also keeps the CSP strict).

/** Arabic + Latin display: headings, logo, prices. One weight only. */
export const brandDisplay = Lalezar({
  subsets: ["arabic", "latin"],
  weight: "400",
  variable: "--font-brand-display",
  display: "swap",
});

/** Body text and UI, Arabic + Latin. */
export const brandBody = Rubik({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-brand-body",
  display: "swap",
});

// Accent faces are Latin only and used in a few small places, so they are
// not preloaded: the browser fetches them only when a glyph needs them.

/** Handwritten English side-notes ("so loved", "5/5"). Never Arabic. */
export const brandHand = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-brand-hand",
  display: "swap",
  preload: false,
});

/** Typewriter stamps and dates, uppercase Latin. */
export const brandTypewriter = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand-type",
  display: "swap",
  preload: false,
});

/** English series titles (TBR, WRAP UP), uppercase. */
export const brandGrunge = Rubik_Dirt({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-brand-grunge",
  display: "swap",
  preload: false,
});

export const brandFontVariables = [
  brandDisplay.variable,
  brandBody.variable,
  brandHand.variable,
  brandTypewriter.variable,
  brandGrunge.variable,
].join(" ");

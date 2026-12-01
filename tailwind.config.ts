import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class"],
  // Only apply hover: styles on devices that can actually hover, so taps on
  // phones don't leave sticky hover states.
  future: { hoverOnlyWhenSupported: true },
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "serif"],
        // Brand accents: Latin only (never set Arabic in these).
        hand: ["var(--font-brand-hand)", "cursive"],
        typewriter: ["var(--font-brand-type)", "Courier New", "monospace"],
        grunge: ["var(--font-brand-grunge)", "var(--font-brand-display)", "sans-serif"],
      },
      colors: {
        // Books with Arwa brand palette (see the brand block in globals.css)
        paper: { DEFAULT: "rgb(var(--c-paper) / <alpha-value>)", raised: "rgb(var(--c-paper-raised) / <alpha-value>)" },
        blush: "rgb(var(--c-blush) / <alpha-value>)",
        coral: { DEFAULT: "rgb(var(--c-coral) / <alpha-value>)", deep: "rgb(var(--c-coral-deep) / <alpha-value>)" },
        bow: "rgb(var(--c-bow) / <alpha-value>)",
        mustard: "rgb(var(--c-mustard) / <alpha-value>)",
        clover: { DEFAULT: "rgb(var(--c-clover) / <alpha-value>)", deep: "rgb(var(--c-clover-deep) / <alpha-value>)" },
        walnut: "rgb(var(--c-walnut) / <alpha-value>)",
        ink: { DEFAULT: "rgb(var(--c-ink) / <alpha-value>)", muted: "rgb(var(--c-ink-muted) / <alpha-value>)" },
        line: "rgb(var(--c-line) / <alpha-value>)",
        chalk: "rgb(var(--c-chalk) / <alpha-value>)",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        chart: {
          "1": "hsl(var(--chart-1))",
          "2": "hsl(var(--chart-2))",
          "3": "hsl(var(--chart-3))",
          "4": "hsl(var(--chart-4))",
          "5": "hsl(var(--chart-5))",
        },
        night: {
          DEFAULT: "hsl(var(--night))",
          surface: "hsl(var(--night-surface))",
          ink: "hsl(var(--night-ink))",
          muted: "hsl(var(--night-muted))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        tape: "4px", // washi tape, label boxes
        card: "14px", // cards, book covers
        frame: "28px", // story frames, big stickers, app icon
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      boxShadow: {
        "brand-card": "var(--shadow-brand-card)",
        sticker: "var(--shadow-brand-sticker)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
};
export default config;

import { brandFontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";

/**
 * Public site shell. `.brand` (app/globals.css) switches the colour tokens
 * and fonts to the Books with Arwa identity for everything inside, without
 * touching the admin panel.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <div className={cn("brand min-h-screen", brandFontVariables)}>{children}</div>;
}

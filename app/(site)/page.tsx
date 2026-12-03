import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { getSiteSettings } from "@/lib/data-server";
import { resolveSeason } from "@/lib/seasons";
import { isSafeImageSrc } from "@/lib/validation/url";

// Statically generated. Admin Server Actions call revalidatePath("/") after
// every change, so edits show up immediately; the hourly revalidation is only
// a safety net for changes made directly in the database.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  // The share image comes from app/opengraph-image.tsx (brand wordmark).
  const settings = await getSiteSettings();
  // A custom favicon from the settings wins; otherwise a season swaps the
  // bow tile for its own (tree on clover / crescent on ink).
  const season = resolveSeason(settings.seasonTheme, new Date(), settings);
  const favicon =
    settings.faviconUrl && isSafeImageSrc(settings.faviconUrl)
      ? settings.faviconUrl
      : season
        ? `/brand/icon-${season}.svg`
        : null;

  return {
    title: { absolute: settings.metaTitle },
    description: settings.metaDescription,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title: settings.metaTitle,
      description: settings.metaDescription,
      siteName: settings.brandName,
      locale: settings.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.metaTitle,
      description: settings.metaDescription,
    },
    ...(favicon && { icons: { icon: favicon, apple: favicon } }),
  };
}

export default function Page() {
  return <HomePage />;
}

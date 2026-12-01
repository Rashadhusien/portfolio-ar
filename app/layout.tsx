import React from "react";
import type { Metadata, Viewport } from "next";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";
import { TooltipProvider } from "@/components/ui/tooltip";
import { brandFontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";

// Defaults for every route; the homepage overrides them from the
// site settings stored in the database (see generateMetadata in app/(site)/page.tsx).
export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Books With Arwa | مراجعات كتب وصناعة محتوى ثقافي",
    template: "%s | Books With Arwa",
  },
  description:
    "منصة متخصصة في مراجعات الكتب والتسويق الثقافي على وسائل التواصل الاجتماعي",
  openGraph: {
    type: "website",
    locale: "ar_EG",
    siteName: "Books With Arwa",
  },
};

export const viewport: Viewport = {
  themeColor: "#fbf4e8" // brand paper,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={brandFontVariables}
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS as available before first paint so the hero intro can
            start from its hidden state without a flash (see globals.css). */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      {/* The whole app (site, admin, login) wears the brand. It sits on <body>
          so portalled UI (dialogs, menus, toasts) inherits it too. */}
      <body className={cn("brand min-h-screen")}>
        <SessionProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-center" richColors dir="rtl" />
        </SessionProvider>
      </body>
    </html>
  );
}

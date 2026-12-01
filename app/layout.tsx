import React from "react";
import type { Metadata, Viewport } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";

import "./globals.css";
import { getSiteUrl } from "@/lib/site-url";
import { TooltipProvider } from "@/components/ui/tooltip";

// Admin panel text. The public site sets its own brand fonts in
// app/(site)/layout.tsx.
const sansFont = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-sans",
  display: "swap",
});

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
      className={sansFont.variable}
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
      <body>
        <SessionProvider>
          <TooltipProvider>{children}</TooltipProvider>
          <Toaster position="top-center" richColors dir="rtl" />
        </SessionProvider>
      </body>
    </html>
  );
}

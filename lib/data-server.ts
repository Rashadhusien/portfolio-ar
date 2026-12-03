import { cache } from "react";
import { db } from "@/lib/db";
import {
  books,
  aboutFeatures, aboutStats, services, previousWorks, pricingPackages,
  pricingFeatures, socialLinks,
} from "@/lib/schema";
import { eq, asc, desc, sql } from "drizzle-orm";
import { HOMEPAGE_BOOKS_LIMIT } from "@/lib/books";

const fallbackSiteSettings = {
  brandName: "Books With Arwa",
  metaTitle: "Books With Arwa | مراجعات كتب وصناعة محتوى ثقافي",
  metaDescription: "منصة متخصصة في مراجعات الكتب والتسويق الثقافي على وسائل التواصل الاجتماعي",
  ogLocale: "ar_EG",
  faviconUrl: null as string | null,
  logoUrl: null as string | null,
  servicesTitle: "الخدمات",
  portfolioTitle: "أعمالي السابقة",
  pricingTitle: "الأسعار",
  pricingNote: "الأسعار قابلة للتفاوض حسب طبيعة التعاون والمتطلبات الخاصة",
  booksTitle: "قرأت مؤخرًا",
  seasonTheme: "none",
  christmasFrom: "12-15",
  christmasTo: "01-06",
};

const isBuildPhase = process.env.NEXT_PHASE === "phase-production-build";

/**
 * Runs a public read. The homepage is statically generated (ISR), so:
 * - at build time a DB failure falls back to the bundled content, which keeps
 *   builds without a database (CI) working;
 * - at runtime the error is logged and rethrown, so Next keeps serving the
 *   last good page instead of caching an empty one.
 */
async function load<T>(name: string, query: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await query();
  } catch (e) {
    if (isBuildPhase) {
      console.warn(`[data] ${name}: database unavailable at build time, using fallback`);
      return fallback;
    }
    console.error(`[data] ${name} failed:`, e);
    throw e;
  }
}

// cache(): shared between generateMetadata and the page within one render.
export const getSiteSettings = cache(async () => {
  const settings = await load("getSiteSettings", () => db.query.siteSettings.findFirst(), undefined);
  return settings ?? fallbackSiteSettings;
});

export const getHeroContent = cache(() =>
  load("getHeroContent", () => db.query.heroContent.findFirst(), undefined),
);

export function getAboutContent() {
  return load(
    "getAboutContent",
    async () => {
      const [content, features, stats] = await Promise.all([
        db.query.aboutContent.findFirst(),
        db.query.aboutFeatures.findMany({
          orderBy: [asc(aboutFeatures.displayOrder), asc(aboutFeatures.createdAt)],
        }),
        db.query.aboutStats.findMany({
          where: eq(aboutStats.isVisible, true),
          orderBy: [asc(aboutStats.displayOrder), asc(aboutStats.createdAt)],
        }),
      ]);
      return { content, features, stats };
    },
    { content: undefined, features: [], stats: [] },
  );
}

export function getServices() {
  return load(
    "getServices",
    () =>
      db.query.services.findMany({
        where: eq(services.isVisible, true),
        orderBy: [asc(services.displayOrder), asc(services.createdAt)],
      }),
    [],
  );
}

export function getPreviousWorks() {
  return load(
    "getPreviousWorks",
    () =>
      db.query.previousWorks.findMany({
        where: eq(previousWorks.isVisible, true),
        orderBy: [asc(previousWorks.displayOrder), asc(previousWorks.createdAt)],
      }),
    [],
  );
}

export function getPricingPackages() {
  return load(
    "getPricingPackages",
    () =>
      db.query.pricingPackages.findMany({
        where: eq(pricingPackages.isVisible, true),
        orderBy: [asc(pricingPackages.displayOrder), asc(pricingPackages.createdAt)],
        with: {
          features: {
            orderBy: [asc(pricingFeatures.displayOrder), asc(pricingFeatures.createdAt)],
          },
        },
      }),
    [],
  );
}

export function getContactInfo() {
  return load("getContactInfo", () => db.query.contactInfo.findFirst(), undefined);
}

export function getSocialLinks() {
  return load(
    "getSocialLinks",
    () =>
      db.query.socialLinks.findMany({
        where: eq(socialLinks.isVisible, true),
        orderBy: [asc(socialLinks.displayOrder), asc(socialLinks.createdAt)],
      }),
    [],
  );
}

/** Visible "recently read" books: manual order first, then newest read. */
export function getBooks() {
  return load(
    "getBooks",
    () =>
      db.query.books.findMany({
        where: eq(books.isVisible, true),
        // NULLS LAST: books without a read date go after dated ones.
        orderBy: [asc(books.displayOrder), sql`${books.readAt} DESC NULLS LAST`, desc(books.createdAt)],
        limit: HOMEPAGE_BOOKS_LIMIT,
      }),
    [],
  );
}

import {
  check,
  date,
  real,
  pgTable,
  text,
  timestamp,
  uuid,
  integer,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";

// Enums
export const popularPackageEnum = pgEnum("popular_package", ["true", "false"]);

// Singleton tables (should only have one record)
export const siteSettings = pgTable("site_settings", {
  id: uuid("id").primaryKey().defaultRandom(),
  brandName: text("brand_name").notNull(),
  metaTitle: text("meta_title").notNull(),
  metaDescription: text("meta_description").notNull(),
  ogLocale: text("og_locale").notNull().default("ar_EG"),
  faviconUrl: text("favicon_url"),
  logoUrl: text("logo_url"),
  // Public section headings and the note under the pricing table.
  servicesTitle: text("services_title").notNull().default("الخدمات"),
  portfolioTitle: text("portfolio_title").notNull().default("أعمالي السابقة"),
  pricingTitle: text("pricing_title").notNull().default("الأسعار"),
  pricingNote: text("pricing_note")
    .notNull()
    .default("الأسعار قابلة للتفاوض حسب طبيعة التعاون والمتطلبات الخاصة"),
  booksTitle: text("books_title").notNull().default("قرأت مؤخرًا"),
  /** none | auto | christmas | ramadan (lib/seasons.ts). */
  seasonTheme: text("season_theme").notNull().default("none"),
  /** Christmas window for "auto", as MM-DD (wraps over New Year). */
  christmasFrom: text("christmas_from").notNull().default("12-15"),
  christmasTo: text("christmas_to").notNull().default("01-06"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const heroContent = pgTable("hero_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  profileImageUrl: text("profile_image_url").notNull(),
  profileImageAlt: text("profile_image_alt").notNull(),
  title: text("title").notNull(),
  subtitle: text("subtitle").notNull(),
  ctaButtonText1: text("cta_button_text_1").notNull(),
  ctaButtonLink1: text("cta_button_link_1").notNull(),
  ctaButtonVariant1: text("cta_button_variant_1").notNull(),
  ctaButtonText2: text("cta_button_text_2").notNull(),
  ctaButtonLink2: text("cta_button_link_2").notNull(),
  ctaButtonVariant2: text("cta_button_variant_2").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aboutContent = pgTable("about_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const contactInfo = pgTable("contact_info", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull(),
  whatsappNumber: text("whatsapp_number").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Multiple record tables
export const aboutFeatures = pgTable("about_features", {
  id: uuid("id").primaryKey().defaultRandom(),
  feature: text("feature").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const aboutStats = pgTable("about_stats", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  followers: text("followers").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const previousWorks = pgTable("previous_works", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  videoUrl: text("video_url").notNull(),
  videoAlt: text("video_alt").notNull(),
  externalSourceUrl: text("external_source_url").notNull(),
  platform: text("platform").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const pricingPackages = pgTable("pricing_packages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  isPopular: boolean("is_popular").notNull().default(false),
  displayOrder: integer("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const pricingFeatures = pgTable("pricing_features", {
  id: uuid("id").primaryKey().defaultRandom(),
  packageId: uuid("package_id")
    .notNull()
    .references(() => pricingPackages.id, { onDelete: "cascade" }),
  feature: text("feature").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const socialLinks = pgTable("social_links", {
  id: uuid("id").primaryKey().defaultRandom(),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  iconUrl: text("icon_url").notNull(),
  isVisible: boolean("is_visible").notNull().default(true),
  displayOrder: integer("display_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// "Recently read" books shown as BookCards (lib/books.ts for the vocabulary).
export const books = pgTable(
  "books",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    author: text("author").notNull(),
    coverUrl: text("cover_url"),
    coverTone: text("cover_tone").notNull().default("coral"),
    /** Out of 5, half steps (4.5). */
    rating: real("rating").notNull(),
    genres: text("genres").array().notNull().default(sql`'{}'::text[]`),
    /** One Egyptian-Arabic sentence. */
    verdict: text("verdict").notNull(),
    pages: integer("pages"),
    reviewUrl: text("review_url"),
    readAt: date("read_at", { mode: "string" }),
    displayOrder: integer("display_order").notNull().default(0),
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [
    check("books_rating_range", sql`${t.rating} >= 0 AND ${t.rating} <= 5`),
    check("books_pages_positive", sql`${t.pages} IS NULL OR ${t.pages} > 0`),
  ],
);

// Keep existing admins table
export const admins = pgTable("admins", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Failed admin login attempts, keyed by "email:<addr>" or "ip:<addr>".
// Used by lib/login-rate-limit.ts to throttle brute-force attempts.
export const loginAttempts = pgTable("login_attempts", {
  key: text("key").primaryKey(),
  failures: integer("failures").notNull().default(0),
  windowStart: timestamp("window_start").defaultNow().notNull(),
  lockedUntil: timestamp("locked_until"),
});

// Relations
export const pricingPackagesRelations = relations(pricingPackages, ({ many }) => ({
  features: many(pricingFeatures),
}));

export const pricingFeaturesRelations = relations(pricingFeatures, ({ one }) => ({
  package: one(pricingPackages, {
    fields: [pricingFeatures.packageId],
    references: [pricingPackages.id],
  }),
}));

// Type exports
export type Admin = typeof admins.$inferSelect;
export type NewAdmin = typeof admins.$inferInsert;
export type SiteSettings = typeof siteSettings.$inferSelect;
export type NewSiteSettings = typeof siteSettings.$inferInsert;
export type HeroContent = typeof heroContent.$inferSelect;
export type NewHeroContent = typeof heroContent.$inferInsert;
export type AboutContent = typeof aboutContent.$inferSelect;
export type NewAboutContent = typeof aboutContent.$inferInsert;
export type ContactInfo = typeof contactInfo.$inferSelect;
export type NewContactInfo = typeof contactInfo.$inferInsert;
export type AboutFeature = typeof aboutFeatures.$inferSelect;
export type NewAboutFeature = typeof aboutFeatures.$inferInsert;
export type AboutStat = typeof aboutStats.$inferSelect;
export type NewAboutStat = typeof aboutStats.$inferInsert;
export type Service = typeof services.$inferSelect;
export type NewService = typeof services.$inferInsert;
export type PreviousWork = typeof previousWorks.$inferSelect;
export type NewPreviousWork = typeof previousWorks.$inferInsert;
export type PricingPackage = typeof pricingPackages.$inferSelect;
export type NewPricingPackage = typeof pricingPackages.$inferInsert;
export type PricingPackageWithFeatures = PricingPackage & { features: PricingFeature[] };
export type PricingFeature = typeof pricingFeatures.$inferSelect;
export type NewPricingFeature = typeof pricingFeatures.$inferInsert;
export type Book = typeof books.$inferSelect;
export type NewBook = typeof books.$inferInsert;
export type SocialLink = typeof socialLinks.$inferSelect;
export type NewSocialLink = typeof socialLinks.$inferInsert;

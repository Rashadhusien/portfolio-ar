CREATE TABLE IF NOT EXISTS "books" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"author" text NOT NULL,
	"cover_url" text,
	"cover_tone" text DEFAULT 'coral' NOT NULL,
	"rating" real NOT NULL,
	"genres" text[] DEFAULT '{}'::text[] NOT NULL,
	"verdict" text NOT NULL,
	"pages" integer,
	"review_url" text,
	"read_at" date,
	"display_order" integer DEFAULT 0 NOT NULL,
	"is_visible" boolean DEFAULT true NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "books_rating_range" CHECK ("books"."rating" >= 0 AND "books"."rating" <= 5),
	CONSTRAINT "books_pages_positive" CHECK ("books"."pages" IS NULL OR "books"."pages" > 0)
);
--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "books_title" text DEFAULT 'قرأت مؤخرًا' NOT NULL;
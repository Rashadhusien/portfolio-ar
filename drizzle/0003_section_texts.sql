ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "services_title" text DEFAULT 'الخدمات' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "portfolio_title" text DEFAULT 'أعمالي السابقة' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "pricing_title" text DEFAULT 'الأسعار' NOT NULL;--> statement-breakpoint
ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "pricing_note" text DEFAULT 'الأسعار قابلة للتفاوض حسب طبيعة التعاون والمتطلبات الخاصة' NOT NULL;
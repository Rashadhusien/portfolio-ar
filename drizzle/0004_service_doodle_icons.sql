-- Services are now illustrated with the brand doodles instead of Lucide
-- icons (lib/service-icons.ts). Rewrite the legacy keys; safe to run twice.
UPDATE "services" SET "icon" = CASE "icon"
  WHEN 'book' THEN 'open-book'
  WHEN 'sparkles' THEN 'sparkle'
  WHEN 'camera' THEN 'star'
  WHEN 'trending' THEN 'loop-arrow'
  ELSE "icon"
END
WHERE "icon" IN ('book', 'sparkles', 'camera', 'trending');

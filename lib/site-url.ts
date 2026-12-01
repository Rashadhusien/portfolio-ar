/**
 * Absolute origin of the public site, used for metadataBase, canonical URLs,
 * the sitemap and robots.txt. Set NEXT_PUBLIC_BASE_URL in production; on
 * Vercel the production domain is used as a fallback.
 */
export function getSiteUrl(): URL {
  const candidates = [
    process.env.NEXT_PUBLIC_BASE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`,
  ];
  for (const value of candidates) {
    if (!value) continue;
    try {
      return new URL(value);
    } catch {
      console.warn(`[site-url] ignoring invalid URL: ${value}`);
    }
  }
  return new URL("http://localhost:3000");
}

import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Same precedence as Next.js: .env.local overrides .env.
config({ path: ".env.local", quiet: true });
config({ quiet: true });

const dbUrl = process.env.DATABASE_URL?.trim().replace(/^['"]|['"]$/g, "");
if (!dbUrl) {
  throw new Error("DATABASE_URL is not set (add it to .env.local)");
}

export default defineConfig({
  schema: "./lib/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: dbUrl,
  },
});

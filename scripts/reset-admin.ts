/**
 * Resets the admin account's email and password.
 *
 * Usage: put the new values in .env.local, then run `npm run db:reset-admin`.
 *   ADMIN_EMAIL=you@example.com
 *   ADMIN_PASSWORD=<at least 10 characters>
 * Clear ADMIN_PASSWORD from .env.local afterwards.
 *
 * Updates the single existing admin (or creates one if none exists), revokes
 * all existing sessions (updatedAt is bumped, see auth.ts) and clears any
 * login lockouts.
 */
import { config } from "dotenv";
config({ path: ".env.local", quiet: true });
config({ quiet: true });

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Set a valid ADMIN_EMAIL in .env.local");
  }
  if (password.length < 10) {
    throw new Error("Set ADMIN_PASSWORD (at least 10 characters) in .env.local");
  }

  // Imported after dotenv so lib/db sees DATABASE_URL.
  const [{ db }, { admins, loginAttempts }, { eq, like }, bcrypt] = await Promise.all([
    import("@/lib/db"),
    import("@/lib/schema"),
    import("drizzle-orm"),
    import("bcryptjs"),
  ]);

  const hash = await bcrypt.hash(password, 12);
  const existing = await db.select({ id: admins.id }).from(admins);

  if (existing.length > 1) {
    throw new Error(`Found ${existing.length} admins; this script expects one. Nothing changed.`);
  }

  if (existing.length === 1) {
    await db
      .update(admins)
      .set({ email, password: hash, updatedAt: new Date() })
      .where(eq(admins.id, existing[0].id));
    console.log(`Admin updated. Log in with: ${email}`);
  } else {
    await db.insert(admins).values({ name: "Admin", email, password: hash });
    console.log(`Admin created. Log in with: ${email}`);
  }

  await db.delete(loginAttempts).where(like(loginAttempts.key, "email:%"));
  console.log("Existing sessions revoked and login lockouts cleared.");
  console.log("Now remove ADMIN_PASSWORD from .env.local.");
}

main().then(
  () => process.exit(0),
  (e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  },
);

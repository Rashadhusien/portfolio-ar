import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { db } from "@/lib/db";
import { admins } from "@/lib/schema";
import { eq, sql } from "drizzle-orm";
import bcrypt from "bcryptjs";
import {
  clearFailures,
  isLocked,
  rateLimitKeys,
  recordFailure,
} from "@/lib/login-rate-limit";

class RateLimitedError extends CredentialsSignin {
  code = "rate_limited";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials, request) {
        if (
          typeof credentials?.email !== "string" ||
          typeof credentials?.password !== "string" ||
          !credentials.email ||
          !credentials.password
        ) {
          return null;
        }

        const email = credentials.email.trim().toLowerCase();
        const { emailKey, ipKey } = rateLimitKeys(email, request);

        if (await isLocked([emailKey, ipKey])) {
          throw new RateLimitedError();
        }

        const admin = await db.query.admins.findFirst({
          where: sql`lower(${admins.email}) = ${email}`,
        });

        const isValid =
          !!admin && (await bcrypt.compare(credentials.password, admin.password));

        if (!admin || !isValid) {
          await recordFailure(emailKey, ipKey);
          return null;
        }

        await clearFailures(emailKey);

        return {
          id: admin.id,
          name: admin.name,
          email: admin.email,
          role: "admin",
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, // 7 days (Auth.js default is 30)
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.authTime = Date.now();
        return token;
      }

      // Revoke sessions issued before the admin's credentials last changed.
      // admins.updatedAt is only written by changePassword, so it doubles as
      // "credentials changed at". Tokens from before this check existed have
      // no authTime and are revoked once. Fails closed if the DB is down.
      if (!token.sub || typeof token.authTime !== "number") return null;
      try {
        const admin = await db.query.admins.findFirst({
          where: eq(admins.id, token.sub),
          columns: { updatedAt: true },
        });
        if (!admin || admin.updatedAt.getTime() > token.authTime) return null;
      } catch (e) {
        console.error("[auth] session check failed:", e);
        return null;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub!;
        session.user.role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/admin/login",
  },
});

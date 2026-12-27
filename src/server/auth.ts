import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { MIN_PASSWORD_LENGTH } from "@/lib/validation";
import { db } from "@/server/db";

export const auth = betterAuth({
  database: prismaAdapter(db, { provider: "postgresql" }),
  emailAndPassword: { enabled: true, minPasswordLength: MIN_PASSWORD_LENGTH },
  user: {
    additionalFields: {
      // `input: false` stops anyone from choosing their own role at sign-up.
      role: { type: ["ADMIN", "MEMBER"], required: false, defaultValue: "MEMBER", input: false },
    },
  },
  plugins: [nextCookies()],
});

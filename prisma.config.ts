import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations", seed: "tsx prisma/seed.ts" },
  // Empty is fine for `prisma generate`, which does not connect to a database.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});

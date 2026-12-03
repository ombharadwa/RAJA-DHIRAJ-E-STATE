import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // Read directly rather than via `env()`: that helper throws when the
    // variable is missing, which would break `prisma generate` during a build
    // where no database is reachable. Commands that actually connect still
    // fail loudly on an empty URL.
    url: process.env.DATABASE_URL ?? "",
  },
});

import "dotenv/config";
import { defineConfig } from "@playwright/test";

const baseURL = process.env.BETTER_AUTH_URL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: "npm run start",
    url: `${baseURL}/login`,
    reuseExistingServer: !process.env.CI,
  },
});

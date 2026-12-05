import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: "http://127.0.0.1:3030" },
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://127.0.0.1:3030",
    timeout: 60_000,
    gracefulShutdown: { signal: "SIGTERM", timeout: 2_000 },
  },
});

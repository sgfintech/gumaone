// Runs the repo's Playwright suite against the container's pre-installed Chromium.
// The repo pins @playwright/test 1.66 (wants chromium build 1259), but the container ships
// build 1243 and cdn.playwright.dev is blocked, so `playwright install` cannot fix it.
// Usage (from repo root): npx playwright test -c .claude/skills/run-gumaone/playwright.container.config.ts --trace off
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "@playwright/test";
import base from "../../../playwright.config";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const executablePath = process.env.CHROMIUM_PATH || "/opt/pw-browsers/chromium";

export default defineConfig({
  ...base,
  testDir: path.join(root, "tests/homepage"),
  snapshotPathTemplate: path.join(root, "tests/homepage/__screenshots__/{projectName}/{arg}{ext}"),
  reporter: [["list"]],
  // Video and trace need ffmpeg-1013, which is also missing; turn both off.
  use: { ...base.use, video: "off", trace: "off" },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium", viewport: { width: 1440, height: 900 }, launchOptions: { executablePath } },
    },
  ],
  webServer: { ...(base.webServer as object), cwd: root } as never,
});

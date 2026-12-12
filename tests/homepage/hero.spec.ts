import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.describe("Homepage hero", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test("renders the original merchant hero with Guma Commerce positioning", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.hero).toBeVisible();
    await expect(home.hero.getByRole("heading", { level: 1 })).toHaveText("From chat to customer doorstep.");
    await expect(home.hero).toContainText("Guma OS is the engine behind every order.");
    await expect(home.hero).toContainText("Guma OS is the engine. Guma Commerce is the conversation module inside it.");
    await expect(home.primaryCta).toBeVisible();
    await expect(home.primaryCta).toHaveText(/Start Free with Guma OS/);
    await expect(home.primaryCta).toHaveAttribute("href", "/signup?entry=guma-os");
    await expect(home.secondaryCta).toBeVisible();
    await expect(home.secondaryCta).toHaveAttribute("href", "#loop");
    await expect(home.engine).toBeVisible();
  });

  test("does not shift the hero layout after load", async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.hero).toBeVisible();

    const layoutShift = await page.evaluate(() => {
      const entries = performance.getEntriesByType("layout-shift") as Array<PerformanceEntry & { value?: number }>;
      return entries.reduce((total, entry) => total + (entry.value ?? 0), 0);
    });
    expect(layoutShift).toBeLessThan(0.1);
  });
});

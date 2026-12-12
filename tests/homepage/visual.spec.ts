import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.use({ reducedMotion: "reduce" });

test.describe("Homepage visual regression", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    const pause = page.getByRole("button", { name: "Pause the automation engine" });
    if (await pause.count()) await pause.click();
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
  });

  test("homepage desktop", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    const home = new HomePage(page);
    await home.goto();
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveScreenshot("homepage-desktop.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
      mask: [
        home.engine,
        page.getByRole("heading", { name: "The busywork happens before you open the app." }).locator("xpath=ancestor::section"),
      ],
    });
  });

  test("homepage tablet", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    const home = new HomePage(page);
    await home.goto();
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveScreenshot("homepage-tablet.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
      mask: [
        home.engine,
        page.getByRole("heading", { name: "The busywork happens before you open the app." }).locator("xpath=ancestor::section"),
      ],
    });
  });

  test("homepage mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const home = new HomePage(page);
    await home.goto();
    await page.evaluate(() => document.fonts.ready);

    await expect(page).toHaveScreenshot("homepage-mobile.png", {
      fullPage: true,
      maxDiffPixelRatio: 0.02,
      mask: [
        home.engine,
        page.getByRole("heading", { name: "The busywork happens before you open the app." }).locator("xpath=ancestor::section"),
      ],
    });
  });
});

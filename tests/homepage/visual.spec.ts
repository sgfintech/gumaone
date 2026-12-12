import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.use({ reducedMotion: "reduce" });

test.describe("Homepage visual regression", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.playToggle.waitFor();
    await expect(home.playToggle).toHaveAttribute("aria-label", "Play slideshow");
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
    });
  });

  for (const slide of [1, 2, 3, 4]) {
    test(`hero slide ${slide}`, async ({ page }) => {
      const home = new HomePage(page);
      await home.goToSlide(slide);
      await page.waitForTimeout(300);

      await expect(home.hero).toHaveScreenshot(`Hero-slide-${slide}.png`, {
        maxDiffPixelRatio: 0.02,
      });
    });
  }
});

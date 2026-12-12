import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

const TABS = ["01. The Pain", "02. The Moment", "03. The Flow", "04. The Outcome"];

test.describe("Homepage narrative hero", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.gotoHero();
  });

  test("defaults to slide 3, The Flow", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.hero).toBeVisible();
    await expect(page.locator('[data-testid^="hero-slide-"]')).toHaveCount(4);
    await expect(page.locator('[data-testid^="hero-tab-"]')).toHaveCount(4);
    await home.expectSlide(3);
    await expect(home.activeHeadline).toHaveText("From chat to customer doorstep.");
    await expect(home.activeSlide).toContainText("Orders, payments, delivery, and customer records flow through one system.");
    await expect(home.primaryCta).toHaveText(/Start Free with Guma Commerce/);
    await expect(home.primaryCta).toHaveAttribute("href", "/signup?entry=guma-commerce");
    await expect(home.secondaryCta).toHaveText(/See the Flow/);
    await expect(home.secondaryCta).toHaveAttribute("href", "#modules");

    for (const tab of TABS) {
      await expect(page.getByRole("button", { name: tab, exact: true })).toBeVisible();
    }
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

  test("auto-advances every 7 seconds and loops 3 → 4 → 1 → 2 → 3", async ({ page }) => {
    test.setTimeout(65_000);
    const home = new HomePage(page);
    await home.expectSlide(3);

    for (const next of [4, 1, 2, 3]) {
      await page.waitForTimeout(7_300);
      await home.expectSlide(next);
    }
  });

  test("every pill selects its slide and pauses autoplay", async ({ page }) => {
    const home = new HomePage(page);

    for (const number of [1, 2, 3, 4]) {
      await home.goToSlide(number);
      await expect(page.getByTestId(`hero-tab-${number}`)).toHaveAttribute("aria-current", "true");
      await expect(home.playToggle).toHaveAttribute("aria-label", "Resume autoplay");
    }
  });

  test("previous and next arrows loop through the four stories", async ({ page }) => {
    const home = new HomePage(page);
    await home.expectSlide(3);

    await page.getByTestId("hero-next").click();
    await home.expectSlide(4);
    await page.getByTestId("hero-next").click();
    await home.expectSlide(1);
    await page.getByTestId("hero-prev").click();
    await home.expectSlide(4);
    await page.getByTestId("hero-prev").click();
    await home.expectSlide(3);
  });

  test("keyboard arrows move between stories", async ({ page }) => {
    const home = new HomePage(page);
    await home.expectSlide(3);

    await home.carousel.focus();
    await page.keyboard.press("ArrowRight");
    await home.expectSlide(4);
    await page.keyboard.press("ArrowLeft");
    await home.expectSlide(3);
  });

  test("hovering pauses autoplay and leaving resumes it", async ({ page }) => {
    test.setTimeout(60_000);
    const home = new HomePage(page);
    await home.expectSlide(3);

    await home.hero.hover();
    await page.waitForTimeout(7_300);
    await home.expectSlide(3);

    await page.mouse.move(0, 0);
    await page.waitForTimeout(7_300);
    await home.expectSlide(4);
  });
});

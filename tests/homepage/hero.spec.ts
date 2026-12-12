import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.describe("Homepage hero", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.gotoHero();
  });

  test("renders four slides with slide 3 as the default", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.hero).toBeVisible();
    await expect(page.locator('[data-testid^="hero-slide-"]')).toHaveCount(4);
    await expect(home.activeSlide).toHaveAttribute("data-slide-index", "3");
    await expect(home.activeHeadline).toContainText("From chat to customer doorstep.");
    await expect(home.primaryCta).toBeVisible();
    await expect(home.secondaryCta).toBeVisible();
  });

  test("does not shift the hero layout after loading", async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.hero).toBeVisible();

    const layoutShift = await page.evaluate(() => {
      const entries = performance.getEntriesByType("layout-shift") as Array<PerformanceEntry & { value?: number }>;
      return entries.reduce((total, entry) => total + (entry.value ?? 0), 0);
    });

    expect(layoutShift).toBeLessThan(0.1);
  });

  test("auto-rotates every 8 seconds and loops 3 → 4 → 1 → 2 → 3", async ({ page }) => {
    test.setTimeout(70_000);
    const home = new HomePage(page);

    await home.expectSlide(3);

    for (const next of [4, 1, 2, 3]) {
      await page.waitForTimeout(8_300);
      await home.expectSlide(next);
    }
  });

  test("dots navigate to every slide and update the active state", async ({ page }) => {
    const home = new HomePage(page);

    for (const number of [1, 2, 3, 4]) {
      await home.goToSlide(number);
      await expect(page.getByTestId(`hero-dot-${number}`)).toHaveAttribute("aria-current", "true");
    }
  });

  test("arrows move next and previous and loop", async ({ page }) => {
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

  test("keyboard arrows, tab order and visible focus work", async ({ page }) => {
    const home = new HomePage(page);

    await home.pauseAutoplay();
    await home.expectSlide(3);

    await home.carousel.focus();
    await page.keyboard.press("ArrowRight");
    await home.expectSlide(4);

    await page.keyboard.press("ArrowLeft");
    await home.expectSlide(3);

    await home.carousel.focus();
    await page.keyboard.press("Tab");
    await expect(home.primaryCta).toBeFocused();

    const primaryFocusVisible = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return false;
      const style = getComputedStyle(el);
      return style.outlineStyle !== "none" || style.boxShadow !== "none";
    });
    expect(primaryFocusVisible).toBe(true);

    await page.keyboard.press("Tab");
    await expect(home.secondaryCta).toBeFocused();

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(page.getByTestId("hero-dot-3")).toBeFocused();

    const dotFocusVisible = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el) return false;
      const style = getComputedStyle(el);
      return style.outlineStyle !== "none" || style.boxShadow !== "none";
    });
    expect(dotFocusVisible).toBe(true);
  });

  test("supports pointer drag on the visual", async ({ page }) => {
    const home = new HomePage(page);
    await home.pauseAutoplay();
    await home.expectSlide(3);

    const stage = home.activeSlide.getByTestId("hero-stage");
    const box = await stage.boundingBox();
    expect(box).not.toBeNull();
    const y = box!.y + box!.height / 2;

    await page.mouse.move(box!.x + box!.width * 0.8, y);
    await page.mouse.down();
    await page.mouse.move(box!.x + box!.width * 0.2, y, { steps: 8 });
    await page.mouse.up();
    await home.expectSlide(4);

    const nextStage = home.activeSlide.getByTestId("hero-stage");
    const nextBox = await nextStage.boundingBox();
    expect(nextBox).not.toBeNull();
    await page.mouse.move(nextBox!.x + nextBox!.width * 0.2, y);
    await page.mouse.down();
    await page.mouse.move(nextBox!.x + nextBox!.width * 0.8, y, { steps: 8 });
    await page.mouse.up();
    await home.expectSlide(3);
  });

  test("hovering pauses autoplay and leaving resumes it", async ({ page }) => {
    test.setTimeout(70_000);
    const home = new HomePage(page);

    await home.expectSlide(3);
    await home.hero.hover();
    await page.waitForTimeout(8_300);
    await home.expectSlide(3);

    await page.mouse.move(0, 0);
    await page.waitForTimeout(8_300);
    await home.expectSlide(4);
  });
});

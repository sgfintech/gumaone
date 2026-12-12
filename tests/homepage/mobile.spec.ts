import { devices } from "@playwright/test";
import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
  userAgent: devices["iPhone 13"].userAgent,
});

test.describe("Homepage mobile", () => {
  test("has no horizontal overflow at 320, 375, 768, 1024, 1280 and 1440", async ({ page }) => {
    const home = new HomePage(page);

    for (const width of [320, 375, 768, 1024, 1280, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await home.goto();

      const metrics = await page.evaluate(() => {
        const root = document.documentElement;
        const body = document.body;
        const main = document.querySelector("main") as HTMLElement | null;
        return {
          viewport: window.innerWidth,
          rootScrollWidth: root.scrollWidth,
          bodyScrollWidth: body.scrollWidth,
          mainScrollWidth: main?.scrollWidth ?? 0,
        };
      });

      expect(metrics.rootScrollWidth, `root overflow at ${width}px`).toBeLessThanOrEqual(metrics.viewport + 1);
      expect(metrics.bodyScrollWidth, `body overflow at ${width}px`).toBeLessThanOrEqual(metrics.viewport + 1);
    }
  });

  test("has usable primary actions and staging controls", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    for (const cta of [home.primaryCta, home.finalStartFree]) {
      const box = await cta.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }

    const engineButtons = await home.engine.getByRole("button").evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().height),
    );
    expect(engineButtons.length).toBeGreaterThan(0);
    for (const height of engineButtons) expect(height).toBeGreaterThanOrEqual(20);
  });

  test("stacks the core cards naturally", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const cards = page.locator("main ul").filter({ hasText: "Guma Commerce" }).first().locator(":scope > li");
    const boxes = await cards.evaluateAll((items) =>
      items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );

    expect(boxes.length).toBeGreaterThan(1);
    const ordered = [...boxes].sort((a, b) => a.y - b.y);
    expect(ordered[1].y).toBeGreaterThan(ordered[0].y);
  });

  test("opens and closes the mobile navigation", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const menu = page.locator("#mobile-menu");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(menu).toBeVisible();
    await menu.getByRole("button", { name: "Solutions" }).click();
    await expect(menu.getByRole("link", { name: /Guma Commerce/ })).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(menu).toBeHidden();
  });
});

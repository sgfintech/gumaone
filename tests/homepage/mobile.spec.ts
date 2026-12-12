import { devices } from "@playwright/test";
import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
  userAgent: devices["iPhone 13"].userAgent,
});

async function swipe(page: import("@playwright/test").Page, home: HomePage, direction: "left" | "right") {
  const box = await home.carousel.boundingBox();
  if (!box) throw new Error("Hero carousel is not visible");

  const y = box.y + box.height / 2;
  const startX = direction === "left" ? box.x + box.width * 0.82 : box.x + box.width * 0.18;
  const endX = direction === "left" ? box.x + box.width * 0.18 : box.x + box.width * 0.82;
  const touch = (clientX: number) => ({ identifier: 1, clientX, clientY: y });

  await home.carousel.dispatchEvent("touchstart", {
    bubbles: true,
    cancelable: true,
    touches: [touch(startX)],
    targetTouches: [touch(startX)],
    changedTouches: [touch(startX)],
  });
  await home.carousel.dispatchEvent("touchmove", {
    bubbles: true,
    cancelable: true,
    touches: [touch(endX)],
    targetTouches: [touch(endX)],
    changedTouches: [touch(endX)],
  });
  await home.carousel.dispatchEvent("touchend", {
    bubbles: true,
    cancelable: true,
    touches: [],
    targetTouches: [],
    changedTouches: [touch(endX)],
  });

  await page.waitForTimeout(650);
}

test.describe("Homepage mobile", () => {
  test("swipes left and right without accidental activation", async ({ page }) => {
    const home = new HomePage(page);
    await home.gotoHero();

    await home.expectSlide(3);
    await swipe(page, home, "left");
    await home.expectSlide(4);
    await expect(page).toHaveURL(/\/$/);

    await swipe(page, home, "right");
    await home.expectSlide(3);
    await expect(page).toHaveURL(/\/$/);
  });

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
      expect(metrics.mainScrollWidth, `main overflow at ${width}px`).toBeLessThanOrEqual(metrics.viewport + 1);
    }
  });

  test("has 44px tabs, arrows and pause controls", async ({ page }) => {
    const home = new HomePage(page);
    await home.gotoHero();

    const buttons = await home.hero.getByRole("button").evaluateAll((items) =>
      items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { label: item.getAttribute("aria-label") ?? item.textContent?.trim(), width: rect.width, height: rect.height };
      }),
    );

    expect(buttons.length).toBeGreaterThanOrEqual(7);
    for (const button of buttons) {
      expect(button.height, `${button.label} height`).toBeGreaterThanOrEqual(44);
      expect(button.width, `${button.label} width`).toBeGreaterThanOrEqual(44);
    }

    for (const cta of [home.primaryCta, home.finalStartFree]) {
      const box = await cta.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test("stacks ecosystem cards naturally", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const cards = home.modules.getByTestId("ecosystem-card");
    const boxes = await cards.evaluateAll((items) =>
      items.map((item) => {
        const rect = item.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );

    expect(boxes.length).toBe(5);
    expect(boxes[1].x).toBeCloseTo(boxes[0].x, 0);
    expect(boxes[1].y).toBeGreaterThan(boxes[0].y);
  });

  test("opens and closes the mobile navigation", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const menu = page.locator("#mobile-menu");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(menu).toBeVisible();
    await page.getByRole("button", { name: "Close menu" }).click();
    await expect(menu).toBeHidden();
  });
});

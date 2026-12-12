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

  await page.waitForTimeout(700);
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

  test("has 44px carousel controls and product CTAs", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const carouselButtons = await home.carousel.getByRole("button").evaluateAll((buttons) =>
      buttons.map((button) => {
        const rect = button.getBoundingClientRect();
        return { label: button.getAttribute("aria-label"), width: rect.width, height: rect.height };
      }),
    );

    expect(carouselButtons.length).toBeGreaterThanOrEqual(7);
    for (const button of carouselButtons) {
      expect(button.height, `${button.label} height`).toBeGreaterThanOrEqual(44);
      expect(button.width, `${button.label} width`).toBeGreaterThanOrEqual(44);
    }

    const links = await home.products.getByTestId("product-card").getByRole("link").evaluateAll((items) =>
      items.map((item) => item.getBoundingClientRect().height),
    );
    expect(links).toHaveLength(8);
    for (const height of links) expect(height).toBeGreaterThanOrEqual(44);
  });

  test("stacks product cards naturally", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const boxes = await home.products.getByTestId("product-card").evaluateAll((cards) =>
      cards.map((card) => {
        const rect = card.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );

    expect(boxes).toHaveLength(8);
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

import { getAxeResults, injectAxe } from "axe-playwright";
import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.describe("Homepage accessibility", () => {
  test("has no critical or serious axe violations", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await injectAxe(page);
    const results = await getAxeResults(page);
    const blocking = results.violations.filter(
      (violation) => violation.impact === "critical" || violation.impact === "serious",
    );

    expect(
      blocking,
      `Critical/serious accessibility violations:\n${JSON.stringify(blocking, null, 2)}`,
    ).toEqual([]);
  });

  test("has one visible h1 and a sensible heading hierarchy", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await expect(page.locator("main h1:visible")).toHaveCount(1);
    expect(await page.locator("main h2").count()).toBeGreaterThanOrEqual(6);
    await expect(home.products.locator("h3")).toHaveCount(8);
  });

  test("labels every button and link", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const unlabeledButtons = await page.locator("main button").evaluateAll((buttons) =>
      buttons
        .map((button) => ({
          label: button.getAttribute("aria-label")?.trim(),
          text: (button.textContent ?? "").trim(),
        }))
        .filter((button) => !button.label && !button.text),
    );
    expect(unlabeledButtons).toEqual([]);

    const unlabeledLinks = await page.locator("main a").evaluateAll((links) =>
      links
        .map((link) => ({
          label: link.getAttribute("aria-label")?.trim(),
          text: (link.textContent ?? "").trim(),
        }))
        .filter((link) => !link.label && !link.text),
    );
    expect(unlabeledLinks).toEqual([]);
  });

  test("shows a visible focus indicator on the primary CTA and a dot", async ({ page }) => {
    const home = new HomePage(page);
    await home.gotoHero();
    await home.pauseAutoplay();

    await home.carousel.focus();
    await page.keyboard.press("Tab");
    await expect(home.primaryCta).toBeFocused();

    const ctaFocus = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null;
      if (!element) return false;
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" || style.boxShadow !== "none";
    });
    expect(ctaFocus).toBe(true);

    await page.getByTestId("hero-dot-3").focus();
    const dotFocus = await page.evaluate(() => {
      const element = document.activeElement as HTMLElement | null;
      if (!element) return false;
      const style = getComputedStyle(element);
      return style.outlineStyle !== "none" || style.boxShadow !== "none";
    });
    expect(dotFocus).toBe(true);
  });
});

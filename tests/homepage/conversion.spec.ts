import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

test.describe("Homepage conversion readiness", () => {
  test("contains the chat-to-doorstep message group", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const text = (await page.locator("main").innerText()).toLowerCase();
    for (const term of ["chat", "order", "payment", "delivery", "customer"]) {
      expect(text, `missing primary message term: ${term}`).toContain(term);
    }
  });

  test("has a CTA above the fold and a final CTA after the content", async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const aboveFoldCta = await home.primaryCta.boundingBox();
    expect(aboveFoldCta).not.toBeNull();
    expect(aboveFoldCta!.y + aboveFoldCta!.height).toBeLessThanOrEqual(900);

    const positions = await page.evaluate(() => {
      const aiSection = [...document.querySelectorAll("main h2")]
        .find((heading) => heading.textContent?.includes("busywork"))!
        .getBoundingClientRect();
      const finalCta = document.querySelector('[data-testid="final-cta"]')!.getBoundingClientRect();
      return {
        aiTop: aiSection.top + window.scrollY,
        finalTop: finalCta.top + window.scrollY,
      };
    });
    expect(positions.finalTop).toBeGreaterThan(positions.aiTop);

    await expect(home.finalStartFree).toBeVisible();
    await expect(home.finalStartFree).toHaveAttribute("href", "https://kart.guma.one");
  });

  test("meets LCP, CLS and hydration budgets", async ({ page, consoleErrors }) => {
    await page.addInitScript(() => {
      (window as Window & { __lcp?: number }).__lcp = 0;
      try {
        new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const last = entries[entries.length - 1];
          if (last) (window as Window & { __lcp?: number }).__lcp = last.startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
      } catch {
        /* browser does not expose LCP */
      }
    });

    const home = new HomePage(page);
    await home.goto();
    await page.waitForTimeout(1_000);

    const metrics = await page.evaluate(() => {
      const shifts = performance.getEntriesByType("layout-shift") as Array<PerformanceEntry & { value?: number }>;
      return {
        cls: shifts.reduce((total, shift) => total + (shift.value ?? 0), 0),
        lcp: (window as Window & { __lcp?: number }).__lcp ?? 0,
      };
    });

    expect(metrics.cls).toBeLessThan(0.1);
    const lcpBudget = test.info().project.name === "webkit" ? 4_500 : 2_500;
    if (metrics.lcp > 0) expect(metrics.lcp).toBeLessThan(lcpBudget);

    const hydrationErrors = consoleErrors.filter((message) => /hydrat/i.test(message));
    expect(hydrationErrors).toEqual([]);
  });
});

import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

const SECTIONS = [
  "Running a small business shouldn't feel like chaos.",
  "Start here: chat, order, get paid.",
  "Add as you grow.",
  "Before, and with GUMA OS.",
  "Built for Philippine MSME realities.",
  "The busywork happens before you open the app.",
  "From chat to customer doorstep.",
];

test.describe("Homepage navigation and original sections", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test("keeps the original navigation layout with updated destinations", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.navbar.getByRole("button", { name: "Solutions" })).toBeVisible();
    await expect(home.navbar.getByRole("link", { name: "How It Works" })).toHaveAttribute("href", "/ecosystem");
    await expect(home.navbar.getByRole("link", { name: "Modules" })).toHaveAttribute("href", "/#loop");
    await expect(home.navbar.getByRole("link", { name: "Investors" })).toHaveAttribute("href", "/investors");
    await expect(home.navbar.getByRole("link", { name: "Start Free", exact: true })).toHaveAttribute(
      "href",
      "/signup?entry=guma-commerce",
    );

    await home.navbar.getByRole("button", { name: "Solutions" }).click();
    await expect(page.locator("#solutions-menu")).toBeVisible();
    await expect(page.locator("#solutions-menu").getByRole("link", { name: /Guma Commerce/ })).toBeVisible();
    await expect(page.locator("#solutions-menu").getByText("GumaPrint", { exact: true })).toBeVisible();
  });

  test("restores the original section hierarchy", async ({ page }) => {
    const home = new HomePage(page);
    await expect(home.hero).toBeVisible();

    const order = await page.evaluate(() =>
      [...document.querySelectorAll("main h2")].map((heading) => ({
        text: heading.textContent?.replace(/\s+/g, " ").trim() ?? "",
        top: heading.getBoundingClientRect().top + window.scrollY,
      })),
    );

    expect(order.map((section) => section.text)).toEqual(SECTIONS);
    for (let index = 1; index < order.length; index += 1) {
      expect(order[index].top).toBeGreaterThan(order[index - 1].top);
    }
  });

  test("keeps the original core-loop, add-ons and comparison sections", async ({ page }) => {
    const home = new HomePage(page);
    const text = await page.locator("main").innerText();

    await expect(home.hero).toBeVisible();
    await expect(page.getByRole("heading", { name: "Start here: chat, order, get paid." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Add as you grow." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Before, and with GUMA OS." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Built for Philippine MSME realities." })).toBeVisible();

    for (const name of ["Guma Commerce", "Guma Kart", "GumaPay", "GumaPrint", "BayanGo", "Veyron POS"]) {
      expect(text, `missing ${name}`).toContain(name);
    }
    expect(text).not.toContain("GumaChat");
    expect(text).not.toContain("PrintAir");
  });

  test("shows the Guma Commerce wedge and PSGC proof points", async ({ page }) => {
    const text = await page.locator("main").innerText();

    expect(text).toContain("Guma Commerce is the front door");
    expect(text).toContain("PSGC-verified waybills");
    expect(text).toContain("Taglish and social-first");
    expect(text).toContain("Start free, expand by module");
  });

  test("ends with the original brand prefooter and final CTA", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.finalCta).toBeVisible();
    await expect(home.finalCta.getByRole("heading", { level: 2 })).toHaveText("From chat to customer doorstep.");
    await expect(home.finalCta).toContainText("Guma Commerce turns conversations into orders");
    await expect(home.finalStartFree).toBeVisible();
    await expect(home.finalStartFree).toHaveAttribute("href", "/signup?entry=guma-commerce");
    await expect(home.finalCta.getByRole("link", { name: /How GUMA OS works/i })).toBeVisible();
  });

  test("keeps the footer suite and CTA aligned with the new names", async ({ page }) => {
    const footer = page.locator("footer");

    await expect(footer).toBeVisible();
    await expect(footer.getByRole("link", { name: "Guma Commerce", exact: true }).first()).toHaveAttribute(
      "href",
      "/sellers/gumachat",
    );
    await expect(footer.getByRole("link", { name: "GumaPrint", exact: true }).first()).toHaveAttribute(
      "href",
      "/sellers/printair",
    );
    await expect(footer.getByRole("link", { name: /Create Free Guma OS Account/i })).toHaveAttribute(
      "href",
      "/signup?entry=guma-commerce",
    );
  });
});

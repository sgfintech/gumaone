import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

const chaosTitles = [
  "Missed chats",
  "Manual order tracking",
  "Payment screenshot checking",
  "Rider coordination",
  "Customer data trapped in Facebook",
];

const flowStages = ["Chat", "Order", "Payment", "Delivery", "Customer", "Repeat Purchase"];

const products = [
  "GumaKart",
  "GumaPay",
  "BayanGo",
  "GumaChat",
  "Veyron POS",
  "PrintAir",
  "GumaAds",
  "GumaPulse",
];

const growthStages = ["Sell", "Get Paid", "Deliver", "Retain Customers", "Advertise", "Scale"];

test.describe("Homepage narrative", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test("sections follow the required order and outcomes come before products", async ({ page }) => {
    const order = await page.evaluate(() => {
      const ids = ["hero", "chaos-section", "flow-section", "products-section", "ownership-section", "growth-section", "final-cta"];
      return ids.map((id) => {
        const element = document.querySelector(`[data-testid="${id}"]`) as HTMLElement | null;
        return { id, top: element ? element.getBoundingClientRect().top + window.scrollY : -1 };
      });
    });

    expect(order.map((section) => section.id)).toEqual([
      "hero",
      "chaos-section",
      "flow-section",
      "products-section",
      "ownership-section",
      "growth-section",
      "final-cta",
    ]);
    for (let index = 1; index < order.length; index += 1) {
      expect(order[index].top).toBeGreaterThan(order[index - 1].top);
    }
    expect(order.find((section) => section.id === "products-section")!.top).toBeGreaterThan(
      order.find((section) => section.id === "flow-section")!.top,
    );
  });

  test("shows the five chaos problems without feature selling", async ({ page }) => {
    const home = new HomePage(page);
    const cards = home.chaos.getByTestId("chaos-card");

    await expect(home.chaos).toBeVisible();
    await expect(cards).toHaveCount(5);
    for (const title of chaosTitles) {
      await expect(home.chaos.getByText(title, { exact: true })).toBeVisible();
    }

    const chaosText = await home.chaos.innerText();
    for (const product of products) {
      expect(chaosText).not.toContain(product);
    }
  });

  test("shows all six flow stages horizontally on desktop", async ({ page }) => {
    const home = new HomePage(page);
    const steps = home.flow.getByTestId("flow-step");

    await expect(steps).toHaveCount(6);
    for (const stage of flowStages) {
      await expect(home.flow.getByText(stage, { exact: true })).toBeVisible();
    }

    const boxes = await steps.evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );

    expect(Math.max(...boxes.map((box) => box.y)) - Math.min(...boxes.map((box) => box.y))).toBeLessThan(20);
    for (let index = 1; index < boxes.length; index += 1) {
      expect(boxes[index].x).toBeGreaterThan(boxes[index - 1].x);
    }
  });

  test("stacks the flow vertically on mobile", async ({ page }) => {
    const home = new HomePage(page);

    await page.setViewportSize({ width: 390, height: 844 });
    await home.goto();

    const boxes = await home.flow.getByTestId("flow-step").evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { x: rect.x, y: rect.y };
      }),
    );

    expect(boxes).toHaveLength(6);
    for (let index = 1; index < boxes.length; index += 1) {
      expect(boxes[index].y).toBeGreaterThan(boxes[index - 1].y);
    }
  });

  test("renders eight consistent product cards with title, description and CTA", async ({ page }) => {
    const home = new HomePage(page);
    const cards = home.products.getByTestId("product-card");

    await expect(cards).toHaveCount(8);

    const titles = await cards.locator("h3").allTextContents();
    expect(titles).toEqual(products);

    for (const card of await cards.all()) {
      await expect(card.locator("h3")).not.toBeEmpty();
      await expect(card.locator("p")).not.toBeEmpty();
      await expect(card.getByRole("link")).toBeVisible();
      await expect(card.getByRole("link")).toHaveText(/.+/);
    }
  });

  test("states customer ownership and shows every source and the database", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.ownership.getByText("Your customers should belong to you.", { exact: true })).toBeVisible();
    for (const source of ["Facebook", "Messenger", "TikTok", "SMS"]) {
      await expect(home.ownership.getByTestId("ownership-source").filter({ hasText: source })).toBeVisible();
    }
    await expect(home.ownership.getByTestId("ownership-guma")).toContainText("GUMA OS");
    await expect(home.ownership.getByTestId("ownership-database")).toContainText("Customer Database");
  });

  test("shows the six growth stages in sequence", async ({ page }) => {
    const home = new HomePage(page);
    const steps = home.growth.getByTestId("growth-step");

    await expect(steps).toHaveCount(6);
    for (const stage of growthStages) {
      await expect(home.growth.getByText(stage, { exact: true })).toBeVisible();
    }
  });

  test("has a final CTA with both actions and working links", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.finalCta).toBeVisible();
    await expect(home.finalStartFree).toBeVisible();
    await expect(home.finalStartFree).toBeEnabled();
    await expect(home.finalStartFree).toHaveAttribute("href", "https://kart.guma.one");
    await expect(home.finalStartFree).toHaveAttribute("target", "_blank");

    await expect(home.finalHowItWorks).toBeVisible();
    await expect(home.finalHowItWorks).toBeEnabled();
    await expect(home.finalHowItWorks).toHaveAttribute("href", "/ecosystem");

    await home.finalHowItWorks.click();
    await expect(page).toHaveURL(/\/ecosystem$/);
  });
});

import { expect, test } from "./fixtures";
import { HomePage } from "./HomePage";

const MODULES = [
  "Guma Commerce",
  "Guma Kart",
  "Veyron POS",
  "GumaPay",
  "GumaPrint",
  "BayanGo",
];

const PROOFS = [
  "Taglish & social-first workflow",
  "PSGC-verified waybills",
  "Start free, expand by module",
];

test.describe("Homepage navigation and sections", () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test("has the Guma Commerce navigation and correct destinations", async ({ page }) => {
    const nav = page.getByTestId("navbar");

    await expect(nav.getByRole("link", { name: "Guma Commerce", exact: true })).toHaveAttribute("href", "/sellers/gumachat");
    await expect(nav.getByRole("link", { name: "Modules", exact: true })).toHaveAttribute("href", "/#modules");
    await expect(nav.getByRole("link", { name: "How It Works", exact: true })).toHaveAttribute("href", "/ecosystem");
    await expect(nav.getByRole("link", { name: "Investors", exact: true })).toHaveAttribute("href", "/investors");
    await expect(nav.getByRole("link", { name: "Start Free", exact: true })).toHaveAttribute(
      "href",
      "/signup?entry=guma-commerce",
    );
  });

  test("sections run Hero → Modules → Proof → Final CTA", async ({ page }) => {
    const order = await page.evaluate(() => {
      const ids = ["hero", "modules-section", "proof-section", "final-cta"];
      return ids.map((id) => {
        const element = document.querySelector(`[data-testid="${id}"]`) as HTMLElement | null;
        return { id, top: element ? element.getBoundingClientRect().top + window.scrollY : -1 };
      });
    });

    expect(order.map((section) => section.id)).toEqual(["hero", "modules-section", "proof-section", "final-cta"]);
    for (let index = 1; index < order.length; index += 1) {
      expect(order[index].top).toBeGreaterThan(order[index - 1].top);
    }
  });

  test("shows the three-tier Guma OS ecosystem with Commerce highlighted", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.modules).toBeVisible();
    await expect(home.modules).toContainText("Tier 1 · Conversational acquisition");
    await expect(home.modules).toContainText("Tier 2 · Storefronts & POS");
    await expect(home.modules).toContainText("Tier 3 · Payments, print & fulfillment");

    const commerce = page.getByTestId("commerce-card");
    await expect(commerce).toContainText("Guma Commerce");
    await expect(commerce).toContainText("Start Here • Free");

    const cards = home.modules.getByTestId("ecosystem-card");
    await expect(cards).toHaveCount(5);
    for (const module of MODULES.slice(1)) {
      await expect(home.modules.getByText(module, { exact: true })).toBeVisible();
    }
    await expect(home.modules.getByText("GumaPrint", { exact: true })).toBeVisible();
    await expect(home.modules.getByText("GumaChat", { exact: true })).toHaveCount(0);
    await expect(home.modules.getByText("PrintAir", { exact: true })).toHaveCount(0);

    for (const card of await cards.all()) {
      await expect(card.locator("h3")).not.toBeEmpty();
      await expect(card.locator("p")).not.toBeEmpty();
      await expect(card).toHaveRole("link");
    }
  });

  test("shows the three Philippine MSME proofs", async ({ page }) => {
    const home = new HomePage(page);
    const proofs = home.proof.getByTestId("proof-card");

    await expect(proofs).toHaveCount(3);
    for (const text of PROOFS) {
      await expect(home.proof.getByText(text, { exact: true })).toBeVisible();
    }
    await expect(home.proof).toContainText("PSGC");
    await expect(home.proof).toContainText("Taglish");
    await expect(home.proof).toContainText("Start free, expand by module");
  });

  test("ends with the conversion banner and routes the primary CTA to signup", async ({ page }) => {
    const home = new HomePage(page);

    await expect(home.finalCta).toBeVisible();
    await expect(home.finalCta.getByRole("heading", { level: 2 })).toHaveText(
      "Ready to replace chat chaos with one operating system?",
    );
    await expect(home.finalCta).toContainText(
      "Join Philippine merchants running their chats, orders, payments, and deliveries on Guma OS.",
    );
    await expect(home.finalStartFree).toHaveText(/Create Free Guma OS Account/);
    await expect(home.finalStartFree).toHaveAttribute("href", "/signup?entry=guma-commerce");
    await expect(home.finalStartFree).toBeEnabled();

    const modulesLink = home.finalCta.getByRole("link", { name: "See the Modules" });
    await expect(modulesLink).toHaveAttribute("href", "/#modules");
  });

  test("has no legacy GumaChat or PrintAir copy on the homepage", async ({ page }) => {
    const text = await page.locator("main").innerText();
    expect(text).not.toContain("GumaChat");
    expect(text).not.toContain("PrintAir");
  });
});

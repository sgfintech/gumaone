import { expect, type Locator, type Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly hero: Locator;
  readonly primaryCta: Locator;
  readonly secondaryCta: Locator;
  readonly engine: Locator;
  readonly finalCta: Locator;
  readonly finalStartFree: Locator;
  readonly navbar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hero = page.getByTestId("hero");
    this.primaryCta = this.hero.getByRole("link", { name: /Start Free with Guma Commerce/i });
    this.secondaryCta = this.hero.getByRole("link", { name: /See the Flow/i });
    this.engine = page.locator('[aria-label^="GUMA OS automation engine"]');
    this.finalCta = page.getByTestId("final-cta");
    this.finalStartFree = this.finalCta.getByRole("link", { name: /Start Free with Guma Commerce/i });
    this.navbar = page.getByTestId("navbar");
  }

  async goto() {
    await this.page.goto("/");
    await expect(this.hero).toBeVisible();
    await expect(this.finalCta).toBeVisible({ timeout: 20_000 });
  }
}

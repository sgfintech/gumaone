import { expect, type Locator, type Page } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly hero: Locator;
  readonly carousel: Locator;
  readonly activeSlide: Locator;
  readonly activeHeadline: Locator;
  readonly primaryCta: Locator;
  readonly secondaryCta: Locator;
  readonly playToggle: Locator;
  readonly finalCta: Locator;
  readonly finalStartFree: Locator;
  readonly modules: Locator;
  readonly proof: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hero = page.getByTestId("hero");
    this.carousel = page.getByTestId("hero-carousel");
    this.activeSlide = page.locator('[data-testid^="hero-slide-"][data-active="true"]');
    this.activeHeadline = this.activeSlide.getByTestId("hero-headline");
    this.primaryCta = this.activeSlide.getByTestId("hero-primary");
    this.secondaryCta = this.activeSlide.getByTestId("hero-secondary");
    this.playToggle = page.getByTestId("hero-play-toggle");
    this.finalCta = page.getByTestId("final-cta");
    this.finalStartFree = page.getByTestId("final-start-free");
    this.modules = page.getByTestId("modules-section");
    this.proof = page.getByTestId("proof-section");
  }

  async goto() {
    await this.page.goto("/");
    await expect(this.hero).toBeVisible();
    await expect(this.finalCta).toBeVisible({ timeout: 20_000 });
  }

  async gotoHero() {
    await this.page.goto("/");
    await expect(this.hero).toBeVisible();
  }

  async expectSlide(number: number) {
    await expect(this.activeSlide).toHaveAttribute("data-slide-index", String(number));
  }

  async goToSlide(number: number) {
    await this.page.getByTestId(`hero-tab-${number}`).click();
    await this.expectSlide(number);
  }

  async pauseAutoplay() {
    await this.hero.hover();
  }
}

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
  readonly finalHowItWorks: Locator;
  readonly chaos: Locator;
  readonly flow: Locator;
  readonly products: Locator;
  readonly ownership: Locator;
  readonly growth: Locator;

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
    this.finalHowItWorks = page.getByTestId("final-how-it-works");
    this.chaos = page.getByTestId("chaos-section");
    this.flow = page.getByTestId("flow-section");
    this.products = page.getByTestId("products-section");
    this.ownership = page.getByTestId("ownership-section");
    this.growth = page.getByTestId("growth-section");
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

  async activeSlideNumber(): Promise<number> {
    const value = await this.activeSlide.getAttribute("data-slide-index");
    return Number(value);
  }

  async expectSlide(number: number) {
    await expect(this.activeSlide).toHaveAttribute("data-testid", `hero-slide-${number}`);
  }

  async goToSlide(number: number) {
    await this.page.getByTestId(`hero-dot-${number}`).click();
    await this.expectSlide(number);
  }

  async goToSection(section: Locator) {
    await section.scrollIntoViewIfNeeded();
    await expect(section).toBeVisible();
  }

  async pauseAutoplay() {
    await this.hero.hover();
  }
}

import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: /Just a demo site/i });
  readonly featuredGreyJacket = this.page.getByRole('link', { name: /Grey jacket/i }).first();

  async open() {
    await this.goto('/');
  }

  async verifyLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.featuredGreyJacket).toBeVisible();
  }

  async openFeaturedProduct() {
    await this.featuredGreyJacket.click();
  }
}

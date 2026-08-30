import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CatalogPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Products' });
  readonly products = this.page.locator('a').filter({ hasText: /£/ });

  async open() {
    await this.goto('/collections/all');
  }

  async verifyLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.products.first()).toBeVisible();
  }

  async openProduct(name: string) {
    await this.page.getByRole('link', { name: new RegExp(name, 'i') }).first().click();
  }
}

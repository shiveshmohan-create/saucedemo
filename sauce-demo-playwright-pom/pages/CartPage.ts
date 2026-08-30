import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'My Cart' });
  readonly emptyMessage = this.page.getByText(/cart is currently empty/i);
  readonly checkoutLink = this.page.getByRole('link', { name: /check out/i }).first();

  async open() {
    await this.goto('/cart');
  }

  async verifyLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async verifyEmpty() {
    await expect(this.emptyMessage).toBeVisible();
  }
}

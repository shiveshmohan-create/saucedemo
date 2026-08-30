import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  readonly productName = this.page.locator('main').getByRole('heading', { level: 1 }).first();
  readonly price = this.page.getByText(/£\d+(\.\d{2})?/).first();
  readonly quantityInput = this.page.locator('input[name="quantity"], input[type="number"]').first();
  readonly addToCartButton = this.page.getByRole('button', { name: /add to cart/i }).first();

  async verifyProduct(name: string, price: string) {
    await expect(this.productName).toHaveText(new RegExp(name, 'i'));
    await expect(this.page.getByText(price, { exact: true }).first()).toBeVisible();
  }

  async setQuantity(quantity: number) {
    await this.quantityInput.fill(String(quantity));
  }

  async addToCart() {
    await this.addToCartButton.click();
  }
}

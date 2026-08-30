import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AboutUsPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'About Us' }).last();

  async open() {
    await this.goto('/pages/about-us');
  }

  async verifyLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.page.locator('#page-content').getByText(/demo site created/i)).toBeVisible();
  }
}

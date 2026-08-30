import { expect, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  readonly catalogLink = this.page.getByRole('link', { name: 'Catalog' });
  readonly aboutUsLink = this.page.getByRole('link', { name: 'About Us' });
  readonly loginLink = this.page.getByRole('link', { name: 'Login' });
  readonly cartLink = this.page.getByRole('link', { name: /My Cart/ }).first();

  async goto(path = '/') {
    const baseUrl = process.env.BASE_URL ?? 'https://sauce-demo.myshopify.com';
    const targetUrl = new URL(path, `${baseUrl}/`).toString();
    await this.page.goto(targetUrl);
  }

  async openCatalog() {
    await this.catalogLink.click();
  }

  async openAboutUs() {
    await this.aboutUsLink.click();
  }

  async openLogin() {
    await this.loginLink.click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async expectTitle(text: string) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }
}

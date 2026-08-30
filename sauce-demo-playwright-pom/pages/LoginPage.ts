import { expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly heading = this.page.getByRole('heading', { name: 'Customer Login' });
  readonly email = this.page.getByLabel('Email Address');
  readonly password = this.page.getByLabel('Password');
  readonly submit = this.page.getByRole('button', { name: /log in|sign in/i }).first();

  async open() {
    await this.goto('/account/login');
  }

  async verifyLoaded() {
    await expect(this.heading).toBeVisible();
  }

  async login(email: string, password: string) {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submit.click();
  }
}

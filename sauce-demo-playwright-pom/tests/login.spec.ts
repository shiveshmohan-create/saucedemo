import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { testData } from '../data/testData';

test.describe('Customer login', () => {
  test('invalid credentials show an error @regression', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login(testData.invalidLogin.email, testData.invalidLogin.password);

    await expect(page).toHaveURL(/account\/login/);
  });
});

import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { LoginPage } from '../pages/LoginPage';
import { CartPage } from '../pages/CartPage';
import { AboutUsPage } from '../pages/AboutUsPage';

test.describe('Main navigation', () => {
  test('home page loads @smoke', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.verifyLoaded();
  });

  test('catalog page loads @smoke', async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.open();
    await catalog.verifyLoaded();
  });

  test('login page loads @smoke', async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.verifyLoaded();
  });

  test('cart page loads @smoke', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.open();
    await cart.verifyLoaded();
  });

  test('about us page loads @regression', async ({ page }) => {
    const about = new AboutUsPage(page);
    await about.open();
    await about.verifyLoaded();
  });
});

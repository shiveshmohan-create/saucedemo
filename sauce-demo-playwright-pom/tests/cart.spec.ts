import { test } from '@playwright/test';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping cart', () => {
  test('empty cart message is displayed @smoke', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.open();
    await cart.verifyLoaded();
    await cart.verifyEmpty();
  });
});

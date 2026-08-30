import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { ProductPage } from '../pages/ProductPage';
import { testData } from '../data/testData';

test.describe('Product pages', () => {
  test('featured product details are displayed @smoke', async ({ page }) => {
    const home = new HomePage(page);
    const product = new ProductPage(page);

    await home.open();
    await home.openFeaturedProduct();
    await product.verifyProduct(testData.featuredProduct.name, testData.featuredProduct.price);
  });

  test('catalog product can be opened @regression', async ({ page }) => {
    const catalog = new CatalogPage(page);
    const product = new ProductPage(page);

    await catalog.open();
    await catalog.openProduct(testData.featuredProduct.name);
    await product.verifyProduct(testData.featuredProduct.name, testData.featuredProduct.price);
  });
});

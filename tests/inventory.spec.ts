import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Catalog & Sorting', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test('TC-06: Verify unique product images for problem_user', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory\.html/);

    const imageSources = await inventoryPage.getImageSources();
    const uniqueImageSources = new Set(imageSources);

    expect(imageSources).toHaveLength(6);
    expect(uniqueImageSources.size).toBe(6);
  });

  test('TC-07: Sort products by price (low to high)', async ({ page }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory\.html/);
	await inventoryPage.sortBy('lohi');

    const actualPrices = await inventoryPage.getPricesAsNumbers();
    const expectedPrices = [...actualPrices].sort((a, b) => a - b);

	expect(actualPrices.length).toBeGreaterThan(0);
    expect(actualPrices).toEqual(expectedPrices);
  });

   test('TC-08: Sort products by price (high to low) as a problem_user', async ({ page }) => {
    await loginPage.login('problem_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory\.html/);
	await inventoryPage.sortBy('hilo');

    const actualPrices = await inventoryPage.getPricesAsNumbers();
    const expectedPrices = [...actualPrices].sort((a, b) => b - a);

	expect(actualPrices.length).toBeGreaterThan(0);
    expect(actualPrices).toEqual(expectedPrices);
  });
});
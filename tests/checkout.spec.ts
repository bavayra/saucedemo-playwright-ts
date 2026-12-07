import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';

test.describe('Cart & Checkout', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let stepOnePage: CheckoutStepOnePage;
  let stepTwoPage: CheckoutStepTwoPage;
  let completePage: CheckoutCompletePage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    stepOnePage = new CheckoutStepOnePage(page);
    stepTwoPage = new CheckoutStepTwoPage(page);
    completePage = new CheckoutCompletePage(page);

    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  test('TC-09: Complete E2E checkout flow', async ({ page }) => {
    await inventoryPage.addFirstItemToCart();
    await inventoryPage.openCart();
    await expect(page).toHaveURL(/.*cart\.html/);

    await cartPage.clickCheckout();
    await expect(page).toHaveURL(/.*checkout-step-one\.html/);

    await stepOnePage.fillCustomerInfo('Alix', 'test', '1100');
    await stepOnePage.clickContinue();
    await expect(page).toHaveURL(/.*checkout-step-two\.html/);

    const { itemTotal, tax, total } = await stepTwoPage.getSummaryAmounts();
    const expectedTotalCents = Math.round(itemTotal * 100) + Math.round(tax * 100);
    const actualTotalCents = Math.round(total * 100);
    expect(actualTotalCents).toBe(expectedTotalCents);

    await stepTwoPage.clickFinish();
    await expect(page).toHaveURL(/.*checkout-complete\.html/);
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
  });

   test('TC-10: Add and remove multiple items in cart', async ({ page }) => {
    await expect(inventoryPage.cartBadge).toBeHidden();

    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.addItemToCartByName('Sauce Labs Fleece Jacket');
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeItemFromCartByName('Sauce Labs Backpack');
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeItemFromCartByName('Sauce Labs Fleece Jacket');
    await expect(page).toHaveURL(/.*inventory\.html/);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});
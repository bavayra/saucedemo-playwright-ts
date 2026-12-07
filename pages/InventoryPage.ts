import { Locator, Page } from '@playwright/test';

export class InventoryPage {
  readonly page: Page;
  readonly pageTitle: Locator;
  readonly sortDropdown: Locator;
  readonly inventoryItems: Locator;
  readonly itemImages: Locator;
  readonly itemPrices: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemImages = page.locator('[data-test="inventory-item"] img');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
	this.cartBadge = page.locator('[data-test="shopping-cart-badge"]')
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo'): Promise<void> {
    await this.sortDropdown.selectOption(option);
  }

  async getImageSources(): Promise<string[]> {
    const count = await this.itemImages.count();
    const sources: string[] = [];

    for (let i = 0; i < count; i++) {
      const src = await this.itemImages.nth(i).getAttribute('src');
      if (src !== null) {
        sources.push(src);
      }
    }

    return sources;
  }

  async getPricesAsNumbers(): Promise<number[]> {
    const rawTexts = await this.itemPrices.allInnerTexts();
    return rawTexts.map((text) => Number(text.replace('$', '').trim()));
  }
  async addFirstItemToCart(): Promise<void> {
    await this.inventoryItems.first().locator('button').click();
  }
  async openCart(): Promise<void> {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  private formatItemSlug(itemName: string): string {
    return itemName.toLowerCase().replace(/\s+/g, '-');
  }

  async addItemToCartByName(itemName: string): Promise<void> {
    const slug = this.formatItemSlug(itemName);
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async removeItemFromCartByName(itemName: string): Promise<void> {
    const slug = this.formatItemSlug(itemName);
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }
}
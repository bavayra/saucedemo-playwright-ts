import { Locator, Page } from '@playwright/test';

export class CheckoutStepTwoPage {
  readonly page: Page;
  readonly itemTotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemTotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
  }

  private parseAmount(rawText: string): number {
    const match = rawText.match(/(\d+\.\d{2})/);
    if (!match) {
      throw new Error(`Unable to parse monetary value from: "${rawText}"`);
    }
    return Number(match[1]);
  }

  async getSummaryAmounts(): Promise<{ itemTotal: number; tax: number; total: number }> {
    const itemTotalText = await this.itemTotalLabel.innerText();
    const taxText = await this.taxLabel.innerText();
    const totalText = await this.totalLabel.innerText();

    return {
      itemTotal: this.parseAmount(itemTotalText),
      tax: this.parseAmount(taxText),
      total: this.parseAmount(totalText),
    };
  }

  async clickFinish(): Promise<void> {
    await this.finishButton.click();
  }
}
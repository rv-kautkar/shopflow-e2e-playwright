import { Page, Locator, expect } from '@playwright/test';

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly errorBanner: Locator;
  readonly itemSubtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.itemSubtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }

  async fillCustomerInfo(customer: CustomerDetails): Promise<void> {
    if (customer.firstName) {
      await this.firstNameInput.fill(customer.firstName);
    }
    if (customer.lastName) {
      await this.lastNameInput.fill(customer.lastName);
    }
    if (customer.postalCode) {
      await this.postalCodeInput.fill(customer.postalCode);
    }
    await this.continueButton.click();
  }

  async getPricingSummary(): Promise<{ subtotal: number; tax: number; total: number }> {
    const parseAmount = (raw: string | null): number => {
      const match = (raw || '').match(/\$([0-9]+\.?[0-9]*)/);
      return match ? parseFloat(match[1]) : 0;
    };

    const subtotal = parseAmount(await this.itemSubtotalLabel.textContent());
    const tax = parseAmount(await this.taxLabel.textContent());
    const total = parseAmount(await this.totalLabel.textContent());

    return { subtotal, tax, total };
  }

  async finishOrder(): Promise<void> {
    await this.finishButton.click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/.*checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
  }

  async expectValidationError(expectedText: string): Promise<void> {
    await expect(this.errorBanner).toBeVisible();
    await expect(this.errorBanner).toContainText(expectedText);
  }
}

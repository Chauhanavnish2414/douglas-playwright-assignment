import { Page, expect } from '@playwright/test';

export class ParfumPage {
  constructor(private page: Page) {}

  async navigateToHome() {
    await this.page.goto('https://www.douglas.de/de', {
      waitUntil: 'domcontentloaded',
    });
  }

  // ✅ Handles cookie even if it appears after 1–5 seconds
  async acceptCookies() {
    const acceptButton = this.page.getByRole('button', {
      name: /ALLE ERLAUBEN/i,
    });

    try {
       await acceptButton.waitFor({ state: 'visible', timeout: 9000 });
      await acceptButton.click();
      console.log('✅ Cookie accepted');
    } catch {
      console.log('ℹ️ Cookie popup not displayed');
    }
  }

  async clickParfumCategory() {
    await this.page.getByTestId('header-component-item--navigation').getByRole('link', { name: 'Parfum' }).click();
  }


  async applyHighlightFilter(filterName: string) {
    await this.page.getByTestId('default-flyout-content').getByRole('link', { name: 'Highlights' }).click();
    await this.page.getByText(filterName, { exact: true }).click();
    await this.page.waitForTimeout(5000);
  }

  async verifyProductListing() {
    const products = this.page.locator('[data-testid="product-tile"]');
    await expect(products.first()).toBeVisible();
    const count = await products.count();
    console.log(`🛒 Products displayed: ${count}`);
    expect(count).toBeGreaterThan(0);
  }
}
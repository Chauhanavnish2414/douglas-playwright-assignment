import { test } from '@playwright/test';
import { ParfumPage } from '../pages/ParfumPage';
import { highlightFilters } from '../test-data/filters';

test.afterEach(async ({ page }) => {
  await page.close();
  console.log('🧹 Page closed after test');
});

test.describe('Douglas Parfum Filter Tests', () => {
  for (const filter of highlightFilters) {
    test(`Verify products for Highlight filter: ${filter.name}`, async ({ page }) => {
      const parfumPage = new ParfumPage(page);

      await parfumPage.navigateToHome();
      await parfumPage.acceptCookies();
      await parfumPage.clickParfumCategory();
      await parfumPage.applyHighlightFilter(filter.name);
      await parfumPage.verifyProductListing();
    });
  }
});
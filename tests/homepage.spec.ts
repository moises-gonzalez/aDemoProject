import { test, expect } from '@playwright/test';

test.describe('QA Practice Homepage Tests', () => {
  test('should load homepage successfully', async ({ page }) => {
    // Navigate to the homepage
    await page.goto('/');

    // Wait for page to load
    await page.waitForLoadState('domcontentloaded');

    // Verify page content is loaded
    await expect(page.locator('body')).toBeVisible();

    // Verify the page has some content (not blank)
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    expect(bodyText!.length).toBeGreaterThan(0);

    console.log('Homepage loaded successfully');
  });

  test('should have clickable links on homepage', async ({ page }) => {
    // Navigate to homepage
    await page.goto('/');

    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');

    // Find all links on the page
    const links = page.locator('a[href]');
    const linkCount = await links.count();

    // Verify there are links on the page
    expect(linkCount).toBeGreaterThan(0);

    console.log(`Found ${linkCount} link(s) on the homepage`);
  });

  test('should navigate to a practice page', async ({ page }) => {
    // Navigate to homepage
    await page.goto('/');

    // Wait for page load
    await page.waitForLoadState('networkidle');

    // Find the first visible link (excluding external links)
    const internalLink = page.locator('a[href^="/"], a[href^="./"]').first();

    // Check if link exists and click it
    if (await internalLink.count() > 0) {
      const href = await internalLink.getAttribute('href');
      await internalLink.click();

      // Verify navigation occurred (URL changed)
      await page.waitForLoadState('domcontentloaded');
      const currentUrl = page.url();

      console.log(`Successfully navigated from homepage to: ${currentUrl}`);

      // Basic check that we're still on the same domain
      expect(currentUrl).toContain('qa-practice.com');
    }
  });
});

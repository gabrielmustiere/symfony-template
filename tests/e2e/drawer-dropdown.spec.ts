import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/login');
  await page.fill('input[name="_username"]', 'admin@example.com');
  await page.fill('input[name="_password"]', 'password');
  await page.click('button[type="submit"]');
  await expect(page).not.toHaveURL(/\/login/);
});

test('user menu dropdown closes on outside click and Escape', async ({ page }) => {
  const logoutLink = page.locator('[data-test="logout-link"]');

  await page.click('[data-test="user-menu-toggle"]');
  await expect(logoutLink).toBeVisible();
  await page.click('main');
  await expect(logoutLink).toBeHidden();

  await page.click('[data-test="user-menu-toggle"]');
  await expect(logoutLink).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(logoutLink).toBeHidden();
});

test('sidebar drawer opens and closes on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  const sidebar = page.locator('[data-test="sidebar"]');

  await expect(sidebar).not.toBeInViewport();
  await page.click('[data-test="sidebar-toggle"]');
  await expect(sidebar).toBeInViewport();
  await page.keyboard.press('Escape');
  await expect(sidebar).not.toBeInViewport();
});

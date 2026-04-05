/** Smoke test — verifies the app loads and core navigation is accessible. */

import { expect, test } from '@playwright/test';

test('dashboard loads after login', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/dashboard/);
  await expect(page.getByRole('main')).toBeVisible();
});

test('navigation links are visible', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByRole('link', { name: /projects/i }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /requirements/i }).first()).toBeVisible();
});

test('dark mode renders without errors', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/dashboard');
  await expect(page.getByRole('main')).toBeVisible();
});

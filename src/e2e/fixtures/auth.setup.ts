/** Playwright global auth setup — logs in once and saves storage state for all tests. */

import { expect, test as setup } from '@playwright/test';

const AUTH_FILE = 'src/e2e/fixtures/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');

  await page.getByLabel(/email/i).fill(process.env['E2E_USER_EMAIL'] ?? 'test@pidima.ai');
  await page.getByLabel(/password/i).fill(process.env['E2E_USER_PASSWORD'] ?? 'password123');
  await page.getByRole('button', { name: /sign in|log in/i }).click();

  await expect(page).toHaveURL(/dashboard/);

  await page.context().storageState({ path: AUTH_FILE });
});

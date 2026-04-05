/** Base Playwright fixture — extends test with a goto helper that waits for network idle. */

import { test as base, expect } from '@playwright/test';

export const test = base.extend<{ goto: (path: string) => Promise<void> }>({
  goto: async ({ page }, use) => {
    await use(async (path: string) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
    });
  },
});

export { expect };

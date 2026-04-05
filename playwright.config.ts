import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/e2e/tests',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 2 : 0,
  workers: process.env['CI'] ? 1 : undefined,
  reporter: [['html', { outputFolder: 'playwright-report' }]],
  use: {
    baseURL: process.env['E2E_BASE_URL'] ?? 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'src/e2e/fixtures/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'dark-mode',
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'src/e2e/fixtures/.auth/user.json',
        colorScheme: 'dark',
      },
      dependencies: ['setup'],
    },
  ],
});

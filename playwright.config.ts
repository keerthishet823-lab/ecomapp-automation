import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';
import { EnvironmentManager } from './src/config/EnvironmentManager';

const env = EnvironmentManager.getConfig();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: env.retries,
  workers: env.workers,
  reporter: [['html', { outputFolder: 'test-results/playwright-report', open: 'never' }]],
  use: {
    baseURL: env.baseUrl,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
    actionTimeout: env.defaultTimeout,
    navigationTimeout: env.navigationTimeout,
  },
  outputDir: 'test-results',
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

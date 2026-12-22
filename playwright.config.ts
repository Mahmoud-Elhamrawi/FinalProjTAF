import { defineConfig, devices } from '@playwright/test';
import {env} from './src/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 0,
  workers: env.isCI ? 3 : 4,
  timeout: 60*1000,
  reporter: 'html',


  use: {
    baseURL: env.baseUrl,
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    actionTimeout: 15*1000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'ui',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: ['**/api/**'], // ignore api tests
    },
        {
      name: 'api',
      use: { ...devices['Desktop Chrome'] },
      testDir: './tests/api',
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
  
 
  ],

});

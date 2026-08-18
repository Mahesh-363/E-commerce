// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Test Configuration
 * 
 * Target Site: https://automationexercise.com
 * Pattern: Page Object Model (POM) with JavaScript ES Modules
 * 
 * Key configuration choices for technical interview review:
 * - `testDir`: Points to specs folder (`./tests`).
 * - `fullyParallel`: Enables concurrent test execution for faster execution.
 * - `retries`: Automatically retries failed tests once locally and twice in CI to handle transient network issues.
 * - `reporter`: Generates an interactive standalone HTML report and console list view.
 * - `use`: Configures base URL, automatic trace recording on retry, screenshots on failure, and video clips for failed runs.
 * - `projects`: Cross-browser coverage across Chromium, Firefox, and WebKit engines.
 */
export default defineConfig({
  // Directory where test spec files are located
  testDir: './tests',

  // Global test execution timeout per test (60 seconds)
  timeout: 60 * 1000,

  // Assertion level timeout (10 seconds)
  expect: {
    timeout: 10000,
  },

  // Run tests in parallel files
  fullyParallel: true,

  // Fail the build on CI if test.only was left in code accidentally
  forbidOnly: !!process.env.CI,

  // Retry strategy: 1 retry locally, 2 retries in CI environment
  retries: process.env.CI ? 2 : 1,

  // Sequential execution (1 worker) to prevent live demo site session conflicts and rate limits
  workers: 1,

  // Reporters: Detailed HTML Report + concise terminal output
  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['list']
  ],

  // Shared settings for all projects/browsers
  use: {
    // Base URL to use in actions like `await page.goto('/')`
    baseURL: 'https://automationexercise.com',

    // Record trace on first retry for deep post-mortem analysis (network, DOM snapshots, logs)
    trace: 'on-first-retry',

    // Take screenshot only when a test step or assertion fails
    screenshot: 'only-on-failure',

    // Record video clip and retain only for failed test runs
    video: 'retain-on-failure',

    // Maximum time each action (e.g. click, fill) can take before timing out (15s)
    actionTimeout: 15000,

    // Maximum time for page navigation (30s)
    navigationTimeout: 30000,
  },

  // Configure multi-browser execution matrix
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'firefox',
      use: { 
        ...devices['Desktop Firefox'],
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'webkit',
      use: { 
        ...devices['Desktop Safari'],
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});

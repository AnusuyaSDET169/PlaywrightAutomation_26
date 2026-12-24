// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  timeout: 9* 1000,
  expect: {
    timeout: 3000,
  },
  use: {

    browserName: 'chromium',
    headless: false,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video:'retain-on-failure'

  },
  reporter: 'html',
});

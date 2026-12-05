import { defineConfig, devices } from '@playwright/test';
import { config } from 'dotenv';

const ENV = process.env.ENV || "production";
config({ path: `src/config/.env.${ENV}.local` });

export default defineConfig({
  //test directory where all the test files are located
  testDir: './src/tests',
  //run tests in parallel
  fullyParallel: true,
  //fail the build on CI if test.only is left in the sourcecode
  forbidOnly: !!process.env.CI,
  //retry failed tests on CI
  retries: process.env.CI ? 2 : 0,
  //set number of workers for parallel test execution
  workers: process.env.CI ? '50%' : undefined,
  //configure test reporters
  reporter: [
    ["list"],
    ["html", { outputFolder: "reports/html-report", open: "never" }],
    ["allure-playwright", {
      outputFolder: "allure-results",
      suiteTitle: true,
    }],
  ],

  //global test settings
  use: {
    baseURL: process.env.BASE_URL,
    headless: false,
    //run tests in headless mode or not
    screenshot: 'only-on-failure',
    //capture screenshot only on test failure
    video: 'retain-on-failure',
    //retain video only on test failure
    trace: 'on-first-retry',
  },
  //define projects for different browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ],
});

import { BeforeAll, AfterAll, Before, After, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, chromium, Page } from '@playwright/test';
import { pageFixture } from './pageFixture';

let browser: Browser;
let context: BrowserContext;

BeforeAll(async () => {
  console.log(
    'Launch Browser using Playwright and Chromium browser, performed once, before the start of all test scenarios.',
  );
  browser = await chromium.launch({ headless: false });
});

AfterAll(async () => {
  console.log('Closes Browser after all scenarios');
  await browser.close();
});

Before(async function () {
  console.log('Launch Browser context and page before each scenario');
  
  // Create a new context with geolocation permission
  context = await browser.newContext({
    permissions: ['geolocation'], // grant location permission
    geolocation: { latitude: 23.8103, longitude: 90.4125 }, // Dhaka coordinates
  });

  const page: Page = await context.newPage();
  pageFixture.page = page; // assign to shared fixture for steps
});

After(async function ({ pickle, result }) {
  console.log('After each scenario, closing page and context');

  // Take screenshot if scenario failed
  if (result?.status === Status.FAILED) {
    await pageFixture.page.screenshot({
      path: `./test-results/screenshots/${pickle.name}.png`,
      type: 'png',
    });
  }

  // Close page and context
  await pageFixture.page.close();
  await context.close();
});

import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration for the dummy-shop portfolio suite.
 * Target: SauceDemo — a public demo site built for test automation practice.
 */

// Honour HTTPS_PROXY/HTTP_PROXY when present (e.g. corporate/CI networks);
// on a normal connection this is undefined and tests connect directly.
const proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy;
const proxy = proxyUrl
  ? (() => {
      const u = new URL(proxyUrl);
      return {
        server: `${u.protocol}//${u.host}`,
        username: decodeURIComponent(u.username) || undefined,
        password: decodeURIComponent(u.password) || undefined,
      };
    })()
  : undefined;
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'https://www.saucedemo.com',
    proxy,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});

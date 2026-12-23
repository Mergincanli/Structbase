import { defineConfig, devices } from '@playwright/test';

// The tests run against the production build, served the way GitHub Pages serves it.
const PORT = 4180;
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 40_000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL: `http://localhost:${PORT}/Structbase/`, trace: 'off' },
  webServer: { command: 'node scripts/serve.mjs', env: { PORT: String(PORT), BASE_PATH: '/Structbase' }, url: `http://localhost:${PORT}/Structbase/`, reuseExistingServer: false },
  projects: [
    { name: 'desktop', testIgnore: /(phone|tablet|live)\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] } },
    { name: 'phone', testMatch: /phone\.spec/, use: { ...devices['Pixel 7'] } },
    { name: 'tablet upright', testMatch: /tablet\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, hasTouch: true, isMobile: true } },
    { name: 'tablet sideways', testMatch: /tablet\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true } },
    // asks the real Wikimedia Commons, so it runs only when named: npx playwright test --project live
    ...(process.env.LIVE ? [{ name: 'live', testMatch: /live\.spec/, use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } }] : []),
  ],
});

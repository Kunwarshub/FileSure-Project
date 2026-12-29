import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 15_000,
  use: { baseURL: 'http://127.0.0.1:4173' },
  webServer: { command: 'node serve.js', url: 'http://127.0.0.1:4173', reuseExistingServer: true },
  projects: [
    { name: 'laptop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 768 } } },
    { name: 'android', use: { ...devices['Pixel 7'] } },
    { name: 'iphone', use: { ...devices['iPhone SE'] } }, // Safari's engine, 320 px wide
  ],
});

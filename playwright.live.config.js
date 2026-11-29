// Playwright config for the PUBLISHED site (GitHub Pages). Usage: npx playwright test -c playwright.live.config.js
// Set PW_FIREFOX to a Firefox executable if the default Playwright download cannot be launched.
import { defineConfig, devices } from '@playwright/test';

const PORT = process.env.PW_PORT || '4322';
const launchOptions = process.env.PW_FIREFOX ? { executablePath: process.env.PW_FIREFOX } : {};
export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  workers: 2,
  reporter: [['list']],
  use: { baseURL: 'https://sketo44.github.io/muhailib-industrial-redesign/', trace: 'off' },
  projects: [
    { name: 'firefox-desktop', use: { browserName: 'firefox', viewport: { width: 1440, height: 900 }, launchOptions } },
    { name: 'firefox-mobile', use: { browserName: 'firefox', viewport: { width: 390, height: 844 }, hasTouch: true, launchOptions } },
  ],
});

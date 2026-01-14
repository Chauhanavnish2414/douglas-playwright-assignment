import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60 * 1000,

  use: {
    headless: false,

    // ✅ CHROME WINDOW MAXIMIZED
    viewport: null,
    launchOptions: {
      args: ['--start-maximized']
    },

    screenshot: 'only-on-failure',
    trace: 'on-first-retry'
  },

  projects: [
    {
      name: 'Chromium',
      use: { browserName: 'chromium' }
    },
    // {
    //   name: 'Firefox',
    //   use: { browserName: 'firefox' }
    // },
    // {
    //   name: 'WebKit',
    //   use: { browserName: 'webkit' }
    // }
  ]
});

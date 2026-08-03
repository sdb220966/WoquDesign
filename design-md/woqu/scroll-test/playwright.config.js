// playwright.config.js — cluster-list 横向滚动回归测试配置
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: '.',
  timeout: 60000,
  use: {
    headless: true,
    deviceScaleFactor: 1,
  },
  reporter: [['list']],
});
